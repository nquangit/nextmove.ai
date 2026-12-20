import type { LessonText } from '../types';

export const en: Record<string, LessonText> = {
  'tactics-overview': {
    title: 'Overview of tactical motifs',
    intro: `"Chess is 99% tactics" (Teichmann). Most games at club level are decided by a tactic.

**The basic motifs:**
- **Double attack / fork:** one piece attacks two targets at once.
- **Pin:** the pinned piece cannot (or should not) move because it would expose a more valuable piece behind it.
- **Skewer:** the reverse of a pin — the more valuable piece stands in front, is forced to move, and exposes the piece behind.
- **Discovered attack / discovered check:** one piece moves to open a line of attack for the piece behind it.
- **Double check:** two pieces give check at once — the only defence is to move the king.
- **Deflection:** force a defender away from its post.
- **Decoy:** lure an enemy piece onto a bad square.
- **Removing the defender:** capture or trade off the piece guarding a key point.
- **Overloading:** one piece has to defend two things at once.
- **Intermediate move (zwischenzug):** instead of recapturing at once, insert a stronger threat first.
- **X-ray, interference, clearance, desperado.**

**Habit before every move:** look at **checks – captures – threats** for both sides.`,
    ideas: ['Undefended pieces are targets (LPDO: "Loose Pieces Drop Off").', 'King and queen on the same line → look for a pin / skewer.', 'Two pieces a knight\'s move apart → look for a fork.'],
  },
  'tactic-fork': {
    title: 'The fork',
    intro: 'One piece attacks **two targets** at once. The knight is the most dangerous forking piece because its attack can\'t be blocked. A fork with check (royal fork) almost always wins material.\n\n**White to move. Find the fork.**',
    ideas: ['Look for squares where a knight can check the king and attack another piece at the same time.', 'Pawns and queens are great forkers too.'],
    lines: [{ name: 'Solution', pgn: `1.Nc7+ {Checks the king and attacks the a8 rook.} Ke7 2.Nxa8 {White is a full rook up.}` }],
  },
  'tactic-pin': {
    title: 'The pin',
    intro: 'The b5 bishop **absolutely pins** the c6 knight to the e8 king: the knight is not allowed to move. When a piece is pinned, **attack it again** — especially with a pawn.\n\n**White to move.**',
    ideas: ['Absolute pin (to the king): the pinned piece may not move.', 'Relative pin (to the queen/rook): it can move, but the piece behind is lost.', 'Attack the pinned piece with a cheaper piece.'],
    lines: [{ name: 'Solution', pgn: `1.d5! {The pawn attacks the pinned knight — it can't run.} Ke7 2.dxc6 bxc6 3.Bxc6 {White is a bishop up.}` }],
  },
  'tactic-skewer': {
    title: 'The skewer',
    intro: 'The reverse of a pin: the **more valuable piece stands in front**. When it is attacked and has to move, the piece behind is captured.\n\n**White to move.**',
    ideas: ['King and queen on the same rank/file/diagonal → look for a skewer.', 'Rooks and bishops are the typical skewering pieces.'],
    lines: [{ name: 'Solution', pgn: `1.Ra5+ {Check along the 5th rank — the g5 queen is behind the king.} Ke6 2.Rxg5 {Wins the queen.}` }],
  },
  'tactic-discovered': {
    title: 'Discovered attack & discovered check',
    intro: 'The e4 knight blocks the e-file between the e1 rook and the e8 king. When the knight jumps away, the rook gives **discovered check** — and the knight itself can attack another piece. The opponent only has time to deal with the check.\n\n**White to move.**',
    ideas: ['A piece standing between a long-range piece and a target = a loaded "battery".', 'A discovered check lets the moving piece do anything, even land on an attacked square.'],
    lines: [{ name: 'Solution', pgn: `1.Nc3+ {Discovered check from the e1 rook; the c3 knight attacks the a4 queen.} Kf8 2.Nxa4 {White wins the queen.}` }],
  },
  'tactic-double-check': {
    title: 'Double check: Réti – Tartakower (1910)',
    intro: 'Double check is the most powerful check: two pieces give check, you can\'t block or capture both — **the king must move**. This famous miniature ends with a queen sacrifice followed by a double check.',
    ideas: ['A double check lets you leave even the checking pieces hanging.', 'An uncastled black king plus an open d-file = disaster.'],
    lines: [
      {
        name: 'The game',
        pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5?! 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O {Gives up the e4 pawn, the rook lands on the d-file.} Nxe4?
9.Qd8+!! {A queen sacrifice that drags the king to d8.} Kxd8 10.Bg5+ {Double check: the g5 bishop and the d1 rook.} Kc7 {(10...Ke8 11.Rd8#)} 11.Bd8# {Checkmate.}`,
      },
    ],
  },
  'tactic-overload': {
    title: 'Overloading & the back rank',
    intro: 'Black\'s d8 rook has **two jobs**: defending the d5 queen and guarding the back rank against Re8#. One piece can\'t do both.\n\n**White to move.**',
    ideas: ['List the duties of each defending piece.', 'A king with no "luft" (h6/h3) → beware of back-rank mate.'],
    lines: [
      { name: 'Solution', pgn: `1.Qxd5! {Takes the queen.} Rxd5?? {The rook leaves the back rank…} 2.Re8# {Back-rank mate.}` },
      { name: 'If Black doesn\'t recapture', pgn: `1.Qxd5 Rf8 2.Qd7 {White is a full queen up.}` },
      { name: 'Deflection also wins: 1.Re8+', pgn: `1.Re8+ {A rook sacrifice to pull the d8 rook away from defending the queen.} Rxe8 2.Qxd5 {White wins the queen for a rook.}` },
    ],
  },
  'tactic-decoy': {
    title: 'Decoy + fork',
    intro: 'A decoy = sacrificing material to lure an enemy piece (often the king) onto a bad square. Here Black\'s king is dragged to f8 — exactly the square the knight forks.\n\n**White to move.**',
    ideas: ['Find the fork square first, then find a way to bring the target onto it.'],
    lines: [{ name: 'Solution', pgn: `1.Rxf8+! {Trades rooks to drag the king to f8.} Kxf8 2.Nd7+ {Forks the f8 king and the b6 queen.} Ke7 3.Nxb6 {White is a knight up.}` }],
  },
  'tactic-remove-defender': {
    title: 'Removing the defender',
    intro: 'The f6 knight both defends h7 and attacks the h5 queen. The queen + the d3 bishop are aiming at h7 — all it takes is to **remove the f6 knight**.\n\n**White to move.**',
    ideas: ['Identify the key defender, then capture or trade it off.'],
    lines: [
      { name: 'Solution', pgn: `1.Bxf6! {Captures the defender while attacking the d8 queen.} g6 {Blocks the mating line.} 2.Bxd8 gxh5 3.Bf6 {White is a full queen up.}` },
      { name: 'If 1...gxf6', pgn: `1.Bxf6 gxf6 2.Qxh7# {No knight left to defend h7.}` },
      { name: 'If 1...Qxf6', pgn: `1.Bxf6 Qxf6 2.Qxh7# {A queen + bishop mate.}` },
    ],
  },
  'mate-back-rank': {
    title: 'Checkmate pattern: Back-rank mate',
    intro: 'A castled king behind three unmoved pawns has no escape square. A rook or queen landing on the back rank is mate.\n\n**Prevention:** make "luft" with h3/h6 when the position is quiet.',
    lines: [{ name: 'Solution', pgn: `1.Rd8# {The king is boxed in by its own three pawns.}` }],
  },
  'mate-smothered': {
    title: 'Checkmate pattern: Smothered mate (Philidor\'s Legacy)',
    intro: 'The king is hemmed in by its own pieces and mated by a knight. The classic "Philidor\'s Legacy": knight check → double check → queen sacrifice on g8 → smothered mate by the knight.',
    lines: [
      {
        name: 'Solution',
        pgn: `1.Nf7+ Kg8 2.Nh6+ {Double check: the h6 knight and the c4 queen.} Kh8 3.Qg8+!! {A queen sacrifice — the king can't take because the h6 knight guards g8.} Rxg8 4.Nf7# {Smothered mate.}`,
      },
      { name: 'If 2...Kf8', pgn: `1.Nf7+ Kg8 2.Nh6+ Kf8 3.Qf7# {The queen is protected by the h6 knight.}` },
    ],
  },
  'mate-anastasia': {
    title: 'Checkmate pattern: Anastasia\'s mate',
    intro: 'A knight on e7 covers g8 and g6, Black\'s own g7 pawn blocks the escape, and a rook mates along the h-file. It often comes with a queen sacrifice on h7.',
    lines: [{ name: 'Solution', pgn: `1.Ne7+ Kh8 2.Qxh7+!! Kxh7 3.Rh3# {The e7 knight covers g8 and g6.}` }],
  },
  'mate-arabian': {
    title: 'Checkmate pattern: Arabian mate (rook + knight)',
    intro: 'The king is in the corner; the f6 knight protects the rook on h7 and covers g8. One of the oldest known mating patterns.',
    lines: [{ name: 'Solution', pgn: `1.Rh7# {The f6 knight protects the rook and controls g8.}` }],
  },
  'mate-boden': {
    title: 'Checkmate pattern: Boden\'s mate (criss-crossing bishops)',
    intro: 'Two bishops on crossing diagonals mate a king that has castled queenside. It usually starts with a queen sacrifice to open a diagonal.',
    lines: [{ name: 'Solution', pgn: `1.Qxc6+! {A queen sacrifice that destroys the b7 pawn.} bxc6 2.Ba6# {The a6 bishop gives check, the f4 bishop covers b8 and c7.}` }],
  },
};
