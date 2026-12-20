import type { LessonText } from '../types';

export const en: Record<string, LessonText> = {
  'evaluate-position': {
    title: 'Evaluating the position & making a plan',
    intro: `When there is no tactic, evaluate the position by its factors, then choose a plan aimed at your opponent's weaknesses:

1. **Material** — who is ahead? (Queen 9, Rook 5, Bishop 3, Knight 3, Pawn 1)
2. **King safety** — has the King castled, is its pawn shelter intact?
3. **Piece activity** — which pieces are well placed, which are passive? Who controls the open files and long diagonals?
4. **Pawn structure** — isolated, doubled, backward and passed pawns.
5. **Space & center** — who controls more squares?

**Making a plan:** find your worst piece and improve it; find your opponent's weakness and pile up on it; push pawns on the wing where you are stronger (usually the side your pawn chain points to).

**Ask before every move:** What is my opponent's last move trying to do? Does my move leave a piece undefended?`,
    ideas: ['Improve your worst piece.', 'Play on the wing where you are stronger.', 'A mediocre plan is better than no plan.'],
  },
  'opera-game': {
    title: 'The Opera Game: Morphy – Brunswick & Isouard (1858)',
    intro: 'The most famous teaching game of all time. Morphy shows it perfectly: **develop quickly, open the position when the opponent is behind in development, pin pieces, concentrate force against the King**, and finish with a Queen sacrifice.',
    ideas: ['Trade Bishop for Knight to gain a lead in development.', 'Castle queenside to bring the Rook to the open d-file.', 'The finish: a Queen sacrifice decoys the Knight, then the Rook mates.'],
    lines: [
      {
        name: 'The game',
        pgn: `1.e4 e5 2.Nf3 d6 {Philidor Defense — somewhat passive.} 3.d4 Bg4?! {Pins the Knight but will have to give up the Bishop.} 4.dxe5 Bxf3 {(4...dxe5 5.Qxd8+ loses the e5 pawn.)} 5.Qxf3 dxe5
6.Bc4 {Threatens Qxf7#.} Nf6 7.Qb3! {Attacks f7 and b7 at the same time.} Qe7 {Defends f7, accepting that it blocks the f8 Bishop.} 8.Nc3 {Morphy keeps developing instead of taking the b7 pawn.}
c6 9.Bg5 {Pins the f6 Knight.} b5? 10.Nxb5! {Knight sacrifice to open lines.} cxb5 11.Bxb5+ Nbd7 12.O-O-O {Rook to the d-file; the d7 Knight is pinned twice.} Rd8
13.Rxd7! Rxd7 14.Rd1 {More pressure on the pinned d7 Rook.} Qe6 15.Bxd7+ Nxd7 16.Qb8+!! {Queen sacrifice decoys the d7 Knight.} Nxb8 17.Rd8# {Checkmate.}`,
      },
    ],
  },
  'pawn-structure': {
    title: 'Pawn structure',
    intro: `Pawns can't move backward, so the pawn structure decides long-term plans.

- **Isolated pawn** (like d5 here): no friendly pawn on an adjacent file to protect it. *Pros:* space, a half-open file, outposts on e4/c4. *Cons:* the square in front (d4) is a superb blockading square for an enemy Knight; it is weak in the endgame.
- **Doubled pawns:** two pawns on the same file — hard to defend, but they open an extra file for the Rooks.
- **Backward pawn:** left behind, not protected by other pawns and unable to advance safely.
- **Passed pawn:** no enemy pawn in front of it on its file or the two adjacent files — the closer to the endgame, the stronger it gets.
- **Pawn chain:** attack the **base** of the chain (e.g. ...c5 against d4 in the French Defense).

**With an isolated pawn:** its owner should play actively and attack (push d5 at the right moment); the other side should **blockade** the square in front of it and trade pieces.`,
    ideas: ['Blockade an isolated pawn with a Knight.', 'Trade minor pieces when playing against an isolated pawn.', "Don't create pawn weaknesses unnecessarily."],
    lines: [
      {
        name: 'Blockading d4',
        pgn: `9.Nb3 {The Knight heads for d4 — the ideal blockading square in front of the isolated pawn.} Bd6 10.Nbd4 O-O 11.c3 {Reinforces the d4 Knight.} Bg4 {Black uses piece activity to compensate for the weakness.}`,
      },
    ],
  },
  outposts: {
    title: 'Strong squares & outposts',
    intro: 'A **strong square (outpost)** is a square that enemy pawns can never attack, ideally in the center or in enemy territory and protected by your own pawn. A Knight on an outpost is often worth as much as a Rook.\n\nIn this Najdorf position, after ...e5 no Black pawn can control **d5** any more — the whole fight revolves around d5.',
    ideas: ['Knights need outposts; Bishops need open diagonals.', 'Trade off the piece guarding the strong square (e.g. the e6 Bishop) to occupy it.', 'The side with the weak square usually keeps the Bishop of that color to defend it.'],
    lines: [
      {
        name: 'Holding on to d5',
        pgn: `10.Qd2 Nbd7 11.a4 {Prevents ...b5 — Black can't drive the c3 Knight away from controlling d5.} Rc8 12.a5 {Fixes Black's b7 pawn. Next plan: Rfd1, Bf3, Nd5.}`,
      },
    ],
  },
  'good-bad-bishop': {
    title: 'Good Bishop, bad Bishop & the Bishop pair',
    intro: `A **bad Bishop** is one blocked by its own pawns (on its color). In the French Defense, Black's c8 Bishop is locked in by the e6-d5 chain.

**Rule:** put your pawns on squares of the **opposite color** to your Bishop. Look to trade the bad Bishop (e.g. ...b6 + ...Ba6) or bring it outside the pawn chain.

The **Bishop pair** in an open position is worth about half a pawn more than Bishop + Knight or two Knights. In closed positions, on the other hand, Knights are often better.`,
    ideas: ['Open the position when you have the Bishop pair.', 'Keep it closed with Knights against Bishops.', 'Opposite-colored Bishops: drawish in the endgame, but strong for the attacker in the middlegame.'],
    lines: [
      {
        name: 'Black plays with the bad c8 Bishop',
        pgn: `8.Na3 Nf5 {The Knight presses d4.} 9.Nc2 Bb4+ {Trading the "good" Bishop (f8) makes the c8 Bishop even worse — Black must weigh it.} 10.Kf1 Bd7 {The c8 Bishop can only go to d7 — a truly bad Bishop.}`,
      },
    ],
  },
  'open-files': {
    title: 'Open files, Rook on the seventh rank',
    intro: `Rooks need **open files** (no pawns) or half-open files. The typical plan:

1. Take the open file (often the c-, d- or e-file).
2. Double Rooks (two Rooks on the same file) or Queen + Rook.
3. Invade the **seventh rank** (the second rank for Black): a Rook on the seventh attacks pawns and cuts off the enemy King.

Two Rooks on the seventh ("pigs on the seventh") are often enough to mate or force perpetual check.`,
    ideas: ['Whoever takes the open file first usually benefits.', 'Trade Rooks on the open file to win control of it.', 'Activate the King once Queens are off.'],
    lines: [
      {
        name: 'Invading the seventh rank',
        pgn: `1.Rc7! {Black's Rook is stuck behind the d5 pawn — White's Rook takes the open c-file and reaches the seventh.} b5 2.Rxa7 Rb8 3.Kf1 {A pawn up, and the seventh-rank Rook still ties Black down; next the King goes to the center.}`,
      },
    ],
  },
  'minority-attack': {
    title: 'The Minority Attack (Carlsbad structure)',
    intro: "In the Carlsbad structure (Queen's Gambit Exchange), White has 2 queenside pawns (a, b) against Black's 3 (a, b, c). It sounds absurd, but White pushes **b4-b5** to trade pawns and **create a weakness** on c6 or an isolated d5 pawn for Black.",
    ideas: ['Goal: create a backward c6 pawn or an isolated d5 pawn.', 'Rook on b1, pawn on a3/a4 support b4-b5.', 'Black counterattacks on the kingside (...Ne4, ...Ng6, ...f5).'],
    lines: [
      {
        name: 'The b4-b5 plan',
        pgn: `11.Rab1 {The Rook supports the b-pawn.} Ng6 {Black shifts pieces to the kingside.} 12.b4 a6 13.a4 Bd6 14.b5 axb5 15.axb5 {Black must soon choose: ...cxb5 leaving an isolated d5 pawn, or let White play bxc6 creating a backward c6 pawn.}`,
      },
    ],
  },
  'greek-gift': {
    title: 'The Bishop sacrifice on h7 ("Greek Gift")',
    intro: `The classic sacrifice: **Bxh7+**, then **Ng5+** and **Qh5** (or Qd3/Qg4) attacking the castled King.

**Usual conditions:** a Bishop on d3 aiming at h7, a Knight on f3 that can jump to g5 without being taken by an e7 Bishop, a Queen that reaches h5 quickly, an e5 pawn that takes f6 away from a defending Knight, and no Black Knight on f6.

Here Black's Bishop is on b4 (not covering g5) and the e5 pawn has driven the Knight from f6 — the perfect moment.`,
    ideas: ['Check the conditions before sacrificing.', 'If the King retreats to g8, Qh5 threatens Qh7#.', 'If the King comes out to g6/h6, Queen + Knight + h-pawn keep hunting it.'],
    lines: [
      {
        name: 'The sacrifice',
        pgn: `8.Bxh7+! Kxh7 9.Ng5+ {Knight check; the b4 Bishop can't get back in time.} Kg8 10.Qh5 {Threatens Qh7#.} Qxg5 {Black is forced to give up the Queen.} 11.Bxg5 {White has Queen for Knight + Bishop and the attack goes on.}`,
      },
    ],
  },
  'opposite-castling': {
    title: 'Attacks on opposite wings & pawn storms',
    intro: `When the center is **locked**, each side attacks on a different wing. The rule: **attack on the wing your pawn chain points to.**

In the King's Indian: Black's d6-e5 chain points to the kingside → Black pushes ...f5-f4, ...g5-g4. White's d5-e4 chain points to the queenside → White pushes c5, b4.

With **opposite-side castling**, pushing pawns at the enemy King does not weaken your own King — it is a race, and every tempo counts.`,
    ideas: ['Closed center → attack on the wing; open center → wing attacks are risky.', 'Count tempi: who opens a file to the King first?', "Don't defend passively while racing to attack."],
    lines: [
      {
        name: 'The race on opposite wings',
        pgn: `9.Ne1 {Prepares f3 and c5.} Nd7 {Clears the way for the f-pawn.} 10.Be3 f5 11.f3 f4 {The f-pawn hits the Bishop and clears the way for ...g5-g4.} 12.Bf2 g5 13.c5 Ng6 {Black masses on the kingside while White breaks on the queenside — whoever is faster wins.}`,
      },
    ],
  },
  'exchanges-prophylaxis': {
    title: 'When to trade & prophylactic thinking',
    intro: `**Trade pieces when:**
- You are ahead in material (trade pieces, not pawns).
- You are **short** of space: every trade gives your remaining pieces room (conversely, the side with more space should avoid trades).
- It removes your opponent's most dangerous attacker or best defender.
- It leads to a winning endgame (e.g. you have an outside passed pawn).

**Don't trade when:** you are attacking, your pieces are more active, or the trade costs you a strong square or the Bishop pair.

**Prophylactic thinking (prophylaxis — Nimzowitsch, Petrosian, Karpov):** before carrying out your own plan, ask *"what does my opponent want to do?"* and stop it. Examples: h3 prevents ...Bg4, a4 prevents ...b5, Kh1 avoids checks on the g1-a7 diagonal.`,
    ideas: ['The side with less space should trade pieces.', 'A well-timed prophylactic move can be worth more than an attack.', '"Worst piece" — improve it or trade it.'],
  },
};
