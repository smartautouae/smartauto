import sanitizeHtml from 'sanitize-html'

// Allowlist for post bodies written in the admin rich editor.
export function sanitizePostBody(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      'p', 'h2', 'h3', 'h4', 'strong', 'em', 'u', 's', 'a',
      'ul', 'ol', 'li', 'blockquote', 'br', 'hr', 'img',
      'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code', 'pre',
      'figure', 'figcaption',
    ],
    allowedAttributes: {
      a:   ['href', 'title', 'target', 'rel'],
      img: ['src', 'alt', 'width', 'height'],
    },
    allowedSchemes: ['https'],
    allowedSchemesByTag: { img: ['https'] },
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: attribs.target === '_blank'
          ? { ...attribs, rel: 'noopener' }
          : attribs,
      }),
    },
  })
}
