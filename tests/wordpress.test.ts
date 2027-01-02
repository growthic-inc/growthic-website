import http from "node:http";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  fetchWordPressDraftPreview,
  getBlogPosts,
  getCaseStudies,
  getCareerGalleryImages,
  getJobOpenings,
} from "@/lib/wordpress";

type RouteHandler = (
  req: http.IncomingMessage,
  res: http.ServerResponse,
  url: URL
) => void;

let server: http.Server;
let baseUrl = "";
let activeHandler: RouteHandler = (_req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end("[]");
};

beforeAll(async () => {
  server = http.createServer((req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    activeHandler(req, res, url);
  });
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Failed to bind local stub server");
  }
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

beforeEach(() => {
  delete process.env.WORDPRESS_API_URL;
  delete process.env.NEXT_PUBLIC_WORDPRESS_URL;
  delete process.env.WORDPRESS_PREVIEW_SECRET;
  delete process.env.VERCEL_ENV;
  delete process.env.WP_FETCH_TIMEOUT_MS;
});

afterEach(() => {
  delete process.env.WORDPRESS_API_URL;
  delete process.env.NEXT_PUBLIC_WORDPRESS_URL;
  delete process.env.WORDPRESS_PREVIEW_SECRET;
  delete process.env.VERCEL_ENV;
  delete process.env.WP_FETCH_TIMEOUT_MS;
  vi.restoreAllMocks();
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

describe("wordpress data layer (stubbed)", () => {
  it("uses mock fallback locally when WORDPRESS_API_URL is unset", async () => {
    const posts = await getBlogPosts();
    expect(posts.length).toBeGreaterThan(0);
  });

  it("throws in VERCEL_ENV=production when WORDPRESS_API_URL is missing", async () => {
    process.env.VERCEL_ENV = "production";
    await expect(getBlogPosts()).rejects.toThrow(/WORDPRESS_API_URL is required/);
  });

  it("returns empty array when configured WordPress returns empty posts and jobs (D3)", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    activeHandler = (_req, res) => {
      res.writeHead(200, { "Content-Type": "application/json", "X-WP-TotalPages": "1" });
      res.end("[]");
    };

    expect(await getBlogPosts()).toEqual([]);
    expect(await getJobOpenings()).toEqual([]);
  });

  it("strips 'Uncategorized' from blog post categories and excludes expired jobs", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    activeHandler = (_req, res, url) => {
      if (url.pathname === "/wp-json/wp/v2/posts") {
        res.writeHead(200, { "Content-Type": "application/json", "X-WP-TotalPages": "1" });
        res.end(
          JSON.stringify([
            {
              id: 101,
              slug: "real-post",
              title: { rendered: "Real Post" },
              excerpt: { rendered: "<p>Summary</p>" },
              content: { rendered: "<p>Hello world</p>" },
              date_gmt: "2026-06-01T10:00:00",
              _embedded: {
                author: [{ name: "Growthic Editorial" }],
                "wp:term": [
                  [
                    { taxonomy: "category", slug: "uncategorized", name: "Uncategorized" },
                    { taxonomy: "category", slug: "strategy", name: "Strategy" },
                  ],
                ],
              },
            },
          ])
        );
        return;
      }

      if (url.pathname === "/wp-json/wp/v2/awsm_job_openings") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify([
            {
              id: 201,
              slug: "active-role",
              title: { rendered: "Growth Lead" },
              date_gmt: "2026-06-01T10:00:00",
              job_meta: {
                expiry: "",
                is_remote: true,
                location: "Delhi NCR",
                description: "<p>Lead growth programs.</p>",
              },
            },
            {
              id: 202,
              slug: "expired-role",
              title: { rendered: "Past Role" },
              date_gmt: "2024-01-01T10:00:00",
              job_meta: {
                expiry: "2024-02-01",
                location: "Delhi NCR",
                description: "<p>Expired role.</p>",
              },
            },
          ])
        );
        return;
      }

      res.writeHead(404);
      res.end("not found");
    };

    const posts = await getBlogPosts();
    expect(posts).toHaveLength(1);
    expect(posts[0].categories).toEqual(["Strategy"]);
    expect(posts[0].category).toBe("Strategy");

    const jobs = await getJobOpenings();
    expect(jobs).toHaveLength(1);
    expect(jobs[0].id).toBe("active-role");
    expect(jobs[0].validThrough).toBeUndefined();
    expect(jobs[0].isRemote).toBe(true);
  });

  it("throws on required endpoint 500 error while allowing optional gallery 404 fallback", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    activeHandler = (_req, res, url) => {
      if (url.pathname === "/wp-json/growthic/v1/career-gallery") {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ code: "rest_no_route" }));
        return;
      }
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "db error" }));
    };

    expect(await getCareerGalleryImages()).toEqual([]);
    expect(warnSpy).toHaveBeenCalledTimes(1);

    await expect(getCaseStudies()).rejects.toThrow(/HTTP 500/);
  });

  it("redacts preview secret across 500, 404, invalid JSON, and timeout failures", async () => {
    const dummySecret = "super-secret-preview-token-xyz-987";
    process.env.WORDPRESS_API_URL = baseUrl;
    process.env.WORDPRESS_PREVIEW_SECRET = dummySecret;
    process.env.WP_FETCH_TIMEOUT_MS = "150";

    const logged: string[] = [];
    vi.spyOn(console, "warn").mockImplementation((...args) => {
      logged.push(args.map((a) => String(a)).join(" "));
    });

    // 1. 500 response echoing secret in body
    activeHandler = (_req, res, url) => {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end(`Failed for secret=${url.searchParams.get("secret")}`);
    };
    expect(await fetchWordPressDraftPreview("post", { slug: "test" })).toBeNull();

    // 2. 404 response
    activeHandler = (_req, res) => {
      res.writeHead(404);
      res.end("missing");
    };
    expect(await fetchWordPressDraftPreview("post", { slug: "test" })).toBeNull();

    // 3. Invalid JSON
    activeHandler = (_req, res) => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("{broken-json");
    };
    expect(await fetchWordPressDraftPreview("post", { slug: "test" })).toBeNull();

    // 4. Timeout
    activeHandler = (_req, res) => {
      setTimeout(() => {
        if (!res.writableEnded) {
          res.writeHead(200);
          res.end("{}");
        }
      }, 400);
    };
    expect(await fetchWordPressDraftPreview("post", { slug: "test" })).toBeNull();

    const fullLogOutput = logged.join("\n");
    expect(logged.length).toBeGreaterThanOrEqual(4);
    expect(fullLogOutput).not.toContain(dummySecret);
  });
});
