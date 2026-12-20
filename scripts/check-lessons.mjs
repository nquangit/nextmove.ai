// Replays every lesson line with chess.js: each move must be legal and written exactly as chess.js
// writes it (so +/# marks are right), and every English translation (lessons/en/*.ts) must exist and
// keep the same lines with the same moves. Run: node scripts/check-lessons.mjs
import { Chess } from 'chess.js';
import { parseLine } from '../app/learn/lessons/pgn.ts';

const files = ['basics', 'openings', 'traps', 'tactics', 'middlegame', 'endgame'];
const ids = new Set();
let errors = 0;
let total = 0;
const fail = (msg) => { errors++; console.error(msg); };

for (const file of files) {
  const { lessons } = await import(`../app/learn/lessons/${file}.ts`);
  const { en } = await import(`../app/learn/lessons/en/${file}.ts`);
  for (const id of Object.keys(en)) if (!lessons.some((l) => l.id === id)) fail(`en/${file}.ts: unknown id ${id}`);
  for (const lesson of lessons) {
    const text = en[lesson.id];
    const sans = (pgn) => parseLine(pgn).moves.map((m) => m.san).join(' ');
    if (!text) fail(`${lesson.id}: no English translation`);
    else if ((text.lines?.length ?? 0) !== lesson.lines.length) fail(`${lesson.id}: English has ${text.lines?.length ?? 0} lines, expected ${lesson.lines.length}`);
    else lesson.lines.forEach((line, i) => {
      if (sans(text.lines[i].pgn) !== sans(line.pgn)) fail(`${lesson.id}: English line ${i + 1} moves differ from "${line.name}"`);
    });
    total++;
    if (ids.has(lesson.id)) fail(`duplicate id ${lesson.id}`);
    ids.add(lesson.id);
    if (lesson.category !== file) fail(`${lesson.id}: category ${lesson.category} in ${file}.ts`);
    let start;
    try { start = new Chess(lesson.fen); } catch (e) { fail(`${lesson.id}: bad fen ${e.message}`); continue; }
    for (const a of lesson.arrows ?? []) if (!/^[a-h][1-8][a-h][1-8]$/.test(a)) fail(`${lesson.id}: bad arrow ${a}`);
    for (const line of lesson.lines) {
      const game = new Chess(start.fen());
      for (const [i, { san }] of parseLine(line.pgn).moves.entries()) {
        let played;
        try { played = game.move(san); } catch { played = null; }
        if (!played) { fail(`${lesson.id} / ${line.name}: ply ${i + 1} "${san}" illegal in ${game.fen()}`); break; }
        if (played.san !== san) fail(`${lesson.id} / ${line.name}: ply ${i + 1} "${san}" should be "${played.san}"`);
      }
    }
  }
}
console.log(`${total} lessons, ${errors} errors`);
process.exit(errors ? 1 : 0);
