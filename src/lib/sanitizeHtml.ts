import sanitizeHtml from "sanitize-html";

const ALLOWED_TAGS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "br",
  "hr",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "del",
  "mark",
  "blockquote",
  "pre",
  "code",
  "ul",
  "ol",
  "li",
  "dl",
  "dt",
  "dd",
  "a",
  "img",
  "iframe",
  "figure",
  "figcaption",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "span",
  "div",
  "sup",
  "sub",
];

const ALLOWED_EMBED_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
  "vimeo.com",
  "www.vimeo.com",
]);

function isAllowedEmbedUrl(rawSrc: string | undefined): boolean {
  if (!rawSrc || typeof rawSrc !== "string") return false;
  try {
    const parsed = new URL(rawSrc.trim());
    if (parsed.protocol !== "https:") return false;
    return ALLOWED_EMBED_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/**
 * Sanitizes CMS or fallback rich HTML strictly on the server before passing
 * markup to client or server presentation components.
 * Allows HTTPS iframes solely from YouTube, youtube-nocookie, and Vimeo.
 */
export function sanitizeRichHtml(rawInput: string | null | undefined): string {
  if (!rawInput || typeof rawInput !== "string") return "";

  // Convert plain-text paragraph blocks if input contains no HTML tags at all
  const trimmed = rawInput.trim();
  const hasHtmlTags = /<[a-z][\s\S]*>/i.test(trimmed);
  const htmlCandidate = hasHtmlTags
    ? trimmed
    : trimmed
        .split(/\n{2,}/)
        .map((block) => `<p>${block.trim().replace(/\n/g, "<br />")}</p>`)
        .join("\n");

  return sanitizeHtml(htmlCandidate, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      "*": ["id"],
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      iframe: [
        "src",
        "title",
        "allow",
        "allowfullscreen",
        "loading",
        "referrerpolicy",
      ],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan", "scope"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      img: ["http", "https"],
      iframe: ["https"],
    },
    allowProtocolRelative: false,
    disallowedTagsMode: "discard",
    exclusiveFilter: (frame) => {
      if (frame.tag !== "iframe") return false;
      return !isAllowedEmbedUrl(frame.attribs?.src);
    },
    transformTags: {
      a: (tagName, attribs) => {
        const nextAttribs = { ...attribs };
        if (nextAttribs.target === "_blank") {
          nextAttribs.rel = "noopener noreferrer";
        }
        return { tagName, attribs: nextAttribs };
      },
      iframe: (tagName, attribs) => ({
        tagName,
        attribs: {
          src: attribs.src,
          title: attribs.title || "Embedded video",
          loading: "lazy",
          referrerpolicy: "strict-origin-when-cross-origin",
          allow:
            attribs.allow ||
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
          ...(attribs.allowfullscreen !== undefined
            ? { allowfullscreen: attribs.allowfullscreen }
            : { allowfullscreen: "" }),
        },
      }),
    },
  });
}
