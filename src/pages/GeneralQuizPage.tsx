import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { RichMath } from '../components/RichMath';
import { getChapters, getGeneralQuizQuestions } from '../data/content';
import { getUI } from '../i18n/ui';
import type { Language, ProgressState } from '../types/curriculum';

interface GeneralQuizPageProps {
  progress: ProgressState;
  lang: Language;
  onRecordAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  onResetAnswers: (questionIds?: string[]) => void;
  onVisit: (path: string) => void;
}

type QuizMode = 'all' | 'wrong' | string;
const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function GeneralQuizPage({
  progress,
  lang,
  onRecordAnswer,
  onResetAnswers,
  onVisit,
}: GeneralQuizPageProps) {
  const ui = getUI(lang);
  const chapters = getChapters(lang);
  const quizQuestions = getGeneralQuizQuestions(lang);
  const [mode, setMode] = useState<QuizMode>('all');
  const [retrySnapshot, setRetrySnapshot] = useState<string[]>([]);

  useEffect(() => {
    onVisit('/genel-tekrar');
  }, [onVisit]);

  const activeQuestions = useMemo(() => {
    if (mode === 'all') return quizQuestions;
    if (mode === 'wrong') {
      const idSet = new Set(retrySnapshot);
      return quizQuestions.filter((q) => idSet.has(q.id));
    }
    return quizQuestions.filter((q) => q.chapterId === mode);
  }, [mode, retrySnapshot, quizQuestions]);

  const wrongCount = progress.quizWrongIds.length;

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const byChapter: Record<string, { title: string; total: number; answered: number; correct: number }> = {};

    for (const ch of chapters) {
      byChapter[ch.id] = {
        title: `${ch.number}. ${ch.shortTitle}`,
        total: 0,
        answered: 0,
        correct: 0,
      };
    }

    for (const q of quizQuestions) {
      const bucket = byChapter[q.chapterId];
      if (!bucket) continue;
      bucket.total += 1;
      const sel = progress.quizAnswers[q.id];
      if (sel !== undefined) {
        answered += 1;
        bucket.answered += 1;
        if (sel === q.correctIndex) {
          correct += 1;
          bucket.correct += 1;
        }
      }
    }

    return {
      total: quizQuestions.length,
      answered,
      correct,
      wrong: answered - correct,
      byChapter,
    };
  }, [progress.quizAnswers, chapters, quizQuestions]);

  const startRetryWrong = () => {
    const ids = [...progress.quizWrongIds];
    setRetrySnapshot(ids);
    onResetAnswers(ids);
    setMode('wrong');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetCurrentView = () => {
    if (mode === 'all') {
      onResetAnswers();
    } else {
      onResetAnswers(activeQuestions.map((q) => q.id));
    }
  };

  const activeAnswered = activeQuestions.filter(
    (q) => progress.quizAnswers[q.id] !== undefined,
  ).length;
  const activeCorrect = activeQuestions.filter(
    (q) => progress.quizAnswers[q.id] === q.correctIndex,
  ).length;

  return (
    <div className="content-container">
      <div className="breadcrumb">
        <Link to="/">{ui.homeBreadcrumb}</Link>
        <span aria-hidden="true">/</span>
        <span>{ui.generalQuizTitle}</span>
      </div>

      <header className="topic-header">
        <h1 className="topic-title">{ui.quizPageTitle}</h1>
        <p className="topic-summary">{ui.quizPageSubtitle}</p>
      </header>

      <section className="quiz-summary-panel" aria-label={ui.quizSummaryAria}>
        <div className="quiz-score-header">
          <div>
            <strong style={{ fontSize: '1.08rem' }}>
              {ui.quizOverallScore(stats.correct, stats.answered, stats.total)}
            </strong>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              disabled={wrongCount === 0}
              onClick={startRetryWrong}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>{ui.retryWrongBtn(wrongCount)}</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              disabled={activeAnswered === 0}
              onClick={resetCurrentView}
            >
              {ui.resetViewBtn}
            </button>
          </div>
        </div>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>{ui.colChapter}</th>
                <th>{ui.colAnswered}</th>
                <th>{ui.colCorrect}</th>
                <th>{ui.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {chapters.map((ch) => {
                const row = stats.byChapter[ch.id];
                const pct =
                  row.answered > 0 ? Math.round((row.correct / row.answered) * 100) : null;
                return (
                  <tr key={ch.id}>
                    <td>{row.title}</td>
                    <td>
                      {row.answered} / {row.total}
                    </td>
                    <td>{row.correct}</td>
                    <td>{pct === null ? '—' : lang === 'tr' ? `%${pct}` : `${pct}%`}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="quiz-controls" aria-label={ui.quizControlsAria}>
        <strong style={{ fontSize: '0.94rem' }}>{ui.quizScopeLabel}</strong>
        <div className="quiz-mode-row">
          <button
            type="button"
            className={`filter-pill${mode === 'all' ? ' is-active' : ''}`}
            onClick={() => setMode('all')}
            aria-pressed={mode === 'all'}
          >
            {ui.allChaptersBtn(quizQuestions.length)}
          </button>
          {chapters.map((ch) => {
            const count = stats.byChapter[ch.id].total;
            return (
              <button
                key={ch.id}
                type="button"
                className={`filter-pill${mode === ch.id ? ' is-active' : ''}`}
                onClick={() => setMode(ch.id)}
                aria-pressed={mode === ch.id}
              >
                {ui.chapterBtn(ch.number, count)}
              </button>
            );
          })}
          {mode === 'wrong' && (
            <span className="filter-pill is-active" aria-current="true">
              {ui.retryWrongActiveBtn(activeQuestions.length)}
            </span>
          )}
        </div>
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          {ui.activeViewStats(activeCorrect, activeAnswered, activeQuestions.length)}
        </div>
      </section>

      <div className="card-stack">
        {activeQuestions.map((question, idx) => {
          const selected = progress.quizAnswers[question.id];
          const isAnswered = selected !== undefined;
          const isCorrect = selected === question.correctIndex;

          return (
            <article key={question.id} className="quiz-card">
              <div className="practice-header" style={{ marginBottom: '0.5rem' }}>
                <div className="practice-label-group">
                  <strong style={{ color: 'var(--text)' }}>{ui.questionLabel(idx + 1)}</strong>
                  <span>·</span>
                  <Link to={`/konu/${question.topicId}`} style={{ color: 'var(--primary)' }}>
                    {question.topicLabel}
                  </Link>
                </div>
                {isAnswered && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: isCorrect ? 'var(--success)' : 'var(--accent)',
                    }}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{ui.statusCorrect}</span>
                      </>
                    ) : (
                      <>
                        <XCircle size={15} aria-hidden="true" />
                        <span>{ui.statusWrong}</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <div>
                <RichMath text={question.prompt} />
              </div>

              <div className="quiz-options">
                {question.options.map((option, optionIdx) => {
                  let className = 'quiz-option';
                  if (isAnswered) {
                    if (optionIdx === question.correctIndex) {
                      className += ' is-correct';
                    } else if (optionIdx === selected) {
                      className += ' is-wrong';
                    }
                  }

                  return (
                    <button
                      key={optionIdx}
                      type="button"
                      className={className}
                      disabled={isAnswered}
                      onClick={() =>
                        onRecordAnswer(
                          question.id,
                          optionIdx,
                          optionIdx === question.correctIndex,
                        )
                      }
                    >
                      <span className="quiz-option-letter">{LETTERS[optionIdx]}</span>
                      <span>
                        <RichMath text={option} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="quiz-explanation">
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
                    {ui.explanationHeading(LETTERS[question.correctIndex])}
                  </strong>
                  <RichMath text={question.explanation} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
