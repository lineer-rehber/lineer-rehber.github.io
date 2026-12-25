import { getUI } from '../i18n/ui';
import type { Language, WorkedExample } from '../types/curriculum';
import { RichMath } from './RichMath';

interface WorkedExampleCardProps {
  example: WorkedExample;
  index: number;
  lang: Language;
}

export function WorkedExampleCard({ example, index, lang }: WorkedExampleCardProps) {
  const ui = getUI(lang);

  return (
    <article className="example-card">
      <div className="example-header">
        <h3 className="example-title">
          <span className="example-number">{ui.exampleLabel(index + 1)}</span>
          <RichMath text={example.title} />
        </h3>
      </div>

      <div className="example-problem">
        <RichMath text={example.problem} />
      </div>

      <div>
        <strong>{ui.solutionStepsHeading}</strong>
        <ol className="step-list">
          {example.steps.map((step, i) => (
            <li key={i}>
              <RichMath text={step} />
            </li>
          ))}
        </ol>
      </div>

      <div className="final-answer-row">
        <span className="final-answer-label">{ui.resultLabel}</span>
        <RichMath text={example.finalAnswer} />
      </div>
    </article>
  );
}
