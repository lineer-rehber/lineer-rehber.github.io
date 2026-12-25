import { getUI } from '../i18n/ui';
import type { Language, LessonBlock, StudyBlockKind } from '../types/curriculum';
import { MathDiagram } from './MathDiagram';
import { MathFormula, RichMath } from './RichMath';

function isFormalKind(kind: StudyBlockKind): boolean {
  return kind === 'definition' || kind === 'theorem' || kind === 'rule';
}

interface LessonRendererProps {
  blocks: LessonBlock[];
  lang: Language;
}

export function LessonRenderer({ blocks, lang }: LessonRendererProps) {
  const ui = getUI(lang);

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
          const formal = isFormalKind(block.kind);
          const kindClass =
            block.kind === 'warning'
              ? 'study-block-kind study-block-kind-warning'
              : block.kind === 'note'
                ? 'study-block-kind study-block-kind-note'
                : 'study-block-kind';

          return (
            <aside
              key={index}
              className={`study-block ${formal ? 'study-block-formal' : 'study-block-quiet'}`}
            >
              <div className="study-block-header">
                <span className={kindClass}>{ui.studyBlockKind[block.kind]}</span>
                <span className="study-block-title">
                  <RichMath text={block.title} />
                </span>
              </div>
              {block.body.map((line, i) => (
                <p key={i}>
                  <RichMath text={line} />
                </p>
              ))}
              {block.latex && (
                <div className="study-block-formula">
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

        if (block.type === 'diagram') {
          return (
            <MathDiagram
              key={index}
              diagramId={block.diagramId}
              lang={lang}
              caption={block.caption}
            />
          );
        }

        return null;
      })}
    </div>
  );
}
