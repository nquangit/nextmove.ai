export interface ParsedLine {
  note?: string;
  moves: { san: string; glyph?: string; note?: string }[];
}

// `1.e4 {note} e5 2.Nf3!?` -> moves; move numbers ("1.", "3...") are dropped, !/? go to `glyph`.
export function parseLine(pgn: string): ParsedLine {
  const out: ParsedLine = { moves: [] };
  for (const [, comment, token] of pgn.matchAll(/\{([^}]*)\}|(\S+)/g)) {
    if (comment !== undefined) {
      const text = comment.trim();
      const last = out.moves[out.moves.length - 1];
      if (last) last.note = last.note ? `${last.note} ${text}` : text;
      else out.note = text;
      continue;
    }
    const [, san, glyph] = token.replace(/^\d+\.+/, '').match(/^(.*?)([!?]*)$/)!;
    if (san) out.moves.push(glyph ? { san, glyph } : { san });
  }
  return out;
}
