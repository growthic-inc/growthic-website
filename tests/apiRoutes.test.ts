import http from "node:http";
import { NextRequest } from "next/server";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as contactPost } from "@/app/api/contact/route";
import { POST as applyPost } from "@/app/api/career/apply/route";

let server: http.Server;
let baseUrl = "";
let capturedRequests: Array<{
  path: string;
  headers: http.IncomingHttpHeaders;
  body: Record<string, unknown>;
}> = [];

let wpResponder: (
  path: string,
  req: http.IncomingMessage,
  res: http.ServerResponse,
  body: Record<string, unknown>
) => void = (_path, _req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ success: true, inquiry_id: 42, application_id: 99 }));
};

beforeAll(async () => {
  server = http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      const reqPath = new URL(req.url || "/", `http://${req.headers.host}`).pathname;
      capturedRequests.push({ path: reqPath, headers: req.headers, body: parsed });
      wpResponder(reqPath, req, res, parsed);
    });
  });
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Failed to bind local API stub server");
  }
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

beforeEach(() => {
  delete process.env.WORDPRESS_API_URL;
  delete process.env.NEXT_PUBLIC_WORDPRESS_URL;
  delete process.env.WORDPRESS_SUBMISSION_SECRET;
});

afterEach(() => {
  capturedRequests = [];
  wpResponder = (_path, _req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: true, inquiry_id: 42, application_id: 99 }));
  };
  delete process.env.WORDPRESS_API_URL;
  delete process.env.WORDPRESS_SUBMISSION_SECRET;
  vi.restoreAllMocks();
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

function makeJsonRequest(url: string, body: Record<string, unknown>, extraHeaders?: Record<string, string>) {
  return new NextRequest(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": "203.0.113.10, 10.0.0.1",
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  });
}

describe("/api/contact route", () => {
  it("rejects honeypot and fast submissions honestly with HTTP 400", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;

    const hpRes = await contactPost(
      makeJsonRequest("http://localhost/api/contact", {
        name: "Bot",
        email: "bot@example.com",
        _hp: "spam-value",
        _elapsed_ms: 5000,
      })
    );
    expect(hpRes.status).toBe(400);
    expect(capturedRequests).toHaveLength(0);

    const fastRes = await contactPost(
      makeJsonRequest("http://localhost/api/contact", {
        name: "Too Fast",
        email: "fast@example.com",
        _hp: "",
        _elapsed_ms: 500,
      })
    );
    expect(fastRes.status).toBe(400);
    expect(capturedRequests).toHaveLength(0);
  });

  it("drops non-allowlisted customFields and signs forwarded submissions", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    process.env.WORDPRESS_SUBMISSION_SECRET = "abcdefghijklmnopqrstuvwxyz0123456789";

    const res = await contactPost(
      makeJsonRequest("http://localhost/api/contact", {
        name: "Aarav Sharma",
        email: "aarav@example.com",
        company: "Acme Corp",
        message: "Looking for authority building help.",
        extraInjectedField: "should-not-forward",
        _elapsed_ms: 3500,
      })
    );

    expect(res.status).toBe(200);
    expect(capturedRequests).toHaveLength(1);
    const forwarded = capturedRequests[0];
    expect(forwarded.path).toBe("/wp-json/growthic/v1/contact");
    expect(forwarded.headers["x-growthic-submission-secret"]).toBe(
      "abcdefghijklmnopqrstuvwxyz0123456789"
    );
    expect(forwarded.headers["x-growthic-visitor-ip"]).toBe("203.0.113.10");
    expect(forwarded.body).not.toHaveProperty("extraInjectedField");
    expect(forwarded.body.company).toBe("Acme Corp");
  });

  it("returns 504 with non-CMS-leaking confirmation warning on timeout", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(global, "fetch").mockRejectedValueOnce(
      Object.assign(new Error("aborted"), { name: "AbortError" })
    );

    const res = await contactPost(
      makeJsonRequest("http://localhost/api/contact", {
        name: "Aarav",
        email: "aarav@example.com",
        _elapsed_ms: 3500,
      })
    );
    expect(res.status).toBe(504);
    const data = (await res.json()) as { message: string };
    expect(data.message).toContain("We may already have received it");
    expect(data.message.toLowerCase()).not.toContain("wordpress");
  });
});

describe("/api/career/apply route", () => {
  it("rejects files larger than 3 MB with 413", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    const oversizePdf = Buffer.concat([
      Buffer.from("%PDF-1.4\n"),
      Buffer.alloc(3 * 1024 * 1024 + 64, 0x41),
    ]);

    const res = await applyPost(
      makeJsonRequest("http://localhost/api/career/apply", {
        name: "Candidate",
        email: "candidate@example.com",
        resume_filename: "resume.pdf",
        resume_file_base64: oversizePdf.toString("base64"),
        _elapsed_ms: 4000,
      })
    );
    expect(res.status).toBe(413);
    expect(capturedRequests).toHaveLength(0);
  });

  it("rejects fake DOCX ZIP archives lacking Word document markers", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    const fakeZip = Buffer.from("PK\x03\x04dummy-non-word-archive-contents");

    const res = await applyPost(
      makeJsonRequest("http://localhost/api/career/apply", {
        name: "Candidate",
        email: "candidate@example.com",
        resume_filename: "resume.docx",
        resume_file_base64: fakeZip.toString("base64"),
        _elapsed_ms: 4000,
      })
    );
    expect(res.status).toBe(400);
    expect(capturedRequests).toHaveLength(0);
  });

  it("accepts a valid PDF and forwards signed request to WordPress", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    process.env.WORDPRESS_SUBMISSION_SECRET = "abcdefghijklmnopqrstuvwxyz0123456789";

    const validPdf = Buffer.from("%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF", "utf8");
    const res = await applyPost(
      makeJsonRequest("http://localhost/api/career/apply", {
        name: "Neha Verma",
        email: "neha@example.com",
        phone: "+91 9876543210",
        job_id: "55",
        job_slug: "content-strategist",
        resume_filename: "neha-cv.pdf",
        resume_file_base64: validPdf.toString("base64"),
        _elapsed_ms: 4000,
      })
    );

    expect(res.status).toBe(200);
    expect(capturedRequests).toHaveLength(1);
    expect(capturedRequests[0].path).toBe("/wp-json/growthic/v1/apply");
    expect(capturedRequests[0].headers["x-growthic-submission-secret"]).toBe(
      "abcdefghijklmnopqrstuvwxyz0123456789"
    );
  });
});
