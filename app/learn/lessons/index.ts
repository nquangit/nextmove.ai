import type { Category, Lesson } from './types';
import { lessons as basics } from './basics';
import { lessons as tactics } from './tactics';
import { lessons as openings } from './openings';
import { lessons as traps } from './traps';
import { lessons as middlegame } from './middlegame';
import { lessons as endgame } from './endgame';

export type { Category, Lesson } from './types';

export const CATEGORIES: Category[] = ['basics', 'tactics', 'openings', 'traps', 'middlegame', 'endgame'];

export const LESSONS: Lesson[] = [...basics, ...tactics, ...openings, ...traps, ...middlegame, ...endgame];

export const getLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
