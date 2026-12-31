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

/**
 * Sanitizes CMS or fallback rich HTML strictly on the server before passing
 * markup to client or server presentation components.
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
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan", "scope"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      img: ["http", "https"],
    },
    allowProtocolRelative: false,
    disallowedTagsMode: "discard",
    transformTags: {
      a: (tagName, attribs) => {
        const nextAttribs = { ...attribs };
        if (nextAttribs.target === "_blank") {
          nextAttribs.rel = "noopener noreferrer";
        }
        return { tagName, attribs: nextAttribs };
      },
    },
  });
}
