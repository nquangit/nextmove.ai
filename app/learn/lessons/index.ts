import type { Category, Lesson, LessonText } from './types';
import { lessons as basics } from './basics';
import { lessons as tactics } from './tactics';
import { lessons as openings } from './openings';
import { lessons as traps } from './traps';
import { lessons as middlegame } from './middlegame';
import { lessons as endgame } from './endgame';
import { en as basicsEn } from './en/basics';
import { en as tacticsEn } from './en/tactics';
import { en as openingsEn } from './en/openings';
import { en as trapsEn } from './en/traps';
import { en as middlegameEn } from './en/middlegame';
import { en as endgameEn } from './en/endgame';

export type { Category, Lesson } from './types';

export const CATEGORIES: Category[] = ['basics', 'tactics', 'openings', 'traps', 'middlegame', 'endgame'];

export const LESSONS: Lesson[] = [...basics, ...tactics, ...openings, ...traps, ...middlegame, ...endgame];

export const getLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);

const EN: Record<string, LessonText> = { ...basicsEn, ...tacticsEn, ...openingsEn, ...trapsEn, ...middlegameEn, ...endgameEn };

/** Lesson text in the UI language; falls back to Vietnamese where a translation is missing. */
export function localize(lesson: Lesson, language: 'vi' | 'en'): Lesson {
  const text = language === 'en' ? EN[lesson.id] : undefined;
  if (!text) return lesson;
  return { ...lesson, ...text, lines: lesson.lines.map((line, i) => text.lines?.[i] ?? line) };
}
