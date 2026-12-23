import { ArrowRight, CheckCircle2, ClipboardCheck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ALL_TOPIC_CONTENTS,
  ALL_TOPIC_CONTENTS_EN,
  getAllPracticeQuestions,
  getAllTopics,
  getChapters,
  getGeneralQuizQuestions,
} from '../data/content';
import { getUI } from '../i18n/ui';
import type { Language, ProgressState } from '../types/curriculum';

interface HomePageProps {
  progress: ProgressState;
  lang: Language;
  onResetAllProgress: () => void;
}

export function HomePage({ progress, lang, onResetAllProgress }: HomePageProps) {
  const ui = getUI(lang);
  const chapters = getChapters(lang);
  const allTopics = getAllTopics(lang);
  const topicContents = lang === 'en' ? ALL_TOPIC_CONTENTS_EN : ALL_TOPIC_CONTENTS;
  const practiceQuestions = getAllPracticeQuestions(lang);
  const quizQuestions = getGeneralQuizQuestions(lang);

  const validTryItIds = new Set(topicContents.flatMap((t) => t.tryIt.map((q) => q.id)));
  const validPracticeIds = new Set(practiceQuestions.map((q) => q.id));
  const validQuizIds = new Set(quizQuestions.map((q) => q.id));

  const completedSet = new Set(progress.completedTopics);
  const completedCount = allTopics.filter((t) => completedSet.has(t.id)).length;
  const solvedTryItCount = progress.solvedTryIt.filter((id) => validTryItIds.has(id)).length;
  const solvedPracticeCount = progress.solvedPractice.filter((id) => validPracticeIds.has(id)).length;
  const quizAnsweredCount = Object.keys(progress.quizAnswers).filter((id) => validQuizIds.has(id)).length;
  const hasAnyProgress =
    completedCount > 0 ||
    solvedTryItCount > 0 ||
    solvedPracticeCount > 0 ||
    quizAnsweredCount > 0;
  const hasResume = Boolean(progress.lastVisitedPath && progress.lastVisitedPath !== '/');
  const resumePath = hasResume ? progress.lastVisitedPath! : '/konu/ch1-t1';

  const handleReset = () => {
    if (window.confirm(ui.resetProgressConfirm)) {
      onResetAllProgress();
    }
  };

  return (
    <div className="content-container">
      <section className="home-hero">
        <h1 className="home-title">{ui.homeTitle}</h1>
        <p className="home-subtitle">{ui.homeSubtitle}</p>
        <div className="home-actions">
          <Link to={resumePath} className="btn btn-primary">
            <span>{hasResume ? ui.continueBtn : ui.startBtn}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/genel-tekrar" className="btn btn-secondary">
            <ClipboardCheck size={17} aria-hidden="true" />
            <span>{ui.generalQuizTitle}</span>
          </Link>
          {hasAnyProgress && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>{ui.resetProgressBtn}</span>
            </button>
          )}
        </div>
      </section>

      <section className="home-stats" aria-label={ui.overallProgress}>
        <div className="stat-card">
          <div className="stat-value">
            {completedCount} / {allTopics.length}
          </div>
          <div className="stat-label">{ui.statCompletedTopics}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {solvedTryItCount} / {validTryItIds.size}
          </div>
          <div className="stat-label">{ui.statSolvedExercises}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {solvedPracticeCount} / {practiceQuestions.length}
          </div>
          <div className="stat-label">{ui.statPracticeQuestions}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {quizAnsweredCount} / {quizQuestions.length}
          </div>
          <div className="stat-label">{ui.statQuizQuestions}</div>
        </div>
      </section>

      <section>
        <h2 className="section-heading">{ui.syllabusHeading}</h2>
        <div className="chapter-grid">
          {chapters.map((chapter) => {
            const doneInCh = chapter.topics.filter((t) => completedSet.has(t.id)).length;
            return (
              <article key={chapter.id} className="chapter-card">
                <div className="chapter-card-top">
                  <h3 className="chapter-card-title">
                    {chapter.number}. {chapter.title}
                  </h3>
                  <span className="chapter-card-progress">
                    {ui.chapterTopicsCount(doneInCh, chapter.topics.length)}
                  </span>
                </div>
                <p className="chapter-card-desc">{chapter.description}</p>
                <div className="chapter-card-links">
                  {chapter.topics.map((topic) => {
                    const isDone = completedSet.has(topic.id);
                    return (
                      <Link
                        key={topic.id}
                        to={`/konu/${topic.id}`}
                        className={`chapter-topic-chip${isDone ? ' is-done' : ''}`}
                      >
                        {isDone && <CheckCircle2 size={13} aria-hidden="true" />}
                        <span>
                          {topic.number} {topic.title}
                        </span>
                      </Link>
                    );
                  })}
                  <Link
                    to={`/pratik/${chapter.id}`}
                    className="chapter-topic-chip"
                    style={{ fontWeight: 600, color: 'var(--primary)' }}
                  >
                    {ui.chapterPracticeChip(chapter.number)}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
