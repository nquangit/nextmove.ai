import type { LessonText } from '../types';

export const en: Record<string, LessonText> = {
  'fools-mate': {
    title: "Fool's Mate (2 moves)",
    tag: '1.f3 e5 2.g4 Qh4#',
    intro: 'The shortest possible game: White pushes both the f- and g-pawns, throwing the e1-h4 diagonal wide open.\n\n**Lesson:** don\'t weaken the pawns in front of your King early in the game, especially the f-pawn.',
    ideas: ['The f2/f7 pawn is the King\'s "shield" — don\'t push it early without a reason.', 'The e1-h4 diagonal (e8-h5 for Black) is very dangerous.'],
    lines: [
      {
        name: 'Mate in 2',
        pgn: `1.f3? {Weakens the e1-h4 diagonal.} e5 2.g4?? {Opens the diagonal completely.} Qh4# {No block, no escape — checkmate.}`,
      },
    ],
  },
  'scholars-mate': {
    title: "Scholar's Mate (4 moves) & how to defend",
    tag: 'Queen + Bishop aim at f7',
    intro:
      'Queen and Bishop both attack **f7** — a square defended only by the King. Very common among beginners.\n\n**How to defend:** block the Queen with ...g6, ...Qe7 or ...Qf6, then chase the Queen with ...Nf6 to gain a tempo. Bringing the Queen out early is actually a **mistake** if Black defends correctly.',
    ideas: ['Always ask: what is my opponent threatening?', 'f7/f2 is the weakest square at the start of the game.', 'An early Queen is easily chased, losing time.'],
    lines: [
      {
        name: "Scholar's Mate",
        pgn: `1.e4 e5 2.Bc4 {The Bishop aims at f7.} Nc6 3.Qh5 {The Queen also aims at f7 (and attacks e5).} Nf6?? {Chases the Queen but forgets the main threat!} 4.Qxf7# {The Queen is protected by the Bishop — checkmate.}`,
      },
      {
        name: 'Correct defense: 3...g6!',
        pgn: `1.e4 e5 2.Bc4 Nc6 3.Qh5 g6! {Blocks the Queen's path to f7.} 4.Qf3 {Threatens f7 again.} Nf6 {Blocks the f3-f7 line and develops.}
5.Ne2 Bg7 6.Nbc3 d6 {Black is better developed; White's early Queen will become a target.}`,
      },
      {
        name: 'Another defense: 3...Qe7',
        pgn: `1.e4 e5 2.Bc4 Nc6 3.Qh5 Qe7 {Defends both f7 and e5.} 4.Nf3 Nf6 5.Qh4 d6 {Black will chase further with ...Bg4/...Be6 and catch up in development.}`,
      },
    ],
  },
  'legal-mate': {
    title: "Légal Trap (Queen sacrifice)",
    tag: 'Philidor · 1.e4 e5 2.Nf3 d6 3.Bc4 Bg4',
    intro: 'Black pins the f3 Knight to the Queen and thinks the Knight cannot move. But a **relative pin** (to the Queen) is not an absolute pin — White sacrifices the Queen to mate with three minor pieces.',
    ideas: ['Pinned to the Queen ≠ pinned to the King: the pinned piece can still move.', "Don't grab the Queen while your King is unsafe."],
    lines: [
      {
        name: "Légal's Mate",
        pgn: `1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 {Pins the f3 Knight to the d1 Queen.} 4.Nc3 g6? {Slow, and leaves f7 weak.} 5.Nxe5! {The "pinned" Knight moves anyway!} Bxd1?? {Greedily takes the Queen.}
6.Bxf7+ Ke7 7.Nd5# {Three minor pieces deliver mate.}`,
      },
      {
        name: "If Black doesn't take the Queen: 5...dxe5",
        pgn: `1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 dxe5 6.Qxg4 {White is still a pawn up with the better position.}`,
      },
    ],
  },
  'fried-liver': {
    title: 'Fried Liver Attack',
    tag: 'Two Knights · 4.Ng5 d5 5.exd5 Nxd5?',
    intro: 'In the Two Knights Defense, if Black "naturally" recaptures 5...Nxd5?, White sacrifices a Knight on f7, drags the Black King into the center and attacks fiercely.\n\nBlack\'s correct move is **5...Na5!** (see the Italian Game).',
    ideas: ['Sacrifice material to drag the King into the center.', 'Pinning the d5 Knight to the King is the key.', 'Defense: 5...Na5!, or avoid 4.Ng5 with 3...Bc5.'],
    lines: [
      {
        name: 'Knight sacrifice on f7',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5? {Natural but wrong.} 6.Nxf7! {Knight sacrifice!} Kxf7
7.Qf3+ {Check, attacking the pinned d5 Knight.} Ke6 {The King must step into the center to hold the Knight.} 8.Nc3 {Another attacker on the pinned d5 Knight; the Black King is in great danger.}`,
      },
      {
        name: 'Correct defense: 5...Na5!',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5! {Chases the Bishop instead of recapturing.} 6.Bb5+ c6 7.dxc6 bxc6 8.Be2 h6 {Black is a pawn down but develops quickly and has the initiative.}`,
      },
    ],
  },
  'blackburne-shilling': {
    title: 'Blackburne Shilling Trap',
    tag: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4?!',
    intro: 'Black leaves the e5 pawn hanging as bait. If White greedily takes it with the Knight, the Black Queen jumps to g5 and mates very quickly.\n\n**Note:** this is a poor move if White answers correctly (4.Nxd4! or 4.c3) — learn it mainly so you don\'t fall for it.',
    ideas: ['When your opponent "gives away" material, ask: why?', 'The Queen on g5 hits both the e5 Knight and the g2 pawn.'],
    lines: [
      {
        name: 'The trap works',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4?! {Leaves e5 as bait.} 4.Nxe5? Qg5! {Attacks the e5 Knight and g2.} 5.Nxf7? Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3# {A smothered-style "Knight + Queen" mate.}`,
      },
      {
        name: 'Correct reply: 4.Nxd4!',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxd4! exd4 5.c3 {White breaks up the d4 pawn and develops well — Black has lost time.}`,
      },
    ],
  },
  'stafford-gambit': {
    title: 'Stafford Gambit — the 6.Bg5?? trap',
    tag: 'Petrov · 3.Nxe5 Nc6',
    intro: 'A dubious gambit, but packed with traps. The most famous: White pins the f6 Knight to the Queen, and Black sacrifices the Queen to mate with two Bishops.',
    ideas: ['A pin to the Queen does not win the piece.', 'The c5 Bishop + g4 Bishop build a mating net around the King in the center.', 'Antidote: play simply with 5.d3 + 6.Be2, or 5.Nc3.'],
    lines: [
      {
        name: 'The mating trap',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 {Stafford Gambit.} 4.Nxc6 dxc6 5.d3 Bc5 {Aims at f2.} 6.Bg5?? {Pins the f6 Knight to the Queen.} Nxe4! {Queen sacrifice! (If 7.dxe4 Bxf2+ 8.Ke2 Bg4+ wins back White's Queen.)}
7.Bxd8 Bxf2+ 8.Ke2 Bg4# {Two Bishops and a Knight deliver mate.}`,
      },
      {
        name: 'Correct play: 6.Be2',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.d3 Bc5 6.Be2 {Blocks the e-file diagonal and prepares to castle.} h5 7.Nc3 {Stay calm: White is a pawn up, will castle and repel the attack.}`,
      },
    ],
  },
  'caro-kann-smothered': {
    title: 'Smothered mate in the Caro-Kann',
    tag: '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2',
    intro: 'White\'s Queen on e2 pins the e7 pawn. If Black develops "naturally" with 5...Ngf6??, the Knight jumps to d6 with mate — the e7 pawn is pinned and cannot capture.',
    ideas: ['An absolutely pinned pawn cannot capture.', 'When the King is boxed in by its own pieces, watch out for a Knight smothered mate.'],
    lines: [
      {
        name: 'Mate in 6',
        pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 {A subtle trap.} Ngf6?? {Natural development, but it loses at once.} 6.Nd6# {The e7 pawn is pinned by the Queen, so it can't take the Knight.}`,
      },
    ],
  },
  'petrov-trap': {
    title: 'Petrov trap: 3...Nxe4? 4.Qe2',
    tag: '1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4?',
    intro: "Copying your opponent's moves isn't always safe. After 4.Qe2, if the e4 Knight retreats 4...Nf6??, White's Knight gives a discovered check and wins the Queen.",
    ideas: ['Discovered check: the moving piece attacks something else while the piece behind it gives check.', 'Correct reply: 4...Qe7 5.Qxe4 d6 — Black is only a pawn down.'],
    lines: [
      {
        name: 'Discovered check wins the Queen',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4? {Copying the move — a mistake.} 4.Qe2! {Pins the e4 Knight and threatens a discovered check.} Nf6?? 5.Nc6+ {Discovered check from the e2 Queen — and the c6 Knight attacks the d8 Queen.} Qe7 6.Nxe7 {White wins the Queen.}`,
      },
      {
        name: 'Damage control: 4...Qe7',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 4.Qe2 Qe7 5.Qxe4 d6 6.d4 dxe5 7.dxe5 {White is a pawn up.}`,
      },
    ],
  },
  'englund-trap': {
    title: 'Englund Gambit Trap',
    tag: '1.d4 e5?! 2.dxe5 Nc6 3.Nf3 Qe7',
    intro: "A dubious gambit for Black against 1.d4, but with a famous trap: Black's Queen takes on b2 and then mates on c1.",
    ideas: ['Count carefully before trading pieces near your King.', 'How to avoid it: 4.Qd5! or 4.Nc3.'],
    lines: [
      {
        name: 'Mate on c1',
        pgn: `1.d4 e5?! 2.dxe5 Nc6 3.Nf3 Qe7 {Attacks the e5 pawn.} 4.Bf4? Qb4+! {A double attack: the King and the b2 pawn.} 5.Bd2 Qxb2 6.Bc3? Bb4! {Counter-pin!}
7.Qd2 Bxc3 8.Qxc3?? Qc1# {The Queen on c1 mates — the King has no escape square.}`,
      },
      {
        name: 'Correct reply: 4.Qd5!',
        pgn: `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Qd5! {Defends e5 with the Queen.} f6 5.exf6 Nxf6 6.Qb5 {White is a pawn up and safe.}`,
      },
    ],
  },
  'lasker-trap': {
    title: 'Lasker Trap (underpromotion to a Knight!)',
    tag: 'Albin Countergambit · 1.d4 d5 2.c4 e5',
    intro: 'One of the most beautiful traps: a Black pawn marches all the way and **promotes to a Knight** with check — promoting to a Queen would not work.',
    ideas: ['Underpromotion (to a Knight) is sometimes stronger than queening.', 'A far-advanced pawn is always dangerous.'],
    lines: [
      {
        name: 'Lasker Trap',
        pgn: `1.d4 d5 2.c4 e5 {Albin Countergambit.} 3.dxe5 d4 {The d4 pawn cramps White's development.} 4.e3? Bb4+ 5.Bd2 dxe3! 6.Bxb4?? exf2+ 7.Ke2
fxg1=N+! {Promotes to a Knight with check! (If 8.Rxg1 Bg4+ wins the Queen.)} 8.Ke1 Qh4+ 9.Kd2 Nc6 10.Bc3 Bg4 {Black wins: extra material and an attack on the King.}`,
      },
    ],
  },
  'elephant-trap': {
    title: 'Elephant Trap',
    tag: 'QGD · 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5??',
    intro: 'The f6 Knight looks pinned to the Queen, so White thinks the d5 pawn is free. But Black sacrifices the Queen and then checks with the Bishop to win back more.',
    ideas: ['A relative pin can be broken with a check.', "Check all of your opponent's checks before capturing."],
    lines: [
      {
        name: 'Elephant Trap',
        pgn: `1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 {Setting the trap.} 5.cxd5 exd5 6.Nxd5?? {Thinks the f6 Knight is pinned.} Nxd5! 7.Bxd8 Bb4+ {Check — White must give back the Queen.}
8.Qd2 Bxd2+ 9.Kxd2 Kxd8 {Black is a Knight up.}`,
      },
    ],
  },
  'noahs-ark-trap': {
    title: "Noah's Ark Trap",
    tag: 'Ruy Lopez · ...b5 ...c5 ...c4',
    intro: 'White\'s Bishop on b3 gets surrounded by the a6-b5-c5-c4 pawns and is captured alive — a very old trap ("as old as Noah\'s Ark").',
    ideas: ['A Bishop retreating into the corner can be trapped by pawns.', "Don't capture with the Queen when it can be chased."],
    lines: [
      {
        name: 'Trapping the b3 Bishop',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4?? c5! {Chases the Queen.} 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4 {The b3 Bishop is trapped and will be lost.}`,
      },
    ],
  },
  'budapest-trap': {
    title: 'Budapest Trap (mate on d3)',
    tag: '1.d4 Nf6 2.c4 e5',
    intro: "In the Budapest Gambit, if White greedily takes the b4 Bishop, Black's Knight jumps to d3 with mate — the e2 pawn is pinned by the e7 Queen.",
    ideas: ['A "free" capture can be poison.', "A Knight lands on a weak square next to the King when the King's own pieces block its escape."],
    lines: [
      {
        name: 'Mate on d3',
        pgn: `1.d4 Nf6 2.c4 e5 {Budapest Gambit.} 3.dxe5 Ng4 4.Bf4 Nc6 5.Nf3 Bb4+ 6.Nbd2 Qe7 7.a3 Ngxe5 8.axb4?? Nd3# {The e2 pawn is pinned and the King is boxed in.}`,
      },
    ],
  },
  'siberian-trap': {
    title: 'Siberian Trap',
    tag: 'Smith-Morra · ...Qc7 ...Ng4 ...Nd4',
    intro: "In the Smith-Morra Gambit, Black uses the c7 Queen and the g4 Knight to aim at h2. The blow ...Nd4! chases White's Queen; if White takes the Knight, Black's Queen mates on h2.",
    ideas: ['The b8-h2 diagonal plus the g4 Knight target h2.', 'A deflecting piece (Nd4) clears the way for mate.'],
    lines: [
      {
        name: 'Siberian Trap',
        pgn: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4 {Aims at h2.} 9.h3?? Nd4! {Attacks the e2 Queen.} 10.Nxd4 Qh2# {The g4 Knight protects the Queen.}`,
      },
    ],
  },
  'qga-trap': {
    title: "Queen's Gambit Accepted trap",
    tag: '1.d4 d5 2.c4 dxc4 3.e3 b5?',
    intro: "Black tries to keep the extra pawn with ...b5 — a common mistake. White breaks up the pawn chain and then attacks the a8 Rook along the long diagonal.",
    ideas: ["Don't try to keep a gambit pawn at all costs.", 'A Rook in the corner is vulnerable along the long diagonal.'],
    lines: [
      {
        name: 'Winning the a8 Rook',
        pgn: `1.d4 d5 2.c4 dxc4 3.e3 b5? {Trying to hold the pawn.} 4.a4 c6 5.axb5 cxb5 6.Qf3 {Double attack on the a8 Rook (from the f3 Queen and the a1 Rook) — Black will lose material.}`,
      },
    ],
  },
  'damiano-defense': {
    title: 'Punishing the Damiano Defense (2...f6?)',
    tag: '1.e4 e5 2.Nf3 f6?',
    intro: "Defending e5 with the f6 pawn is a mistake: it weakens the e8-h5 diagonal and takes away the g8 Knight's best square. White sacrifices the Knight at once.",
    ideas: ["Don't defend pawns with ...f6/f3 early in the game.", 'Sacrifice material to drag the King into the center.'],
    lines: [
      {
        name: 'Knight sacrifice on e5',
        pgn: `1.e4 e5 2.Nf3 f6? 3.Nxe5! fxe5? 4.Qh5+ Ke7 {(4...g6 5.Qxe5+ and then takes the h8 Rook.)} 5.Qxe5+ Kf7 6.Bc4+ d5 7.Bxd5+ Kg6 8.h4! {The Black King has been dragged out; White has a winning attack.}`,
      },
      {
        name: 'If 4...g6',
        pgn: `1.e4 e5 2.Nf3 f6 3.Nxe5 fxe5 4.Qh5+ g6 5.Qxe5+ Qe7 6.Qxh8 {White wins the Rook.}`,
      },
      {
        name: 'Black limits the damage: 3...Qe7',
        pgn: `1.e4 e5 2.Nf3 f6 3.Nxe5 Qe7! 4.Nf3 Qxe4+ 5.Be2 {Black regains the pawn but falls behind in development, with the Queen out early.}`,
      },
    ],
  },
};
