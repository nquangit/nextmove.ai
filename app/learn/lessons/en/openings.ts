import type { LessonText } from '../types';

export const en: Record<string, LessonText> = {
  'italian-game': {
    title: 'Italian Game (Giuoco Piano)',
    tag: 'C50–C54 · 1.e4 e5 2.Nf3 Nc6 3.Bc4',
    intro: `One of the oldest and easiest openings to learn. White develops quickly, and the bishop on c4 aims straight at **f7** — Black's weakest square, since at the start only the king defends it.\n\nWhite's typical plans: **c3 + d4** to build a big pawn center, or a slower setup with **d3**, castling and then the knight maneuver b1-d2-f1-g3.`,
    ideas: [
      'Develop knights before bishops and castle early.',
      'c3 prepares d4 — don\'t push d4 while e4 is undefended.',
      'Black frees the position with a well-timed ...d5 break.',
      'Always watch f7 (for Black) and f2 (for White).',
    ],
    lines: [
      {
        name: 'Main line: c3 + d4',
        pgn: `1.e4 {Takes the center and opens lines for the queen and the f1 bishop.} e5 {Black also claims the center.}
2.Nf3 {Develops the knight and attacks the e5 pawn at once.} Nc6 {Defends e5 with a developing move.}
3.Bc4 {The bishop aims at f7 — Black's weakest square.} Bc5 {Black answers in kind: the bishop aims at f2.}
4.c3 {Prepares d4 for a big pawn center; also frees b3 for the queen.} Nf6 {Counterattacks the e4 pawn.}
5.d4 {Right on plan: hits both the c5 bishop and the e5 pawn.} exd4 6.cxd4 Bb4+ {The bishop must leave c5; checking avoids losing time.}
7.Bd2 {Blocks the check and offers a bishop trade.} Bxd2+ 8.Nbxd2 d5! {The typical central break: White gets no time to consolidate e4-d4.}
9.exd5 Nxd5 10.Qb3 {Attacks the d5 knight and pressures b7.} Nce7 11.O-O O-O 12.Rfe1 c6 {Equal: White has an isolated d4 pawn but more active pieces.}`,
      },
      {
        name: 'If Black plays 3...Nf6 (Two Knights Defense) — 4.d3',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 {Two Knights Defense: counterattacks e4 instead of developing the bishop.}
4.d3 {The safe, modern approach: keep e4 solid and play slowly but surely.} Be7 5.O-O O-O 6.Re1 d6 7.c3 {Plan: Nbd2-f1-g3, then d4 or a kingside attack.}`,
      },
      {
        name: 'If Black plays 3...Nf6 — 4.Ng5 attacking f7',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 {Aims straight at f7 together with the c4 bishop.} d5! {The correct reply: blocks the c4 bishop's diagonal.}
5.exd5 Na5! {Chases the bishop; Black gives up a pawn for faster development. (5...Nxd5? allows the Fried Liver attack — see Traps.)}
6.Bb5+ c6 7.dxc6 bxc6 8.Be2 h6 9.Nf3 e4 10.Ne5 {Black is a pawn down but has strong initiative, and White's knight keeps getting chased.}`,
      },
      {
        name: 'If Black plays 3...Be7 (Hungarian Defense)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7 {Passive but solid: avoids every trick against f7.}
4.d4 {When Black is passive, White opens the center at once.} exd4 5.Nxd4 d6 6.O-O Nf6 7.Nc3 O-O 8.h3 {White develops freely and has more space.}`,
      },
    ],
  },
  'ruy-lopez': {
    title: 'Ruy López (Spanish Game)',
    tag: 'C60–C99 · 1.e4 e5 2.Nf3 Nc6 3.Bb5',
    intro: `The most "classical" opening after 1.e4 e5. The bishop on b5 attacks the c6 knight — the piece defending e5 — creating **indirect** pressure that lasts the whole game.\n\nThe subtlety: 4.Bxc6 followed by Nxe5 does **not** win the pawn yet (Black has ...Qd4 or ...Qg5), but that threat always hangs in the air.`,
    ideas: [
      'Retreat the bishop a4-b3-c2 to keep the diagonal; don\'t rush to trade it.',
      'c3 + h3 before d4 — this avoids ...Bg4 pinning the f3 knight.',
      'The knight route b1-d2-f1-g3 heads for the kingside.',
      'Black holds with ...a6, ...b5, ...d6 and counterattacks on the queenside (...Na5, ...c5).',
    ],
    lines: [
      {
        name: 'Closed Variation (Morphy, Chigorin)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 {Attacks the defender of e5.} a6 {Morphy Defense: "questions" the bishop at once.}
4.Ba4 {Keeps the pinning diagonal instead of trading.} Nf6 5.O-O {Castles first: if ...Nxe4, Re1 wins it back.} Be7
6.Re1 {Defends e4 and prepares c3-d4.} b5 7.Bb3 d6 8.c3 {Gives the bishop a retreat on c2 and prepares d4.} O-O
9.h3 {Stops ...Bg4 pinning the knight before d4 is pushed.} Na5 {Chigorin Variation: chases the bishop and prepares ...c5.}
10.Bc2 c5 11.d4 Qc7 12.Nbd2 {The knight goes d2-f1-g3: the classic route toward the kingside.}`,
      },
      {
        name: 'If Black plays 3...Nf6 (Berlin Defense)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 {Berlin Defense — the extremely solid "Berlin Wall".}
4.O-O Nxe4 {Takes the pawn, knowing White will win it back.} 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 {The Berlin endgame: Black has lost the right to castle but has the bishop pair and a very hard position to crack.}`,
      },
      {
        name: 'If White trades: 4.Bxc6 (Exchange Variation)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 {Exchange Variation: damages Black's pawn structure.} dxc6 {Recapturing away from the center opens the c8 bishop; Black has the bishop pair.}
5.O-O f6 {Holds e5 firmly.} 6.d4 exd4 7.Nxd4 c5 8.Nb3 Qxd1 9.Rxd1 {White has a "clean" 4-vs-3 kingside pawn majority — a long-term endgame advantage.}`,
      },
      {
        name: 'If Black plays 5...Nxe4 (Open Variation)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 {Open Variation: Black takes the pawn to get active play.}
6.d4 b5 7.Bb3 d5 8.dxe5 Be6 {Black keeps a strong knight on e4 in the center; White targets the c6 pawn and the d-file.}`,
      },
    ],
  },
  'scotch-game': {
    title: 'Scotch Game',
    tag: 'C45 · 1.e4 e5 2.Nf3 Nc6 3.d4',
    intro: `White opens the center on move 3. Less theory than the Ruy López and a clear position: White's knight lands on d4 and both sides develop quickly.`,
    ideas: ['The d4 knight is strong in the center — support it with Be3 and c3.', 'Black counterattacks d4 with ...Bc5 and ...Qf6.', 'The line 4...Nf6 5.Nxc6 bxc6 6.e5 gives White space.'],
    lines: [
      {
        name: 'Main line 4...Bc5',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.d4 {Opens the center immediately.} exd4 4.Nxd4 {The knight occupies the center.} Bc5 {Attacks the d4 knight.}
5.Be3 {Defends the knight with a developing move.} Qf6 {Increases pressure on d4.} 6.c3 Nge7 7.Bc4 {Develops and eyes f7.} O-O 8.O-O Bb6 {Balanced, with many active pieces.}`,
      },
      {
        name: 'If Black plays 4...Nf6 (Mieses Variation)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Nf6 {Counterattacks e4.} 5.Nxc6 bxc6 6.e5 {Kicks the f6 knight and gains space.} Qe7 7.Qe2 Nd5 8.c4 {White gains space; Black has doubled c-pawns but active pieces.}`,
      },
    ],
  },
  'kings-gambit': {
    title: 'King\'s Gambit',
    tag: 'C30–C39 · 1.e4 e5 2.f4',
    intro: `The romantic opening of the 19th century: White **sacrifices the f-pawn** to break Black's center, open the f-file for the rook and take the center with d4. The risk: White's king is exposed on the e1-h4 diagonal.`,
    ideas: ['Nf3 stops ...Qh4+.', 'd4 + Bxf4 regains the pawn when possible.', 'Black should return the pawn at the right moment to develop (...d5, ...d6).', 'Watch the e1-h4 and g1-a7 diagonals.'],
    lines: [
      {
        name: 'Gambit accepted (Kieseritzky)',
        pgn: `1.e4 e5 2.f4 {Sacrifices the f-pawn to break the center and open the f-file.} exf4 {Gambit accepted.}
3.Nf3 {Stops ...Qh4+ and prepares d4.} g5 {Black tries to hold the extra pawn.} 4.h4 {Undermines the pawn chain at once.} g4 5.Ne5 {Kieseritzky Gambit: the knight jumps to the center.}
Nf6 6.d4 d6 7.Nd3 Nxe4 8.Bxf4 {White regains the pawn; a sharp position for both sides.}`,
      },
      {
        name: 'Declined with 2...Bc5',
        pgn: `1.e4 e5 2.f4 Bc5 {Gambit declined: the bishop controls the g1-a7 diagonal, making it hard for White to castle short.}
3.Nf3 d6 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2 {White has a big pawn center, Black has good development.}`,
      },
      {
        name: 'Trap: 2...Bc5 3.fxe5?? Qh4+',
        pgn: `1.e4 e5 2.f4 Bc5 3.fxe5?? {Greedily grabs the pawn.} Qh4+ {The e1-h4 diagonal is wide open!} 4.g3 Qxe4+ {A fork: king and the h1 rook.} 5.Qe2 Qxh1 {Black is a full rook up.}`,
      },
      {
        name: 'Falkbeer Countergambit: 2...d5',
        pgn: `1.e4 e5 2.f4 d5 {Countergambit: strikes the center instead of taking the pawn.} 3.exd5 exf4 {Modern line: only now taking the f-pawn.} 4.Nf3 Nf6 5.Bb5+ c6 6.dxc6 bxc6 7.Bc4 Nd5 {Black develops quickly and the f4 pawn is annoying.}`,
      },
    ],
  },
  'vienna-game': {
    title: 'Vienna Game',
    tag: 'C25–C29 · 1.e4 e5 2.Nc3',
    intro: `White develops the knight to c3 first, keeping the option of f4 (as in the King's Gambit) but more safely, since e4 is already protected.`,
    ideas: ['f4 once the c3 knight is out.', 'Black\'s best answer is ...d5, striking the center.', 'Bc4 aims at f7 in combination with f4.'],
    lines: [
      {
        name: 'Vienna Gambit 3.f4 d5',
        pgn: `1.e4 e5 2.Nc3 {Develops the knight and keeps the f4 option.} Nf6 3.f4 {Vienna Gambit.} d5 {The right reply: a central counterattack.}
4.fxe5 Nxe4 5.Nf3 Be7 6.d4 O-O 7.Bd3 f5 8.exf6 Bxf6 {En passant capture and recapture: an open, balanced position.}`,
      },
      {
        name: 'If Black plays 2...Nc6',
        pgn: `1.e4 e5 2.Nc3 Nc6 3.Bc4 Nf6 4.d3 {Keeps e4 solid and prepares f4.} Bb4 5.Nf3 d6 6.O-O {A quiet position, similar to the Italian Game.}`,
      },
    ],
  },
  'petrov-defense': {
    title: 'Petrov Defense (Russian Game)',
    tag: 'C42 · 1.e4 e5 2.Nf3 Nf6',
    intro: `Black counterattacks e4 instead of defending e5. Very solid, used by top players to secure draws. Golden rule: after 3.Nxe5 **don't** recapture at once with 3...Nxe4? — first kick the knight with 3...d6.`,
    ideas: ['3...d6! first, then ...Nxe4.', 'Symmetrical structure; Black rarely loses.', 'The e4 knight is strong but needs support from ...d5.'],
    lines: [
      {
        name: 'Main line 3.Nxe5 d6',
        pgn: `1.e4 e5 2.Nf3 Nf6 {A symmetrical counterattack.} 3.Nxe5 d6 {Important: kick the knight first! (3...Nxe4? 4.Qe2 — see Traps.)}
4.Nf3 Nxe4 5.d4 d5 {Firmly supports the e4 knight.} 6.Bd3 Nc6 7.O-O Be7 8.c4 Nb4 9.Be2 O-O 10.Nc3 Bf5 {A solid, balanced position.}`,
      },
    ],
  },
  'sicilian-najdorf': {
    title: 'Sicilian Defense — Najdorf',
    tag: 'B90–B99 · 1.e4 c5',
    intro: `The most popular defense against 1.e4. Black controls d4 **from the flank** with the c-pawn, creating an imbalance: after ...cxd4 Black has a central pawn majority and a half-open c-file.\n\nThe Najdorf (5...a6), favored by Fischer and Kasparov, is flexible: it controls b5 and prepares ...e5 or ...b5.`,
    ideas: [
      'Trading the c-pawn for the d-pawn gives Black a solid center in the long run.',
      'Half-open c-file for Black\'s rooks; queenside counterplay with ...b5-b4.',
      'd5 is a potential weakness after ...e5 — White targets it.',
      'Opposite-side castling = an attacking race.',
    ],
    lines: [
      {
        name: 'Najdorf — English Attack (6.Be3)',
        pgn: `1.e4 c5 {Controls d4 from the flank and creates an imbalance.} 2.Nf3 d6 3.d4 {White opens the center.} cxd4 {Trades a flank pawn for a central pawn.}
4.Nxd4 Nf6 {Attacks e4, forcing Nc3.} 5.Nc3 a6 {Najdorf: controls b5 and prepares ...e5 or ...b5.}
6.Be3 {English Attack: Be3, f3, Qd2, O-O-O, then g4-g5.} e5 {Kicks the knight and gains central space.} 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O Nbd7
11.g4 b5 {Opposite-side castling: an attacking race — whoever is faster wins.}`,
      },
      {
        name: 'If White plays 2.c3 (Alapin Variation)',
        pgn: `1.e4 c5 2.c3 {Prepares d4 to build a pawn center.} Nf6 {Attacks e4 at once.} 3.e5 Nd5 4.d4 cxd4 5.Nf3 Nc6 6.cxd4 d6 {Black breaks up White's pawn center.}`,
      },
      {
        name: 'If White plays 2.d4 (Smith-Morra Gambit)',
        pgn: `1.e4 c5 2.d4 cxd4 3.c3 {Sacrifices a pawn for fast development.} dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 e6 {Blocks the diagonal aimed at f7.} 7.O-O Nf6 8.Qe2 Be7 9.Rd1 e5 {Black closes the d-file and keeps the extra pawn.}`,
      },
      {
        name: 'If White plays 2.Nc3 (Closed Sicilian)',
        pgn: `1.e4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6 6.f4 e6 7.Nf3 Nge7 8.O-O O-O {White attacks slowly on the kingside (f5), Black counterattacks on the queenside (...Rb8, ...b5).}`,
      },
    ],
  },
  'sicilian-dragon': {
    title: 'Sicilian Defense — Dragon',
    tag: 'B70–B79 · 5...g6',
    intro: `The g7 bishop is a dragon "breathing fire" along the long a1-h8 diagonal. The sharpest line is the **Yugoslav Attack** — White castles long and pushes h4-h5 to open the h-file.`,
    ideas: ['The g7 bishop is the soul of the Dragon — don\'t trade it lightly.', 'The exchange sacrifice ...Rxc3 is a classic motif for Black.', 'White: Be3, Qd2, Bh6 to trade off the g7 bishop, then h4-h5.'],
    lines: [
      {
        name: 'Yugoslav Attack',
        pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 {Dragon Variation: the bishop goes to g7.} 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6
9.Bc4 {Aims at g8 and stops ...d5.} Bd7 10.O-O-O Rc8 {The rook goes to the half-open c-file.} 11.Bb3 Ne5 12.h4 h5 {Black stops the h-pawn (Soltis Variation).}`,
      },
      {
        name: 'Classical Variation 6.Be2',
        pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be2 {Quieter: White castles short.} Bg7 7.O-O O-O 8.Be3 Nc6 9.Nb3 Be6 10.f4 Na5 {Black plays on the queenside, eyeing c4.}`,
      },
    ],
  },
  'french-defense': {
    title: 'French Defense',
    tag: 'C00–C19 · 1.e4 e6',
    intro: `Black prepares ...d5 supported by the e6 pawn. Very solid, but with a famous drawback: the **c8 bishop is locked in** behind the e6-d5 pawn chain.\n\nBlack's characteristic breaks: **...c5** (hitting the base of the d4 chain) and **...f6** (hitting the head of the chain on e5).`,
    ideas: ['Attack the base of the pawn chain: ...c5 against d4.', '...Qb6 adds pressure on d4 and b2.', 'Find a way to trade or free the c8 bishop (...b6-Ba6, ...Bd7-e8-h5).', 'White often attacks on the kingside thanks to extra space.'],
    lines: [
      {
        name: 'Classical Variation 3.Nc3 Nf6',
        pgn: `1.e4 e6 {Prepares ...d5 with support from the e6 pawn.} 2.d4 d5 3.Nc3 {Defends e4.} Nf6 {Classical Variation: attacks e4 again.}
4.Bg5 Be7 5.e5 Nfd7 6.Bxe7 Qxe7 7.f4 O-O 8.Nf3 c5 {The typical break: attacking the base of the d4 chain.}`,
      },
      {
        name: 'If White plays 3.e5 (Advance Variation)',
        pgn: `1.e4 e6 2.d4 d5 3.e5 {Advance Variation: gains space and locks the center.} c5 {Strikes at the base of the pawn chain.} 4.c3 Nc6 5.Nf3 Qb6 {Increases pressure on d4 and b2.}
6.a3 c4 {Locks the queenside and stops b4.} 7.Nbd2 Na5 8.Be2 Bd7 9.O-O Ne7 {The knight heads to f5 to keep pressing d4.}`,
      },
      {
        name: 'If White plays 3.exd5 (Exchange Variation)',
        pgn: `1.e4 e6 2.d4 d5 3.exd5 exd5 {The c8 bishop is freed — Black equalizes easily.} 4.Bd3 Nc6 5.c3 Bd6 6.Nf3 Nge7 7.O-O Bg4 {Symmetrical structure; Black plays comfortably.}`,
      },
      {
        name: 'If Black chooses 3...Bb4 (Winawer Variation)',
        pgn: `1.e4 e6 2.d4 d5 3.Nc3 Bb4 {Winawer Variation: pins the c3 knight.} 4.e5 c5 5.a3 Bxc3+ 6.bxc3 Ne7 7.Qg4 {White attacks g7 — compensation for the doubled c-pawns.}
Qc7 8.Qxg7 Rg8 9.Qxh7 cxd4 {Extremely sharp: Black loses kingside pawns but smashes White's center.}`,
      },
      {
        name: 'If White plays 3.Nd2 (Tarrasch Variation)',
        pgn: `1.e4 e6 2.d4 d5 3.Nd2 c5 4.exd5 exd5 5.Ngf3 Nc6 6.Bb5 Bd6 7.dxc5 Bxc5 8.O-O Ne7 {Black plays with an isolated d5 pawn but active pieces.}`,
      },
    ],
  },
  'caro-kann': {
    title: 'Caro-Kann Defense',
    tag: 'B10–B19 · 1.e4 c6',
    intro: `Like the French Defense (preparing ...d5), but the c8 bishop is **not locked in**: Black develops the bishop first and only then plays ...e6. A very solid pawn structure, suited to players who like safe positions.`,
    ideas: ['Get the c8 bishop outside the pawn chain before ...e6.', 'The ...c5 break, as in the French.', 'In the endgame, Black\'s healthy pawn structure is often the better one.'],
    lines: [
      {
        name: 'Classical Variation 4...Bf5',
        pgn: `1.e4 c6 {Prepares ...d5 without blocking the c8 bishop.} 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 {The bishop comes out first, then ...e6.}
5.Ng3 Bg6 6.h4 h6 {Gives the bishop a retreat so the h-pawn can't chase it.} 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6
11.Bd2 Ngf6 12.O-O-O Be7 {A solid structure; Black can castle on either side.}`,
      },
      {
        name: 'If White plays 3.e5 (Advance Variation)',
        pgn: `1.e4 c6 2.d4 d5 3.e5 {Advance Variation.} Bf5 {The bishop comes out before ...e6 locks it in.} 4.Nf3 e6 5.Be2 Nd7 6.O-O Ne7 7.Nbd2 c5 {...c5 breaks White's pawn chain.}`,
      },
      {
        name: 'If White plays 3.exd5 (Exchange Variation)',
        pgn: `1.e4 c6 2.d4 d5 3.exd5 cxd5 4.Bd3 Nc6 5.c3 Nf6 6.Bf4 Bg4 {The c8 bishop gets out — an edge over the French.} 7.Qb3 Qd7 8.Nd2 e6 {Equal.}`,
      },
    ],
  },
  'scandinavian': {
    title: 'Scandinavian Defense',
    tag: 'B01 · 1.e4 d5',
    intro: `Black attacks e4 on the very first move. The queen comes out early, but after ...Qa5 it is hard to exploit. Easy to learn with little theory — a good choice for beginners.`,
    ideas: ['The queen on a5 pins the c3 knight and is safe.', '...c6 gives the queen a retreat.', 'Develop the bishop to f5/g4 before ...e6.'],
    lines: [
      {
        name: 'Main line 3...Qa5',
        pgn: `1.e4 d5 {Attacks e4 immediately.} 2.exd5 Qxd5 {The queen comes out early, but White finds it hard to exploit.} 3.Nc3 {Chases the queen, gaining a tempo.} Qa5 {A safe square, pinning the c3 knight along the a5-e1 diagonal.}
4.d4 Nf6 5.Nf3 c6 {Gives the queen a retreat.} 6.Bc4 Bf5 7.Bd2 e6 8.Qe2 Bb4 9.O-O-O Nbd7 {Black has finished developing; a solid position.}`,
      },
      {
        name: 'If Black chooses 2...Nf6',
        pgn: `1.e4 d5 2.exd5 Nf6 {Recaptures the pawn with the knight instead of the queen.} 3.d4 Nxd5 4.Nf3 g6 5.c4 Nb6 6.Nc3 Bg7 {Black attacks White's center from a distance, Grünfeld-style.}`,
      },
    ],
  },
  'pirc-defense': {
    title: 'Pirc Defense',
    tag: 'B07–B09 · 1.e4 d6 2.d4 Nf6 3.Nc3 g6',
    intro: `A "hypermodern" defense: Black lets White build a center, then attacks it from afar with the g7 bishop and the ...c5 and ...e5 breaks.`,
    ideas: ['The g7 bishop aims at the center.', 'Break the center with ...c5 or ...e5.', 'Beware the Austrian Attack (f4) — it is very dangerous.'],
    lines: [
      {
        name: 'Austrian Attack 4.f4',
        pgn: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 {Austrian Attack: a huge pawn center.} Bg7 5.Nf3 O-O 6.Bd3 Na6 7.O-O c5 {Strikes the center from the flank.}`,
      },
      {
        name: 'If White plays 4.Be3',
        pgn: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3 b5 {Black counterattacks on the queenside before White's attack gets going.}`,
      },
    ],
  },
  'queens-gambit': {
    title: 'Queen\'s Gambit (QGD & QGA)',
    tag: 'D06–D69 · 1.d4 d5 2.c4',
    intro: `The most classical opening after 1.d4. It's called a "gambit", but White almost always regains the pawn. The goal: lure the d5 pawn away from the center.\n\nBlack has two main options: **decline** (2...e6 — QGD) to hold the center, or **accept** (2...dxc4 — QGA) and later give the pawn back to develop freely.`,
    ideas: ['Bg5 pins the f6 knight to increase pressure on d5.', 'The half-open c-file for White\'s rooks.', 'Black frees the position with ...dxc4 + ...Nd5 or ...e5/...c5.', 'Carlsbad structure → the b4-b5 minority attack.'],
    lines: [
      {
        name: 'Queen\'s Gambit Declined — main line',
        pgn: `1.d4 d5 2.c4 {Queen's Gambit: lures the d5 pawn away from the center.} e6 {Declines: keeps d5 solid.} 3.Nc3 Nf6 4.Bg5 {Pins the f6 knight, increasing pressure on d5.} Be7
5.e3 O-O 6.Nf3 Nbd7 7.Rc1 c6 8.Bd3 dxc4 9.Bxc4 Nd5 {Capablanca's freeing maneuver: trade pieces to ease the pressure.}
10.Bxe7 Qxe7 11.O-O Nxc3 12.Rxc3 e5 {Black frees the position with ...e5.}`,
      },
      {
        name: 'If Black accepts 2...dxc4 (QGA)',
        pgn: `1.d4 d5 2.c4 dxc4 {Accepts the gambit — but doesn't try to keep the pawn.} 3.Nf3 Nf6 4.e3 e6 5.Bxc4 c5 {Strikes the center.} 6.O-O a6 {Black develops freely; White often ends up with an isolated d4 pawn.}`,
      },
      {
        name: 'Exchange Variation — Carlsbad structure',
        pgn: `1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 {The Carlsbad structure.} 5.Bg5 c6 6.e3 Be7 7.Bd3 Nbd7 8.Qc2 O-O 9.Nf3 Re8 10.O-O Nf8 {White usually plays the b4-b5 minority attack (see Middlegame).}`,
      },
    ],
  },
  'slav-defense': {
    title: 'Slav Defense',
    tag: 'D10–D19 · 1.d4 d5 2.c4 c6',
    intro: `Black supports d5 with the c-pawn instead of e6, so the c8 bishop stays free to go to f5/g4. As solid as the QGD but more active.`,
    ideas: ['Develop the c8 bishop before ...e6.', 'If White can\'t stop ...b5, ...dxc4 may keep the pawn.', 'White\'s a4 prevents ...b5.'],
    lines: [
      {
        name: 'Main line 4...dxc4',
        pgn: `1.d4 d5 2.c4 c6 {Supports d5 with the c-pawn; the c8 bishop stays free.} 3.Nf3 Nf6 4.Nc3 dxc4 {Takes the pawn, threatening to keep it with ...b5.} 5.a4 {Prevents ...b5.} Bf5 {The bishop comes out before ...e6.}
6.e3 e6 7.Bxc4 Bb4 8.O-O O-O 9.Qe2 Nbd7 {Black has finished developing; a solid position.}`,
      },
      {
        name: 'If White plays 3.cxd5 (Exchange Variation)',
        pgn: `1.d4 d5 2.c4 c6 3.cxd5 cxd5 4.Nc3 Nf6 5.Bf4 Nc6 6.e3 Bf5 {Symmetrical and equal — Black just needs to watch the c-file.}`,
      },
    ],
  },
  'london-system': {
    title: 'London System',
    tag: 'D02 / A46 · 1.d4 + 2.Bf4',
    intro: `A **system** more than an opening: White builds the same setup (d4, Bf4, e3, Nf3, c3, Bd3, Nbd2) almost regardless of what Black plays. Little theory, very popular at every level.`,
    ideas: ['Bf4 comes out before e3 so it isn\'t locked in.', 'The solid c3-d4-e3 pawn triangle.', 'Ne5 + f4 + Qf3 for a kingside attack.', 'h3 gives the bishop a retreat before ...Nh5.'],
    lines: [
      {
        name: 'Standard setup',
        pgn: `1.d4 d5 2.Bf4 {The bishop comes out before e3 so it isn't locked in.} Nf6 3.e3 e6 4.Nf3 c5 5.c3 {The c3-d4-e3 pawn triangle: a solid foundation.} Nc6
6.Nbd2 Bd6 7.Bg3 {Keeps the bishop instead of trading.} O-O 8.Bd3 b6 9.Ne5 {Knight outpost on e5 — preparing f4 and Qf3 for a kingside attack.} Bb7 10.f4`,
      },
      {
        name: 'If Black plays a King\'s Indian setup (...g6)',
        pgn: `1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 d6 6.h3 {Gives the f4 bishop a retreat before ...Nh5.} c5 7.c3 Nc6 8.O-O {The setup stays exactly the same.}`,
      },
      {
        name: 'If Black hits b2 early: 2...c5 + ...Qb6',
        pgn: `1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6 {Targets b2 — a weak spot once the c1 bishop has left.} 5.Qb3 {Offers a queen trade and defends b2.} c4 6.Qc2 {White stays solid; e4 will be the break later.}`,
      },
    ],
  },
  'kings-indian': {
    title: 'King\'s Indian Defense',
    tag: 'E60–E99 · 1.d4 Nf6 2.c4 g6',
    intro: `Black concedes the center to White, then strikes back with **...e5** and attacks on the kingside with ...f5-f4-g5-g4. White usually attacks on the queenside (c5, b4). A favorite of Fischer and Kasparov.`,
    ideas: ['When White pushes d5, Black plays ...Ne8/...Nd7 and then ...f5.', 'A race on opposite wings: Black on the kingside, White on the queenside.', 'The g7 bishop is "bad" after ...e5 but defends very well.'],
    lines: [
      {
        name: 'Classical Variation',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 {Strikes the center from the side.} 7.O-O Nc6 8.d5 Ne7 {Closed center: Black attacks on the kingside, White on the queenside.}
9.Ne1 Nd7 10.Nd3 f5 {The characteristic break.} 11.Bd2 Nf6 12.f3 f4 {Black prepares ...g5-g4 to attack the king.}`,
      },
      {
        name: 'If White plays 5.f3 (Sämisch)',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 {Sämisch: secures e4 and prepares Be3-Qd2.} O-O 6.Be3 e5 7.d5 Nh5 8.Qd2 f5 {Black counterattacks on the kingside at once.}`,
      },
      {
        name: 'If White plays 5.f4 (Four Pawns Attack)',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 {Four Pawns Attack: a huge center, but vulnerable.} O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.exd5 {Black gets a Benoni structure and counterattacks with ...Re8 and ...b5.}`,
      },
    ],
  },
  'nimzo-indian': {
    title: 'Nimzo-Indian Defense',
    tag: 'E20–E59 · 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4',
    intro: `Black pins the c3 knight to control e4, ready to trade bishop for knight to damage White's pawn structure. One of the best defenses against 1.d4.`,
    ideas: ['Control of e4 is the main theme.', 'The ...Bxc3 trade creates doubled c-pawns — target the c4 pawn.', 'White has the bishop pair and needs to open the position.'],
    lines: [
      {
        name: 'Rubinstein Variation 4.e3',
        pgn: `1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 {Pins the c3 knight and controls e4.} 4.e3 O-O 5.Bd3 d5 6.Nf3 c5 7.O-O Nc6 8.a3 Bxc3 9.bxc3 dxc4 10.Bxc4 Qc7 {Black aims for ...e5; White has the bishop pair but doubled c-pawns.}`,
      },
      {
        name: 'If White plays 4.Qc2 (Classical Variation)',
        pgn: `1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Qc2 {Avoids doubled pawns: recaptures with the queen.} O-O 5.a3 Bxc3+ 6.Qxc3 b6 7.Bg5 Bb7 {Black controls e4, White has the bishop pair.}`,
      },
    ],
  },
  'grunfeld': {
    title: 'Grünfeld Defense',
    tag: 'D70–D99 · 1.d4 Nf6 2.c4 g6 3.Nc3 d5',
    intro: `Black lets White build a big pawn center, then attacks it with the g7 bishop, ...c5 and ...Nc6. Very dynamic, with a lot of theory.`,
    ideas: ['Pressure on d4 from g7, c5 and c6.', 'White must hold the center or attack before it collapses.', 'Exchange Variation: White often sacrifices the a2 pawn to develop.'],
    lines: [
      {
        name: 'Exchange Variation',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 d5 {Challenges the center at once.} 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 {The g7 bishop aims at d4 and c3.}
7.Nf3 c5 8.Rb1 O-O 9.Be2 cxd4 10.cxd4 Qa5+ 11.Bd2 Qxa2 12.O-O {White sacrifices the a-pawn for fast development and a strong center.}`,
      },
    ],
  },
  'dutch-defense': {
    title: 'Dutch Defense',
    tag: 'A80–A99 · 1.d4 f5',
    intro: `Black controls e4 with the f-pawn, preparing a kingside attack. The Stonewall structure (pawns c6-d5-e6-f5) gives the knight a superb e4 square, at the cost of a weak e5 square.`,
    ideas: ['A knight on e4 in the Stonewall.', 'Kingside attack with ...Qe8-h5.', 'The e8-h5 diagonal is weak early — beware Qh5+.'],
    lines: [
      {
        name: 'Stonewall',
        pgn: `1.d4 f5 {Controls e4 with the f-pawn.} 2.g3 Nf6 3.Bg2 e6 4.Nf3 d5 5.O-O Bd6 6.c4 c6 {The Stonewall: a strong e4 square for Black's knight, at the cost of a weak e5.}
7.b3 Qe7 8.Ne5 O-O 9.Bb2 b6 {Black solves the c8 bishop problem with ...Bb7 or ...Ba6.}`,
      },
      {
        name: 'If White plays 2.e4 (Staunton Gambit)',
        pgn: `1.d4 f5 2.e4 {Staunton Gambit: opens the position immediately.} fxe4 3.Nc3 Nf6 4.Bg5 e6 5.Nxe4 Be7 {Black stays solid; White has better development.}`,
      },
    ],
  },
  'catalan': {
    title: 'Catalan Opening',
    tag: 'E00–E09 · 1.d4 Nf6 2.c4 e6 3.g3',
    intro: `Combines the Queen's Gambit with a bishop on g2 on the long diagonal, aiming at b7 and d5. Quiet, long-lasting pressure — the style of Kramnik and Carlsen.`,
    ideas: ['The g2 bishop is White\'s most important piece.', 'If Black takes on c4, White regains the pawn with Qa4/Qc2.', 'Pressure along the c-file and the long diagonal.'],
    lines: [
      {
        name: 'Open Catalan',
        pgn: `1.d4 Nf6 2.c4 e6 3.g3 {The bishop will go to g2, aiming down the long diagonal.} d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O dxc4 {Open Catalan: Black takes the pawn.}
7.Qc2 a6 8.Qxc4 b5 9.Qc2 Bb7 10.Bd2 {White regains the pawn; the long-diagonal pressure persists.}`,
      },
    ],
  },
  'english-opening': {
    title: 'English Opening',
    tag: 'A10–A39 · 1.c4',
    intro: `Controls d5 from the flank. After 1...e5 the position is a **reversed Sicilian** with an extra tempo for White. Flexible, and it easily transposes into d4 openings.`,
    ideas: ['The g2 bishop + c3 knight control d5.', 'Expand on the queenside with a3-b4.', 'Usually no hurry to push d4.'],
    lines: [
      {
        name: '1...e5 — Reversed Sicilian',
        pgn: `1.c4 {Controls d5 from the flank.} e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5 5.Bg2 Nb6 6.Nf3 Nc6 7.O-O Be7 8.d3 O-O
9.a3 {Prepares b4 to expand on the queenside — like a Sicilian Dragon with an extra tempo for White.}`,
      },
      {
        name: 'Symmetrical 1...c5',
        pgn: `1.c4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.Nf3 e6 6.O-O Nge7 7.d3 O-O 8.Bd2 d5 {A maneuvering position; both sides fight for d5.}`,
      },
    ],
  },
};
