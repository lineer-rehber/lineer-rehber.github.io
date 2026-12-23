import { AlertCircle, BookOpen, CheckSquare, Lightbulb, Sparkles } from 'lucide-react';
import type { CalloutKind, LessonBlock } from '../types/curriculum';
import { MathFormula, RichMath } from './RichMath';

function CalloutIcon({ kind }: { kind: CalloutKind }) {
  switch (kind) {
    case 'definition':
      return <BookOpen size={17} aria-hidden="true" />;
    case 'theorem':
      return <Sparkles size={17} aria-hidden="true" />;
    case 'property':
      return <CheckSquare size={17} aria-hidden="true" />;
    case 'correction':
      return <AlertCircle size={17} aria-hidden="true" />;
    case 'tip':
      return <Lightbulb size={17} aria-hidden="true" />;
  }
}

export function LessonRenderer({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="lesson-flow">
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          return (
            <h3 key={index} className="lesson-subheading">
              <RichMath text={block.text} />
            </h3>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p key={index} className="lesson-paragraph">
              <RichMath text={block.text} />
            </p>
          );
        }

        if (block.type === 'formula') {
          return (
            <figure key={index} className="lesson-formula-box" style={{ margin: 0 }}>
              <MathFormula latex={block.latex} display />
              {block.caption && (
                <figcaption className="lesson-formula-caption">
                  <RichMath text={block.caption} />
                </figcaption>
              )}
            </figure>
          );
        }

        if (block.type === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul';
          return (
            <Tag key={index} className="lesson-list">
              {block.items.map((item, i) => (
                <li key={i}>
                  <RichMath text={item} />
                </li>
              ))}
            </Tag>
          );
        }

        if (block.type === 'callout') {
          return (
            <aside key={index} className={`callout callout-${block.kind}`}>
              <div className="callout-title">
                <CalloutIcon kind={block.kind} />
                <RichMath text={block.title} />
              </div>
              {block.body.map((line, i) => (
                <p key={i}>
                  <RichMath text={line} />
                </p>
              ))}
              {block.latex && (
                <div className="callout-formula">
                  <MathFormula latex={block.latex} display />
                </div>
              )}
            </aside>
          );
        }

        if (block.type === 'table') {
          return (
            <div key={index} className="lesson-table-wrap">
              <table className="lesson-table">
                <thead>
                  <tr>
                    {block.headers.map((h, i) => (
                      <th key={i}>
                        <RichMath text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => (
                        <td key={c}>
                          <RichMath text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {block.caption && (
                <div className="lesson-table-caption">
                  <RichMath text={block.caption} />
                </div>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
