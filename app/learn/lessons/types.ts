export type Category = 'basics' | 'openings' | 'traps' | 'tactics' | 'middlegame' | 'endgame';

/** 1 = nhập môn, 2 = trung cấp, 3 = nâng cao */
export type Level = 1 | 2 | 3;

/**
 * A line is written like PGN: `1.e4 {why} e5 2.Nf3 Nc6`. Move numbers are optional, a `{comment}`
 * explains the move before it, a comment before the first move describes the whole line.
 * Variations are written in full from the lesson position; plies they share with the main line
 * (lines[0]) reuse its comments.
 */
export interface Line {
  name: string;
  pgn: string;
}

export interface Lesson {
  id: string;
  category: Category;
  title: string;
  /** ECO / short tag shown under the title */
  tag?: string;
  level: Level;
  /** side the learner plays in practice mode; also the board orientation (default 'w') */
  side?: 'w' | 'b';
  /** start position (default: initial position) */
  fen?: string;
  /** markdown */
  intro: string;
  ideas?: string[];
  /** arrows shown on the start position, e.g. 'e2e4' */
  arrows?: string[];
  lines: Line[];
}

/**
 * English text of a lesson, keyed by lesson id in `lessons/en/<category>.ts`. `lines` keep the
 * same order and the same moves as the Vietnamese lesson; only names and {comments} change.
 */
export interface LessonText {
  title: string;
  tag?: string;
  intro: string;
  ideas?: string[];
  lines?: Line[];
}
