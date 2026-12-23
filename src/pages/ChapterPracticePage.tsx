import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TryItCard } from '../components/TryItCard';
import { getChapterMeta, getPracticeQuestionsForChapter } from '../data/content';
import { getUI } from '../i18n/ui';
import type { Difficulty, Language, ProgressState } from '../types/curriculum';

interface ChapterPracticePageProps {
  progress: ProgressState;
  lang: Language;
  onTogglePracticeSolved: (questionId: string) => void;
  onVisit: (path: string) => void;
}

const FILTERS: Array<'Tümü' | Difficulty> = ['Tümü', 'Temel', 'Orta', 'İleri'];

export function ChapterPracticePage({
  progress,
  lang,
  onTogglePracticeSolved,
  onVisit,
}: ChapterPracticePageProps) {
  const ui = getUI(lang);
  const { chapterId = '' } = useParams();
  const chapter = getChapterMeta(chapterId, lang);
  const questions = getPracticeQuestionsForChapter(chapterId, lang);
  const [filter, setFilter] = useState<'Tümü' | Difficulty>('Tümü');

  useEffect(() => {
    setFilter('Tümü');
    if (chapter) {
      onVisit(`/pratik/${chapter.id}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId, onVisit]);

  if (!chapter) {
    return (
      <div className="content-container">
        <h1>{ui.chapterNotFoundTitle}</h1>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          {ui.backHomeBtn}
        </Link>
      </div>
    );
  }

  const visible =
    filter === 'Tümü' ? questions : questions.filter((q) => q.difficulty === filter);
  const solvedCount = questions.filter((q) => progress.solvedPractice.includes(q.id)).length;
  const lastTopic = chapter.topics[chapter.topics.length - 1];
  const nextChapter = getChapterMeta(`ch${chapter.number + 1}`, lang);

  return (
    <div className="content-container">
      <div className="breadcrumb">
        <Link to="/">{ui.homeBreadcrumb}</Link>
        <span aria-hidden="true">/</span>
        <span>{ui.practiceBreadcrumbChapter(chapter.number)}</span>
        <span aria-hidden="true">/</span>
        <span>{ui.practiceBreadcrumbTitle}</span>
      </div>

      <header className="topic-header">
        <h1 className="topic-title">{ui.practicePageTitle(chapter.number)}</h1>
        <p className="topic-summary">{ui.practicePageSubtitle(chapter.title)}</p>
        <div className="topic-meta-row">
          {ui.practiceSolvedMeta(solvedCount, questions.length)}
        </div>
      </header>

      <div className="filter-bar" role="group" aria-label={ui.difficultyFilterAria}>
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-pill${filter === item ? ' is-active' : ''}`}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
          >
            {item === 'Tümü' ? ui.filterAll : ui.difficulty[item]}
          </button>
        ))}
      </div>

      <div className="card-stack">
        {visible.map((q) => {
          const originalIdx = questions.findIndex((item) => item.id === q.id);
          return (
            <TryItCard
              key={q.id}
              label={ui.questionLabel(originalIdx + 1)}
              difficulty={q.difficulty}
              topicRef={q.topicRef}
              prompt={q.prompt}
              hint={q.hint}
              answer={q.answer}
              steps={q.steps}
              solved={progress.solvedPractice.includes(q.id)}
              onToggleSolved={() => onTogglePracticeSolved(q.id)}
              lang={lang}
            />
          );
        })}
      </div>

      <nav className="prev-next-nav" aria-label={ui.chapterNavAria} style={{ marginTop: '2.25rem' }}>
        {lastTopic ? (
          <Link to={`/konu/${lastTopic.id}`} className="prev-next-link">
            <span className="prev-next-label">
              <ArrowLeft
                size={13}
                aria-hidden="true"
                style={{ verticalAlign: '-2px', marginRight: '0.25rem' }}
              />
              {ui.backToLastTopic}
            </span>
            <span className="prev-next-title">
              {lastTopic.number} {lastTopic.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
        {nextChapter ? (
          <Link to={`/konu/${nextChapter.topics[0].id}`} className="prev-next-link is-next">
            <span className="prev-next-label">
              {ui.nextChapterLabel}
              <ArrowRight
                size={13}
                aria-hidden="true"
                style={{ verticalAlign: '-2px', marginLeft: '0.25rem' }}
              />
            </span>
            <span className="prev-next-title">
              {nextChapter.topics[0].number} {nextChapter.topics[0].title}
            </span>
          </Link>
        ) : (
          <Link to="/genel-tekrar" className="prev-next-link is-next">
            <span className="prev-next-label">
              {ui.finalStepLabel}
              <ArrowRight
                size={13}
                aria-hidden="true"
                style={{ verticalAlign: '-2px', marginLeft: '0.25rem' }}
              />
            </span>
            <span className="prev-next-title">{ui.generalQuizTitle}</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
