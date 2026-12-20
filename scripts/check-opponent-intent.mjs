// Self-check for app/utils/opponentIntent.ts: node scripts/check-opponent-intent.mjs
import assert from 'node:assert';
import { describeMove, describeThreat, nullMoveFen } from '../app/utils/opponentIntent.ts';
const kinds = (fen, uci) => describeMove(fen, uci).tags.map(t => t.kind);
assert.deepEqual(kinds('2r1k3/8/8/1N6/8/8/8/4K3 w - - 0 1', 'b5d6'), ['check', 'fork']);
assert.deepEqual(kinds('4k3/8/8/4n3/8/8/R7/4K3 w - - 0 1', 'a2e2'), ['pin']);
assert.deepEqual(kinds('4k3/8/5r2/8/8/8/3N4/4K3 w - - 0 1', 'd2e4'), ['attack']);
assert.deepEqual(kinds('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 'e2e4'), []);
const fen = 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3';
assert.equal(nullMoveFen(fen).split(' ')[1], 'w');
const t = describeThreat(fen, { score: 0, isMate: false, pv: ['g7g6'] }, { score: 99999, isMate: true, mateIn: 1, pv: ['h5f7'] });
assert.equal(t.san, 'Qxf7#'); assert.equal(t.tags[0].kind, 'mate'); assert.ok(t.significant);
assert.equal(nullMoveFen('4k3/8/8/8/8/8/8/4K2r w - - 0 1'), null);
const quiet = describeThreat('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1', { score: -30, isMate: false, pv: ['e7e5'] }, { score: 60, isMate: false, pv: ['d2d4'] });
assert.equal(quiet.significant, false);
console.log('all ok');
// A pawn "pinned" to a bishop is not worth naming
if (kinds('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', 'd1f3').includes('pin')) throw new Error('pawn-to-bishop pin reported');
console.log('pin filter ok');
