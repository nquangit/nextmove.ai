import type { LessonText } from '../types';

export const en: Record<string, LessonText> = {
  'learning-path': {
    title: 'Chess learning path',
    intro: `A suggested order for this section:

1. **Fundamentals:** the board, notation, piece values, special moves, draw rules.
2. **Checkmate patterns & basic tactics** (the *Tactics* section) — the most important thing at any level below 1800.
3. **Opening principles** + **opening traps** so you don't lose early.
4. **Basic endgames:** mating with queen/rook, opposition, the rule of the square, Lucena, Philidor.
5. **One opening for White and two defences for Black** (one against 1.e4, one against 1.d4) — understand the ideas, don't memorise.
6. **Middlegame:** evaluating positions, pawn structure, strong squares, planning.

**How to study effectively:** in each lesson use **Practice** mode to play your side's moves yourself; then play the computer from that position (the *Play vs computer* button). Play slow games and analyse your own losses.`,
    ideas: ['Tactics first, strategy later.', 'Understanding "why" matters more than memorising moves.', 'Solve a few tactics puzzles every day.'],
  },
  'board-notation': {
    title: 'The board & chess notation',
    intro: `The board is 8×8, with a **light square in each player's bottom-right corner**. **Files** are lettered a–h from left to right (from White's side), **ranks** are numbered 1–8 starting from White's side.

**Algebraic notation (SAN):**
- Pieces: **K** king, **Q** queen, **R** rook, **B** bishop, **N** knight; pawns have no letter. For example \`Nf3\` = knight to f3, \`e4\` = pawn to e4.
- \`x\` = capture (\`Bxc6\`, \`exd5\`), \`+\` = check, \`#\` = checkmate.
- \`O-O\` kingside castling, \`O-O-O\` queenside castling, \`e8=Q\` promotion.
- When two pieces of the same type can reach a square, add the starting file/rank: \`Nbd7\`, \`R1e2\`.

**Annotation symbols:** \`!\` good move, \`!!\` brilliant move, \`?\` weak move, \`??\` blunder, \`!?\` interesting move, \`?!\` dubious move.

Arrows on the board: \`1.e4\` and \`Nf3\`.`,
    ideas: ['Read notation fluently so you can learn from books and videos.', 'Record your own games so you can analyse them.'],
  },
  'piece-values': {
    title: 'How the pieces move & their values',
    intro: `- **Pawn (1):** moves forward 1 square (2 on its first move), captures 1 square diagonally forward.
- **Knight (3):** moves in an L-shape (2 squares + 1 square); the only piece that can jump over others.
- **Bishop (3):** moves diagonally any distance; each bishop stays on one colour of square all game.
- **Rook (5):** moves horizontally and vertically any distance.
- **Queen (9):** rook + bishop combined — the strongest piece.
- **King (priceless):** moves 1 square in any direction and may not move into an attacked square. In the endgame the king fights like a piece worth about 4 pawns.

**Trades:** bishop for knight is usually equal; giving a rook for a knight/bishop is **losing the exchange** (about 2 points down). Two minor pieces are usually stronger than a rook + a pawn in the middlegame.

Values are only a guide: an active piece can be worth more than a "bigger" but passive one.`,
    ideas: ['Always count material before and after trades.', 'The bishop pair ≈ +0.5 pawn in open positions.'],
  },
  'special-moves': {
    title: 'Special moves: castling, en passant, promotion',
    intro: `**Castling:** the king moves 2 squares toward a rook, and the rook jumps over to stand next to the king. Conditions: neither the king nor the rook has moved, there are no pieces between them, the king is **not in check**, and it does not pass through or land on an attacked square.

**En passant:** when an enemy pawn advances 2 squares and lands right next to your pawn (on the 5th rank for White), you may capture it as if it had moved only 1 square — **only on the very next move**.

**Promotion:** a pawn that reaches the last rank must become a queen, rook, bishop or knight (usually a queen; sometimes a knight to give check, or an underpromotion to avoid stalemate).

Pick each line below to see an illustration.`,
    lines: [
      { name: 'Kingside castling', pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.O-O {King e1→g1, rook h1→f1.} Nf6 5.d3 O-O {Black castles kingside too.}` },
      { name: 'Queenside castling', pgn: `1.d4 d5 2.Nc3 Nc6 3.Bf4 Bf5 4.Qd2 Qd7 5.O-O-O {King e1→c1, rook a1→d1.} O-O-O` },
      { name: 'En passant', pgn: `1.e4 Nf6 2.e5 d5 {The d-pawn advances 2 squares, landing next to the e5 pawn.} 3.exd6 {En passant: the e5 pawn captures onto d6.}` },
      { name: 'Promotion', pgn: `1.e4 d5 2.exd5 c6 3.dxc6 Nf6 4.cxb7 Bf5 5.bxa8=Q {The pawn reaches the 8th rank and becomes a queen.}` },
    ],
  },
  'check-mate-draw': {
    title: 'Check, checkmate, stalemate & draw rules',
    intro: `- **Check:** the king is attacked — you must deal with it (move away, block, or capture the checking piece).
- **Checkmate:** in check with no way out → you lose.
- **Stalemate:** the side to move is **not in check** but has no legal move → **draw**. This is a big trap when you're winning!

**Other draws:** threefold repetition; 50 consecutive moves without a capture or pawn move; insufficient mating material (king vs king, king + bishop, king + knight); agreement between the players.

**The position:** White is a queen up, but 1.Qc7?? is stalemate!`,
    ideas: ['When far ahead, always leave your opponent at least one move.', 'The losing side may deliberately aim for stalemate or perpetual check.'],
    lines: [
      { name: 'Mistake: stalemate', pgn: `1.Qc7?? {Black's king is not in check but has no moves left — draw!}` },
      { name: 'Correct: bring the king closer', pgn: `1.Kg2 {Leave Black's king room to move and bring White's king closer.} Kb7 2.Kf2 Kb8 3.Qc6 {The queen is a knight's move from Black's king — still leaving a7/b8 free.} Ka7 4.Ke3 Kb8 5.Kd4 Ka7 6.Kc5 Kb8 7.Qd7 Ka8 8.Kc6 Kb8 9.Qb7# {Checkmate.}` },
    ],
  },
  'opening-principles': {
    title: '10 opening principles',
    intro: `1. **Control the centre** (e4, d4, e5, d5) with pawns.
2. **Develop the minor pieces** (knights, bishops) quickly, knights before bishops.
3. **Castle early** to keep the king safe and connect the rooks.
4. Don't move **the same piece twice** without a reason.
5. Don't bring the **queen out too early** — it will be chased and you lose time.
6. Don't push too many pawns (especially the f-pawn and the pawns in front of your king).
7. **Connect the rooks** and put them on open/half-open files.
8. Don't grab pawns if it costs you development.
9. Every move should do at least one thing: develop, control the centre or make a threat.
10. Always ask: **what is my opponent threatening?**`,
    ideas: ['Count how many pieces each side has developed.', 'Time (tempo) is the most important resource in the opening.'],
    lines: [
      {
        name: 'Model opening (following the principles)',
        pgn: `1.e4 {Takes the centre and opens lines for the queen and bishop.} e5 2.Nf3 {Develops + attacks e5.} Nc6 {Develops + defends.} 3.Bc4 {Develops, aiming at f7.} Bc5
4.O-O {Castles early.} Nf6 5.d3 {Supports e4 and opens the c1 bishop.} d6 6.c3 O-O 7.Re1 {Every piece has a role; the rook supports the centre.}`,
      },
      {
        name: 'Counter-example: early queen',
        pgn: `1.e4 e5 2.Qh5?! {Brings the queen out too early.} Nc6 3.Bc4 g6 4.Qf3 Nf6 {Develops while blocking the queen's line.} 5.Qb3 Qe7 6.Nc3 Nd4 {Black develops with an attack on the queen and c2 — White's queen keeps losing time.}`,
      },
    ],
  },
  'thinking-process': {
    title: 'A thinking process for every move',
    intro: `A simple routine that cuts down on silly mistakes:

1. **What did my opponent just play, and why?** Is there a threat to win material or mate?
2. **Check for undefended pieces** on both sides.
3. **Checks – captures – threats (CCT):** list every check, capture and threat for you and for your opponent.
4. If there's no tactic → **plan:** improve your worst piece, target weaknesses.
5. Pick 2–3 candidate moves and briefly calculate each.
6. **Blunder check:** before moving, ask "after this move, what does my opponent have?"

In fast games, at least do steps 1 and 6.`,
    ideas: ['Sit on your hands: finish thinking before you touch a piece.', 'When you see a good move, look for a better one.'],
  },
};
