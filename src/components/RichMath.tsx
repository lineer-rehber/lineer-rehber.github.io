import katex from 'katex';
import { Fragment, useMemo } from 'react';

interface MathProps {
  latex: string;
  display?: boolean;
}

export function MathFormula({ latex, display = false }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return null;
    }
  }, [latex, display]);

  if (html === null) {
    return <code>{latex}</code>;
  }

  if (display) {
    return <span className="math-display-block" dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

interface RichMathProps {
  text: string;
  className?: string;
}

type Token =
  | { kind: 'text'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'inline-math'; value: string }
  | { kind: 'display-math'; value: string };

function tokenizeRichText(input: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ kind: 'display-math', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      tokens.push({ kind: 'inline-math', value: raw.slice(1, -1).trim() });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ kind: 'bold', value: raw.slice(2, -2) });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: 'text', value: input.slice(lastIndex) });
  }
  return tokens;
}

export function RichMath({ text, className }: RichMathProps) {
  const tokens = useMemo(() => tokenizeRichText(text), [text]);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.kind === 'display-math') {
          return <MathFormula key={idx} latex={token.value} display />;
        }
        if (token.kind === 'inline-math') {
          return <MathFormula key={idx} latex={token.value} />;
        }
        if (token.kind === 'bold') {
          return (
            <strong key={idx}>
              <RichMath text={token.value} />
            </strong>
          );
        }
        return <Fragment key={idx}>{token.value}</Fragment>;
      })}
    </span>
  );
}
