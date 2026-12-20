import type { LessonText } from '../types';

export const en: Record<string, LessonText> = {
  'endgame-principles': {
    title: 'Endgame principles',
    intro: `The endgame is when most pieces have been traded. The principles change compared to the middlegame:

- **The King is an attacking piece:** bring it to the center right away — it is worth about 4 pawns in the endgame.
- **Passed pawns must be pushed** ("a passed pawn is a criminal that should be kept under lock and key" — Nimzowitsch).
- **Rooks belong behind passed pawns** — yours or your opponent's (Tarrasch's rule).
- **An outside passed pawn** drags the enemy King far away.
- **Trade pieces when ahead in material, trade pawns when behind.**
- **Don't hurry:** if your opponent can't do anything, improve every piece before acting.
- Know the theoretical positions: opposition, the square, Lucena, Philidor, the wrong-colored bishop.

**Basic draws to remember:** King + Bishop or King + Knight cannot mate; two Knights cannot force mate; opposite-colored Bishops are often drawn.`,
    ideas: ['An active King is half the victory.', 'Count tempi in pawn races.', 'Queen vs pawn on the seventh: an a- or c-pawn is often a draw, a central pawn loses.'],
  },
  'mate-kq-vs-k': {
    title: 'Checkmate: King + Queen vs King',
    intro: "A must-know technique. The Queen shrinks the \"box\" around the enemy King (usually standing a Knight's move away from it), pushing it to the edge; then your King comes up to help deliver mate.\n\n**Beware of stalemate:** always check that the enemy King still has a move.",
    ideas: ["Keep the Queen a Knight's move from the enemy King to shrink the box.", 'Once the enemy King is on the edge, bring your King closer.', 'Never leave the enemy King without moves when it is not in check (stalemate).'],
    lines: [
      {
        name: 'Technique',
        pgn: `1.Qd3 {The Queen cuts the box: the Black King is restricted.} Ke6 2.Kf2 {Bring the King into play.} Kf6 3.Qd6+ {Push the King toward the edge.} Kf7 4.Kf3 Kg8 5.Qe7 {Locks the seventh rank: the Black King only has the eighth.}
Kh8 6.Kf4 Kg8 7.Kf5 Kh8 8.Kf6 {The White King arrives to help — careful not to leave Black without moves.} Kg8 9.Qg7# {The Queen is protected by the King.}`,
      },
    ],
  },
  'mate-kr-vs-k': {
    title: 'Checkmate: King + Rook vs King',
    intro: "The Rook cuts off the enemy King along a rank or file, your King steps up to stand **opposite** the enemy King (opposition), and then the Rook checks to push it back one rank at a time. Repeat until the edge of the board.",
    ideas: ['The Rook cuts the box, the King pushes.', 'When the Kings face each other, the Rook checks.', 'If the enemy King attacks the Rook, move the Rook to the far side.'],
    lines: [
      {
        name: 'Technique',
        pgn: `1.Kd2 Kd5 2.Kc2 Ke6 3.Kd3 Ke5 4.Rf1 {The Rook cuts off the f-file.} Ke6 5.Kd4 Kd6 6.Re1 {Cuts off the e-file.} Kc6 7.Kc4 Kd6 8.Re4 Kc6 9.Rd4 {Cuts off the d-file.}
Kb6 10.Rd6+ {Check to push it back.} Kb7 11.Kb5 Kc7 12.Rd1 {Waiting move.} Kb7 13.Rd7+ Kc8 14.Kc6 Kb8 15.Rd8+ Ka7 16.Rc8 {Waiting move — keeping the Black King on the edge.} Ka6 17.Ra8# {Checkmate.}`,
      },
    ],
  },
  opposition: {
    title: 'Opposition',
    intro: 'Two Kings facing each other **one square** apart: the side **to move** is the side that must give way. That is "the opposition" — the key to every pawn endgame.\n\nHere the Kings face each other with White to move — but White has a **pawn waiting move** 1.e3!, which passes the move to Black. That waiting move can only be used once: don\'t waste it.',
    ideas: ['When the Kings face each other, the side that moved last "has" the opposition.', 'A pawn still on its second rank gives a precious waiting move.', 'The King in front of the pawn matters more than the pawn.', 'A King on the sixth rank in front of its pawn (not a rook pawn) always wins.'],
    lines: [
      {
        name: 'The waiting move 1.e3!',
        pgn: `1.e3! {Waiting move: now Black must move and loses the opposition.} Kf6 2.Kd5 {The White King advances.} Ke7 3.Ke5 {Takes the opposition.} Kf7 4.Kd6 Kf6 5.e4 Kf7 6.e5 Ke8 7.Ke6 {King on the sixth rank in front of the pawn — a certain win.} Kd8 8.Kf7 {The King controls the promotion square.} Kd7 9.e6+ Kd8 10.e7+ Kd7 11.e8=Q+ {Promotes to a Queen.}`,
      },
      {
        name: 'Wrong: wasting the waiting move — draw',
        pgn: `1.Kd4 Kd6 2.e4? {Pushing too soon wastes the pawn waiting move (2.e3! was correct).} Ke6 {Black keeps the opposition.} 3.e5 Ke7 4.Kd5 Kd7 5.e6+ Ke7 6.Ke5 Ke8 7.Kd6 Kd8 8.e7+ Ke8 9.Ke6 {Stalemate — Black has no moves, draw.}`,
      },
    ],
  },
  'rule-of-square': {
    title: 'The rule of the square',
    intro: 'Draw a square from the pawn to the promotion rank (side = number of squares left). If the enemy King can **step into the square** (counting whose move it is), it catches the pawn; if not, the pawn promotes.\n\nPawn on a4: the square is a4–e4–e8–a8. Black to move: 1...Ke5 enters the square.',
    ideas: ["No need to calculate move by move — just draw the square.", 'A pawn on its second rank can move 2 squares: draw the square from the third rank.'],
    lines: [
      { name: 'Black catches the pawn', pgn: `1...Ke5 {Enters the square.} 2.a5 Kd6 3.a6 Kc7 4.a7 Kb7 5.a8=Q+ Kxa8 {Draw.}` },
    ],
  },
  lucena: {
    title: 'Lucena position — "building a bridge"',
    intro: "The most important winning position in Rook endgames. The pawn is on the seventh rank, your King is on the promotion square, and the enemy King is cut off. The technique: bring the Rook to the **fourth rank** to build a \"bridge\" that shields your King from checks.",
    ideas: ['Step 1: check with the Rook to push the enemy King one more file away.', 'Step 2: Rook to the fourth rank (build the bridge).', 'Step 3: the King leaves the corner; when checked, the Rook blocks.'],
    lines: [
      {
        name: 'Building the bridge',
        pgn: `1.Rd1+ {Pushes the Black King one more file away.} Ke7 2.Rd4! {Builds the bridge on the fourth rank.} Ra1 3.Kc7 Rc1+ 4.Kb6 Rb1+ 5.Kc6 Rc1+ 6.Kb5 Rb1+ 7.Rb4 {The bridge blocks the checks — the pawn will promote.}`,
      },
    ],
  },
  philidor: {
    title: 'Philidor position — the drawing defense',
    intro: "The basic defensive setup in Rook vs Rook + Pawn. The defending King stands in front of the pawn; the Rook holds the **sixth rank** (the third rank from your side) so the enemy King can't get in. As soon as the pawn reaches the sixth rank, the Rook drops to the first rank to **check from behind**.",
    ideas: ['The Rook holds the sixth rank until the pawn steps onto it.', "Then the Rook goes to the opponent's back rank and checks repeatedly.", 'The defending King stands on the promotion square.'],
    lines: [
      {
        name: 'The defense',
        pgn: `1...Rc6 {Holds the sixth rank and waits.} 2.Rb8+ Kd7 3.Rb7+ Ke8 4.e6 {The pawn reaches the sixth — the White King has no shelter left.} Rc1! {The Rook goes back to check from a distance.} 5.Kf6 Rf1+ 6.Ke5 Re1+ 7.Kd6 Rd1+ {Endless checks — draw.}`,
      },
    ],
  },
  'wrong-bishop': {
    title: 'Rook pawn + wrong-colored bishop',
    intro: "The h-pawn promotes on h8 (a **dark** square), but White has a **light-squared** Bishop — it can't control h8. If the Black King reaches the corner, White cannot win despite being a Bishop and a pawn up.\n\nThe defender should remember: run the King to the corner!",
    ideas: ['The "right-colored" Bishop is the one matching the color of the promotion square.', 'The side down material can trade into this position to hold a draw.'],
    lines: [{ name: "Can't be won", pgn: `1.h6 Kg8 2.Bc4+ Kh8 3.h7 {Stalemate! Black has no moves — draw.}` }],
  },
  'pawn-breakthrough': {
    title: 'Pawn breakthrough',
    intro: 'Three pawns against three, Kings far away. White sacrifices two pawns to clear the way for the third to promote. The key is that the **middle pawn** goes first.',
    ideas: ['Break through when your pawns are further advanced.', "Count: can the enemy King get back in time?"],
    lines: [
      { name: 'Solution', pgn: `1.b6! axb6 2.c6! bxc6 3.a6 {Nothing can stop it.} Kf7 4.a7 Ke7 5.a8=Q {Promotes to a Queen.}` },
      { name: 'If 1...cxb6', pgn: `1.b6 cxb6 2.a6! bxa6 3.c6 Kf7 4.c7 Ke7 5.c8=Q` },
    ],
  },
};
