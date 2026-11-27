// Writeup paragraphs are plain strings. A link inside one is written the
// Markdown way, [text](https://...), and this splits the paragraph into
// plain text and link pieces so the page can render real anchors.
// Only http and https addresses count; anything else stays as plain text.

export type InlinePiece =
  | { kind: 'text'; text: string }
  | { kind: 'link'; text: string; url: string };

const LINK = /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g;

export function splitLinks(paragraph: string): InlinePiece[] {
  const pieces: InlinePiece[] = [];
  let cursor = 0;

  for (const match of paragraph.matchAll(LINK)) {
    const start = match.index;
    if (start > cursor) {
      pieces.push({ kind: 'text', text: paragraph.slice(cursor, start) });
    }
    pieces.push({ kind: 'link', text: match[1], url: match[2] });
    cursor = start + match[0].length;
  }

  if (cursor < paragraph.length) {
    pieces.push({ kind: 'text', text: paragraph.slice(cursor) });
  }
  return pieces;
}
