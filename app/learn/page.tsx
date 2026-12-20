'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useTranslation } from '../contexts/LanguageContext';
import { CATEGORIES, LESSONS, localize, type Category } from './lessons';
import styles from './learn.module.css';

const CATEGORY_KEY = 'learn-category';

export default function LearnPage() {
  const { t, language } = useTranslation();
  const router = useRouter();
  const [category, setCategory] = useState<Category>('basics');
  const [query, setQuery] = useState('');

  // remember the tab when coming back from a lesson
  useEffect(() => {
    const saved = sessionStorage.getItem(CATEGORY_KEY) as Category | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage only exists after hydration
    if (saved && CATEGORIES.includes(saved)) setCategory(saved);
  }, []);

  const selectCategory = (next: Category) => {
    setCategory(next);
    sessionStorage.setItem(CATEGORY_KEY, next);
  };

  const q = query.trim().toLowerCase();
  const lessons = useMemo(() => LESSONS.map((l) => localize(l, language)), [language]);
  const shown = useMemo(
    () =>
      q
        ? lessons.filter((l) => `${l.title} ${l.tag ?? ''}`.toLowerCase().includes(q))
        : lessons.filter((l) => l.category === category),
    [lessons, q, category],
  );

  return (
    <div className="app">
      <Navbar showPlayButton onNewGame={() => router.push('/')} />

      <main className={styles.page}>
        <header className={styles.hero}>
          <h1>{t('learn.title')}</h1>
          <p>{t('learn.subtitle')}</p>
        </header>

        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={!q && c === category}
                className={`${styles.tab} ${!q && c === category ? styles.tabActive : ''}`}
                onClick={() => {
                  setQuery('');
                  selectCategory(c);
                }}
              >
                {t(`learn.categories.${c}`)}
                <span className={styles.count}>{LESSONS.filter((l) => l.category === c).length}</span>
              </button>
            ))}
          </div>
          <label className={styles.search}>
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('learn.search')}
              aria-label={t('learn.search')}
            />
          </label>
        </div>

        {shown.length === 0 ? (
          <p className={styles.empty}>{t('learn.noResults')}</p>
        ) : (
          <div className={styles.grid}>
            {shown.map((lesson) => (
              <Link key={lesson.id} href={`/learn/${lesson.id}`} className={styles.card}>
                <div className={styles.cardMeta}>
                  {q && <span className={styles.badge}>{t(`learn.categories.${lesson.category}`)}</span>}
                  <span className={`${styles.badge} ${styles[`level${lesson.level}`]}`}>{t(`learn.levels.${lesson.level}`)}</span>
                  {lesson.category === 'openings' && <span className={styles.badge}>{t(`learn.playAs.${lesson.side ?? 'w'}`)}</span>}
                </div>
                <h3>{lesson.title}</h3>
                {lesson.tag && <p className={styles.tag}>{lesson.tag}</p>}
                {lesson.lines.length > 0 && (
                  <p className={styles.cardFoot}>
                    {lesson.lines.length} {t('learn.lines').toLowerCase()}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
