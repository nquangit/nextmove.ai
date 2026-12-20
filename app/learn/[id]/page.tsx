'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '../../components/Navbar';
import { useTranslation } from '../../contexts/LanguageContext';
import { getLesson } from '../lessons';
import { LessonViewer } from '../LessonViewer';
import styles from '../learn.module.css';

export default function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { t } = useTranslation();
  const lesson = getLesson(id);

  return (
    <div className="app">
      <Navbar showPlayButton onNewGame={() => router.push('/')} />
      <main className={styles.page}>
        {lesson ? (
          <LessonViewer key={lesson.id} lesson={lesson} />
        ) : (
          <p className={styles.empty}>
            {t('learn.notFound')} <Link href="/learn">{t('learn.backToList')}</Link>
          </p>
        )}
      </main>
    </div>
  );
}
