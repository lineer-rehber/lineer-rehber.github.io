import { CheckCircle2, Circle } from 'lucide-react';
import { getUI } from '../i18n/ui';
import type { Difficulty, Language } from '../types/curriculum';
import { RichMath } from './RichMath';

interface TryItCardProps {
  label: string;
  difficulty: Difficulty;
  prompt: string;
  hint?: string;
  answer: string;
  steps: string[];
  solved: boolean;
  onToggleSolved: () => void;
  topicRef?: string;
  lang: Language;
}

function difficultyClass(diff: Difficulty) {
  if (diff === 'İleri') return 'difficulty-tag diff-ileri';
  if (diff === 'Orta') return 'difficulty-tag diff-orta';
  return 'difficulty-tag';
}

export function TryItCard({
  label,
  difficulty,
  prompt,
  hint,
  answer,
  steps,
  solved,
  onToggleSolved,
  topicRef,
  lang,
}: TryItCardProps) {
  const ui = getUI(lang);

  return (
    <article className={`practice-card${solved ? ' is-solved' : ''}`}>
      <div className="practice-header">
        <div className="practice-label-group">
          <strong style={{ color: 'var(--text)' }}>{label}</strong>
          <span className={difficultyClass(difficulty)}>{ui.difficulty[difficulty]}</span>
          {topicRef && <span>· {topicRef}</span>}
        </div>
        <button
          type="button"
          className={`btn btn-sm ${solved ? 'btn-success' : 'btn-secondary'}`}
          onClick={onToggleSolved}
          aria-pressed={solved}
        >
          {solved ? (
            <>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{ui.solvedLabel}</span>
            </>
          ) : (
            <>
              <Circle size={15} aria-hidden="true" />
              <span>{ui.markSolvedLabel}</span>
            </>
          )}
        </button>
      </div>

      <div className="practice-prompt">
        <RichMath text={prompt} />
      </div>

      {hint && (
        <details className="solution-details">
          <summary>{ui.showHintSummary}</summary>
          <div className="solution-details-body">
            <p>
              <RichMath text={hint} />
            </p>
          </div>
        </details>
      )}

      <details className="solution-details">
        <summary>{ui.showSolutionSummary}</summary>
        <div className="solution-details-body">
          <ol className="step-list">
            {steps.map((step, i) => (
              <li key={i}>
                <RichMath text={step} />
              </li>
            ))}
          </ol>
          <div className="final-answer-row">
            <span className="final-answer-label">{ui.answerLabel}</span>
            <RichMath text={answer} />
          </div>
        </div>
      </details>
    </article>
  );
}
