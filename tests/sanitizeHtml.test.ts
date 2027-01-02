import { describe, it, expect } from "vitest";
import { sanitizeRichHtml } from "@/lib/sanitizeHtml";

describe("sanitizeRichHtml", () => {
  it("strips dangerous tags, event handlers, and javascript/data links", () => {
    const dirty = `
      <p onclick="alert(1)">Hello <strong>world</strong></p>
      <script>window.hacked = true;</script>
      <img src="x" onerror="alert(2)" alt="pic" />
      <a href="javascript:alert(3)" target="_blank">Bad link</a>
      <a href="https://thegrowthic.com/about" target="_blank">Safe link</a>
    `;

    const clean = sanitizeRichHtml(dirty);
    expect(clean).not.toContain("<script");
    expect(clean).not.toContain("onclick");
    expect(clean).not.toContain("onerror");
    expect(clean).not.toContain("javascript:");
    expect(clean).toContain("<strong>world</strong>");
    expect(clean).toContain('target="_blank"');
    expect(clean).toContain('rel="noopener noreferrer"');
  });

  it("allows only HTTPS YouTube and Vimeo embeds wrapped responsively", () => {
    const html = `
      <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YT"></iframe>
      <iframe src="https://www.youtube-nocookie.com/embed/abc123" title="YTNC"></iframe>
      <iframe src="https://player.vimeo.com/video/12345" title="Vimeo"></iframe>
      <iframe src="http://www.youtube.com/embed/insecure" title="HTTP"></iframe>
      <iframe src="https://evil.example.com/phish" title="Evil"></iframe>
    `;

    const clean = sanitizeRichHtml(html);
    expect(clean).toContain("https://www.youtube.com/embed/dQw4w9WgXcQ");
    expect(clean).toContain("https://www.youtube-nocookie.com/embed/abc123");
    expect(clean).toContain("https://player.vimeo.com/video/12345");
    expect(clean).not.toContain("insecure");
    expect(clean).not.toContain("evil.example.com");
  });

  it("converts plain-text paragraphs into <p> tags with <br />", () => {
    const clean = sanitizeRichHtml("First line\nSecond line\n\nSecond paragraph");
    expect(clean).toBe("<p>First line<br />Second line</p>\n<p>Second paragraph</p>");
  });

  it("returns empty string for null or empty input", () => {
    expect(sanitizeRichHtml(null)).toBe("");
    expect(sanitizeRichHtml("")).toBe("");
  });
});
