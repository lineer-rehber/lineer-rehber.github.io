import type { DiagramId, Language } from '../types/curriculum';
import { RichMath } from './RichMath';

interface MathDiagramProps {
  diagramId: DiagramId;
  lang: Language;
  caption?: string;
}

export const VALID_DIAGRAM_IDS: readonly DiagramId[] = [
  'matrix-mul-row-col',
  'vector-addition-norm',
  'system-2d-three-cases',
  'echelon-pivots-free',
  'det-area-orientation',
  'subspace-origin-plane',
  'span-vs-independence',
  'basis-coordinate-grid',
  'inner-product-angle',
  'gram-schmidt-step',
  'linear-map-grid-transform',
  'kernel-image-rank-nullity',
  'change-of-basis-commutative',
  'eigenvector-invariant-line',
] as const;

export function MathDiagram({ diagramId, lang, caption }: MathDiagramProps) {
  const isEn = lang === 'en';

  return (
    <figure className="lesson-diagram-card">
      <div className="lesson-diagram-scroll">
        {diagramId === 'matrix-mul-row-col' && (
          <svg
            viewBox="0 0 660 215"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Matrix multiplication A (m by p) times B (p by n) equals C (m by n)'
                : 'A (m × p) ile B (p × n) matris çarpımında satır-sütun eşleşmesi'
            }
          >
            {/* Matrix A */}
            <rect x="30" y="34" width="150" height="122" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
            <rect x="36" y="76" width="138" height="32" rx="4" fill="var(--primary)" fillOpacity="0.2" stroke="var(--primary)" strokeWidth="1.8" />
            <text x="105" y="22" fill="var(--text)" fontSize="14" fontWeight="700" textAnchor="middle">A (m × p)</text>
            <text x="105" y="97" fill="var(--primary)" fontSize="12" fontWeight="600" textAnchor="middle">
              {isEn ? 'row i (length p)' : 'i. satır (uzunluk p)'}
            </text>
            <text x="105" y="176" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
              {isEn ? 'm rows, p columns' : 'm satır, p sütun'}
            </text>

            {/* Multiply symbol */}
            <text x="202" y="102" fill="var(--text)" fontSize="20" fontWeight="600" textAnchor="middle">×</text>

            {/* Matrix B */}
            <rect x="224" y="22" width="126" height="146" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
            <rect x="272" y="28" width="38" height="134" rx="4" fill="var(--accent)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="1.8" />
            <text x="287" y="14" fill="var(--text)" fontSize="14" fontWeight="700" textAnchor="middle">B (p × n)</text>
            <text x="291" y="98" fill="var(--accent)" fontSize="12" fontWeight="600" textAnchor="middle" transform="rotate(-90 291 98)">
              {isEn ? 'col j (length p)' : 'j. sütun (p)'}
            </text>
            <text x="287" y="185" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
              {isEn ? 'p rows, n cols' : 'p satır, n sütun'}
            </text>

            {/* Equals symbol */}
            <text x="378" y="102" fill="var(--text)" fontSize="20" fontWeight="600" textAnchor="middle">=</text>

            {/* Matrix C */}
            <rect x="406" y="34" width="134" height="122" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
            <rect x="458" y="76" width="38" height="32" rx="4" fill="var(--success)" fillOpacity="0.24" stroke="var(--success)" strokeWidth="2" />
            <line x1="406" y1="92" x2="458" y2="92" stroke="var(--primary)" strokeWidth="1.4" strokeDasharray="4 3" />
            <line x1="477" y1="34" x2="477" y2="76" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="477" y="97" fill="var(--success)" fontSize="12" fontWeight="700" textAnchor="middle">cᵢⱼ</text>
            <text x="473" y="22" fill="var(--text)" fontSize="14" fontWeight="700" textAnchor="middle">C = AB (m × n)</text>
            <text x="473" y="176" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
              {isEn ? 'inner sizes must match (p = p)' : 'iç boyutlar eşit olmalı (p = p)'}
            </text>

            {/* Matching bracket */}
            <path d="M 140 190 L 140 202 L 266 202 L 266 190" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
            <text x="203" y="212" fill="var(--accent)" fontSize="11" fontWeight="600" textAnchor="middle">
              {isEn ? 'p = p' : 'p = p'}
            </text>

            {/* Side summary formula */}
            <rect x="556" y="54" width="96" height="76" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
            <text x="604" y="78" fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle">cᵢⱼ =</text>
            <text x="604" y="99" fill="var(--text)" fontSize="12" textAnchor="middle">∑ aᵢₖ · bₖⱼ</text>
            <text x="604" y="118" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">k = 1 … p</text>
          </svg>
        )}

        {diagramId === 'vector-addition-norm' && (
          <svg
            viewBox="0 0 650 220"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Parallelogram vector addition and Euclidean norm right triangle'
                : 'Paralelkenar kuralıyla vektör toplama ve Öklid normu dik üçgeni'
            }
          >
            <defs>
              <marker id="va-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="va-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
              <marker id="va-arr-s" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--success)" />
              </marker>
            </defs>

            {/* Panel 1: Vector addition */}
            <g transform="translate(20, 12)">
              <rect x="0" y="0" width="290" height="190" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="30" y1="152" x2="265" y2="152" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="56" y1="168" x2="56" y2="20" stroke="var(--border-strong)" strokeWidth="1.2" />
              {/* Dashed parallelogram sides */}
              <line x1="176" y1="120" x2="232" y2="50" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="112" y1="82" x2="232" y2="50" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="5 4" />
              {/* Vectors */}
              <line x1="56" y1="152" x2="174" y2="121" stroke="var(--primary)" strokeWidth="2.6" markerEnd="url(#va-arr-p)" />
              <line x1="56" y1="152" x2="111" y2="84" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#va-arr-a)" />
              <line x1="56" y1="152" x2="229" y2="52" stroke="var(--success)" strokeWidth="2.8" markerEnd="url(#va-arr-s)" />
              <circle cx="56" cy="152" r="3.5" fill="var(--text)" />
              <text x="122" y="146" fill="var(--primary)" fontSize="13" fontWeight="700">u</text>
              <text x="72" y="106" fill="var(--accent)" fontSize="13" fontWeight="700">v</text>
              <text x="164" y="72" fill="var(--success)" fontSize="13" fontWeight="700">u + v</text>
              <text x="145" y="178" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
                {isEn ? 'Parallelogram & tip-to-tail sum' : 'Paralelkenar ve uç uca toplama'}
              </text>
            </g>

            {/* Panel 2: Euclidean norm */}
            <g transform="translate(340, 12)">
              <rect x="0" y="0" width="290" height="190" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="32" y1="146" x2="262" y2="146" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="60" y1="166" x2="60" y2="20" stroke="var(--border-strong)" strokeWidth="1.2" />
              {/* Triangle fill */}
              <polygon points="60,146 210,146 210,56" fill="var(--primary)" fillOpacity="0.1" />
              {/* Legs */}
              <line x1="60" y1="146" x2="210" y2="146" stroke="var(--primary)" strokeWidth="2" />
              <line x1="210" y1="146" x2="210" y2="56" stroke="var(--accent)" strokeWidth="2" />
              {/* Right angle box */}
              <polyline points="196,146 196,132 210,132" fill="none" stroke="var(--text-secondary)" strokeWidth="1.4" />
              {/* Vector hypotenuse */}
              <line x1="60" y1="146" x2="207" y2="58" stroke="var(--success)" strokeWidth="2.8" markerEnd="url(#va-arr-s)" />
              <circle cx="60" cy="146" r="3.5" fill="var(--text)" />
              <text x="135" y="162" fill="var(--primary)" fontSize="12" fontWeight="600" textAnchor="middle">u₁</text>
              <text x="224" y="106" fill="var(--accent)" fontSize="12" fontWeight="600">u₂</text>
              <text x="116" y="88" fill="var(--success)" fontSize="13" fontWeight="700" textAnchor="middle">‖u‖</text>
              <text x="145" y="34" fill="var(--text)" fontSize="12" fontWeight="600" textAnchor="middle">
                {isEn ? '‖u‖ = √(u₁² + u₂²)' : '‖u‖ = √(u₁² + u₂²)'}
              </text>
              <text x="145" y="179" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
                {isEn ? 'Unit vector: û = u / ‖u‖' : 'Birim vektör: û = u / ‖u‖'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'system-2d-three-cases' && (
          <svg
            viewBox="0 0 660 205"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Three geometric cases of a two-variable linear system'
                : 'İki bilinmeyenli lineer denklem sisteminin üç geometrik durumu'
            }
          >
            {/* Case 1: Unique */}
            <g transform="translate(12, 12)">
              <rect x="0" y="0" width="204" height="176" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="118" x2="184" y2="118" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="68" y1="138" x2="68" y2="18" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="30" y1="128" x2="174" y2="30" stroke="var(--primary)" strokeWidth="2.4" />
              <line x1="34" y1="36" x2="172" y2="116" stroke="var(--accent)" strokeWidth="2.4" />
              <circle cx="110" cy="79" r="5.5" fill="var(--success)" stroke="var(--surface)" strokeWidth="1.8" />
              <text x="102" y="156" fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Unique Solution' : 'Tek Çözüm'}
              </text>
              <text x="102" y="170" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Intersecting lines' : 'Kesişen doğrular (tutarlı)'}
              </text>
            </g>

            {/* Case 2: No solution */}
            <g transform="translate(228, 12)">
              <rect x="0" y="0" width="204" height="176" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="118" x2="184" y2="118" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="68" y1="138" x2="68" y2="18" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="28" y1="108" x2="174" y2="26" stroke="var(--primary)" strokeWidth="2.4" />
              <line x1="32" y1="136" x2="178" y2="54" stroke="var(--accent)" strokeWidth="2.4" />
              <text x="102" y="156" fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'No Solution' : 'Çözüm Yok'}
              </text>
              <text x="102" y="170" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Parallel lines (inconsistent)' : 'Paralel doğrular (tutarsız)'}
              </text>
            </g>

            {/* Case 3: Infinitely many */}
            <g transform="translate(444, 12)">
              <rect x="0" y="0" width="204" height="176" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="118" x2="184" y2="118" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="68" y1="138" x2="68" y2="18" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="30" y1="122" x2="176" y2="38" stroke="var(--primary)" strokeWidth="5" strokeOpacity="0.45" />
              <line x1="30" y1="122" x2="176" y2="38" stroke="var(--accent)" strokeWidth="2" strokeDasharray="7 5" />
              <text x="102" y="156" fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Infinitely Many' : 'Sonsuz Çözüm'}
              </text>
              <text x="102" y="170" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Coincident lines (dependent)' : 'Çakışık doğrular (bağımlı)'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'echelon-pivots-free' && (
          <svg
            viewBox="0 0 620 205"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Reduced row echelon form showing pivot columns and free-variable column'
                : 'İndirgenmiş satırca eşolon formda pivot ve serbest değişken sütunları'
            }
          >
            <rect x="78" y="34" width="320" height="128" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
            {/* Free column shade (col 3) */}
            <rect x="218" y="40" width="52" height="116" rx="4" fill="var(--accent)" fillOpacity="0.16" />
            {/* Partition line */}
            <line x1="336" y1="42" x2="336" y2="154" stroke="var(--border-strong)" strokeWidth="1.8" strokeDasharray="5 4" />
            {/* Staircase path */}
            <polyline points="92,80 156,80 156,118 280,118 280,152" fill="none" stroke="var(--primary)" strokeWidth="2" />

            {/* Column labels */}
            <text x="122" y="22" fill="var(--primary)" fontSize="12" fontWeight="700" textAnchor="middle">x₁ (pivot)</text>
            <text x="184" y="22" fill="var(--primary)" fontSize="12" fontWeight="700" textAnchor="middle">x₂ (pivot)</text>
            <text x="244" y="22" fill="var(--accent)" fontSize="12" fontWeight="700" textAnchor="middle">
              {isEn ? 'x₃ (free)' : 'x₃ (serbest)'}
            </text>
            <text x="304" y="22" fill="var(--primary)" fontSize="12" fontWeight="700" textAnchor="middle">x₄ (pivot)</text>
            <text x="366" y="22" fill="var(--text-secondary)" fontSize="12" fontWeight="700" textAnchor="middle">b</text>

            {/* Row 1 */}
            <rect x="106" y="46" width="32" height="26" rx="5" fill="var(--primary)" fillOpacity="0.22" stroke="var(--primary)" strokeWidth="1.6" />
            <text x="122" y="64" fill="var(--primary)" fontSize="14" fontWeight="700" textAnchor="middle">1</text>
            <text x="184" y="64" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">0</text>
            <text x="244" y="64" fill="var(--accent)" fontSize="13" fontWeight="600" textAnchor="middle">2</text>
            <text x="304" y="64" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">0</text>
            <text x="366" y="64" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">5</text>

            {/* Row 2 */}
            <text x="122" y="102" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">0</text>
            <rect x="168" y="84" width="32" height="26" rx="5" fill="var(--primary)" fillOpacity="0.22" stroke="var(--primary)" strokeWidth="1.6" />
            <text x="184" y="102" fill="var(--primary)" fontSize="14" fontWeight="700" textAnchor="middle">1</text>
            <text x="244" y="102" fill="var(--accent)" fontSize="13" fontWeight="600" textAnchor="middle">−1</text>
            <text x="304" y="102" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">0</text>
            <text x="366" y="102" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">3</text>

            {/* Row 3 */}
            <text x="122" y="140" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">0</text>
            <text x="184" y="140" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">0</text>
            <text x="244" y="140" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">0</text>
            <rect x="288" y="122" width="32" height="26" rx="5" fill="var(--primary)" fillOpacity="0.22" stroke="var(--primary)" strokeWidth="1.6" />
            <text x="304" y="140" fill="var(--primary)" fontSize="14" fontWeight="700" textAnchor="middle">1</text>
            <text x="366" y="140" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">−2</text>

            {/* Legend panel */}
            <rect x="422" y="42" width="184" height="114" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
            <rect x="436" y="59" width="14" height="14" rx="3" fill="var(--primary)" fillOpacity="0.24" stroke="var(--primary)" />
            <text x="458" y="71" fill="var(--text)" fontSize="12" fontWeight="600">
              {isEn ? 'Pivot = leading 1' : 'Pivot = baştaki 1'}
            </text>
            <text x="458" y="88" fill="var(--text-secondary)" fontSize="11">
              {isEn ? '0 above & below in RREF' : 'RREF’de üstü ve altı 0'}
            </text>
            <rect x="436" y="106" width="14" height="14" rx="3" fill="var(--accent)" fillOpacity="0.24" stroke="var(--accent)" />
            <text x="458" y="118" fill="var(--text)" fontSize="12" fontWeight="600">
              {isEn ? 'Free variable: x₃ = t' : 'Serbest değişken: x₃ = t'}
            </text>
            <text x="458" y="135" fill="var(--text-secondary)" fontSize="11">
              {isEn ? 'x₁ = 5−2t, x₂ = 3+t, x₄ = −2' : 'x₁ = 5−2t, x₂ = 3+t, x₄ = −2'}
            </text>

            <text x="238" y="185" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
              {isEn
                ? 'Pivots step strictly right down the staircase'
                : 'Pivotlar her satırda bir öncekinin kesinlikle sağında yer alır'}
            </text>
          </svg>
        )}

        {diagramId === 'det-area-orientation' && (
          <svg
            viewBox="0 0 650 215"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Determinant as signed area scaling factor of the unit square'
                : 'Determinantın birim kareyi paralelkenara dönüştüren alan çarpanı olarak yorumu'
            }
          >
            <defs>
              <marker id="det-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="det-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Left: Unit square */}
            <g transform="translate(22, 16)">
              <rect x="0" y="0" width="224" height="178" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="28" y1="138" x2="196" y2="138" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="56" y1="158" x2="56" y2="24" stroke="var(--border-strong)" strokeWidth="1.2" />
              <rect x="56" y="68" width="70" height="70" fill="var(--primary)" fillOpacity="0.18" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="56" y1="138" x2="124" y2="138" stroke="var(--primary)" strokeWidth="2.8" markerEnd="url(#det-arr-p)" />
              <line x1="56" y1="138" x2="56" y2="70" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#det-arr-a)" />
              <text x="91" y="108" fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Area = 1' : 'Alan = 1'}
              </text>
              <text x="128" y="154" fill="var(--primary)" fontSize="12" fontWeight="700">e₁</text>
              <text x="42" y="66" fill="var(--accent)" fontSize="12" fontWeight="700">e₂</text>
              <text x="112" y="170" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Unit square (I₂)' : 'Birim kare (I₂)'}
              </text>
            </g>

            {/* Arrow between panels */}
            <g transform="translate(260, 82)">
              <line x1="0" y1="22" x2="72" y2="22" stroke="var(--text)" strokeWidth="2" markerEnd="url(#det-arr-p)" />
              <text x="36" y="12" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">A</text>
              <text x="36" y="42" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? '× |det A|' : '× |det A|'}
              </text>
            </g>

            {/* Right: Parallelogram */}
            <g transform="translate(348, 16)">
              <rect x="0" y="0" width="280" height="178" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="26" y1="142" x2="256" y2="142" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="50" y1="160" x2="50" y2="20" stroke="var(--border-strong)" strokeWidth="1.2" />
              <polygon points="50,142 184,110 232,36 98,68" fill="var(--success)" fillOpacity="0.2" stroke="var(--success)" strokeWidth="1.8" />
              <line x1="50" y1="142" x2="182" y2="111" stroke="var(--primary)" strokeWidth="2.8" markerEnd="url(#det-arr-p)" />
              <line x1="50" y1="142" x2="97" y2="70" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#det-arr-a)" />
              <text x="142" y="96" fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Area = |det A|' : 'Alan = |det A|'}
              </text>
              <text x="192" y="114" fill="var(--primary)" fontSize="12" fontWeight="700">a₁</text>
              <text x="86" y="60" fill="var(--accent)" fontSize="12" fontWeight="700">a₂</text>
              <text x="140" y="170" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn
                  ? 'det A < 0 flips orientation · det A = 0 collapses area'
                  : 'det A < 0 yön değiştirir · det A = 0 alanı sıfırlar'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'subspace-origin-plane' && (
          <svg
            viewBox="0 0 640 205"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Comparison of a line through the origin (subspace) and a shifted line (not a subspace)'
                : 'Orijinden geçen doğru (alt uzay) ile kaydırılmış doğrunun (alt uzay değil) karşılaştırması'
            }
          >
            {/* Valid subspace */}
            <g transform="translate(24, 14)">
              <rect x="0" y="0" width="282" height="176" rx="8" fill="var(--surface)" stroke="var(--success)" strokeWidth="1.5" />
              <line x1="30" y1="112" x2="252" y2="112" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="141" y1="140" x2="141" y2="20" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="46" y1="136" x2="236" y2="32" stroke="var(--success)" strokeWidth="2.8" />
              <circle cx="141" cy="84" r="0" fill="none" />
              <line x1="46" y1="164" x2="236" y2="60" stroke="none" />
              {/* Ensure line passes cleanly through intersection (141, 112) */}
              <rect x="28" y="18" width="226" height="122" fill="var(--surface)" />
              <line x1="30" y1="100" x2="252" y2="100" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="141" y1="136" x2="141" y2="20" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="46" y1="134" x2="236" y2="66" stroke="var(--success)" strokeWidth="2.8" />
              <circle cx="141" cy="100" r="5" fill="var(--success)" stroke="var(--surface)" strokeWidth="1.5" />
              <text x="150" y="116" fill="var(--text)" fontSize="11" fontWeight="600">(0, 0)</text>
              <text x="141" y="152" fill="var(--success)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Valid Subspace: y = mx' : 'Alt Uzay: y = mx'}
              </text>
              <text x="141" y="167" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Contains 0; closed under + and c·u' : '0 içerir; toplama ve skaler çarpıma kapalı'}
              </text>
            </g>

            {/* Not a subspace */}
            <g transform="translate(334, 14)">
              <rect x="0" y="0" width="282" height="176" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
              <line x1="30" y1="100" x2="252" y2="100" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="141" y1="136" x2="141" y2="20" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="56" y1="118" x2="226" y2="30" stroke="var(--accent)" strokeWidth="2.8" />
              <circle cx="141" cy="100" r="5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
              <text x="152" y="116" fill="var(--accent)" fontSize="11" fontWeight="600">(0, 0) ∉ W</text>
              <text x="141" y="152" fill="var(--accent)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Not a Subspace: y = mx + 2' : 'Alt Uzay Değil: y = mx + 2'}
              </text>
              <text x="141" y="167" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Misses origin → fails zero & closure' : 'Orijini içermez → kapalılık bozulur'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'span-vs-independence' && (
          <svg
            viewBox="0 0 650 215"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Linearly dependent vector inside a spanned plane versus independent vector outside the plane'
                : 'İki vektörün gerdiği düzlem içinde kalan bağımlı vektör ve düzlem dışına çıkan bağımsız vektör'
            }
          >
            <defs>
              <marker id="sv-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="sv-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
              <marker id="sv-arr-s" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--success)" />
              </marker>
            </defs>

            {/* Dependent case */}
            <g transform="translate(20, 12)">
              <rect x="0" y="0" width="292" height="190" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <polygon points="34,126 176,144 260,82 118,64" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="1.2" />
              <circle cx="136" cy="108" r="3.8" fill="var(--text)" />
              <line x1="136" y1="108" x2="212" y2="118" stroke="var(--primary)" strokeWidth="2.4" markerEnd="url(#sv-arr-p)" />
              <line x1="136" y1="108" x2="176" y2="78" stroke="var(--primary)" strokeWidth="2.4" markerEnd="url(#sv-arr-p)" />
              <line x1="136" y1="108" x2="232" y2="92" stroke="var(--accent)" strokeWidth="2.6" strokeDasharray="5 3" markerEnd="url(#sv-arr-a)" />
              <text x="214" y="132" fill="var(--primary)" fontSize="12" fontWeight="700">v₁</text>
              <text x="164" y="72" fill="var(--primary)" fontSize="12" fontWeight="700">v₂</text>
              <text x="234" y="88" fill="var(--accent)" fontSize="12" fontWeight="700">v₃</text>
              <text x="146" y="164" fill="var(--accent)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Linearly Dependent' : 'Lineer Bağımlı'}
              </text>
              <text x="146" y="180" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'v₃ lies inside span{v₁, v₂}' : 'v₃, span{v₁, v₂} düzleminin içinde'}
              </text>
            </g>

            {/* Independent case */}
            <g transform="translate(338, 12)">
              <rect x="0" y="0" width="292" height="190" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <polygon points="34,126 176,144 260,82 118,64" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="1.2" />
              <circle cx="136" cy="108" r="3.8" fill="var(--text)" />
              <line x1="136" y1="108" x2="212" y2="118" stroke="var(--primary)" strokeWidth="2.4" markerEnd="url(#sv-arr-p)" />
              <line x1="136" y1="108" x2="176" y2="78" stroke="var(--primary)" strokeWidth="2.4" markerEnd="url(#sv-arr-p)" />
              <line x1="136" y1="108" x2="146" y2="26" stroke="var(--success)" strokeWidth="2.8" markerEnd="url(#sv-arr-s)" />
              <text x="214" y="132" fill="var(--primary)" fontSize="12" fontWeight="700">v₁</text>
              <text x="180" y="74" fill="var(--primary)" fontSize="12" fontWeight="700">v₂</text>
              <text x="156" y="34" fill="var(--success)" fontSize="12" fontWeight="700">v₃</text>
              <text x="146" y="164" fill="var(--success)" fontSize="12" fontWeight="700" textAnchor="middle">
                {isEn ? 'Linearly Independent' : 'Lineer Bağımsız'}
              </text>
              <text x="146" y="180" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'v₃ points out of the plane → spans ℝ³' : 'v₃ düzlem dışına çıkar → ℝ³ uzayını gerer'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'basis-coordinate-grid' && (
          <svg
            viewBox="0 0 640 215"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Oblique basis grid showing coordinates relative to basis B'
                : 'Eğik B taban ızgarasında bir vektörün [x]_B koordinat gösterimi'
            }
          >
            <defs>
              <marker id="bc-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="bc-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
              <marker id="bc-arr-s" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--success)" />
              </marker>
            </defs>

            {/* Standard grid panel */}
            <g transform="translate(24, 14)">
              <rect x="0" y="0" width="268" height="186" rx="8" fill="var(--surface)" stroke="var(--border)" />
              {/* Grid lines */}
              <g stroke="var(--border)" strokeWidth="0.9">
                <line x1="60" y1="24" x2="60" y2="152" />
                <line x1="100" y1="24" x2="100" y2="152" />
                <line x1="140" y1="24" x2="140" y2="152" />
                <line x1="180" y1="24" x2="180" y2="152" />
                <line x1="220" y1="24" x2="220" y2="152" />
                <line x1="36" y1="36" x2="244" y2="36" />
                <line x1="36" y1="74" x2="244" y2="74" />
                <line x1="36" y1="112" x2="244" y2="112" />
                <line x1="36" y1="150" x2="244" y2="150" />
              </g>
              <line x1="60" y1="150" x2="100" y2="150" stroke="var(--primary)" strokeWidth="2.4" markerEnd="url(#bc-arr-p)" />
              <line x1="60" y1="150" x2="60" y2="112" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#bc-arr-a)" />
              <line x1="60" y1="150" x2="178" y2="75" stroke="var(--success)" strokeWidth="2.6" markerEnd="url(#bc-arr-s)" />
              <text x="190" y="72" fill="var(--success)" fontSize="12" fontWeight="700">x</text>
              <text x="134" y="172" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
                {isEn ? 'Standard: [x]ₑ = (3, 2)ᵀ' : 'Standart: [x]ₑ = (3, 2)ᵀ'}
              </text>
            </g>

            {/* Oblique basis B grid panel */}
            <g transform="translate(348, 14)">
              <rect x="0" y="0" width="268" height="186" rx="8" fill="var(--surface)" stroke="var(--border)" />
              {/* Oblique grid */}
              <g stroke="var(--border)" strokeWidth="1">
                <line x1="48" y1="150" x2="236" y2="96" />
                <line x1="72" y1="106" x2="256" y2="52" />
                <line x1="48" y1="150" x2="96" y2="48" />
                <line x1="112" y1="132" x2="160" y2="30" />
                <line x1="176" y1="113" x2="224" y2="24" />
              </g>
              <line x1="48" y1="150" x2="110" y2="132" stroke="var(--primary)" strokeWidth="2.6" markerEnd="url(#bc-arr-p)" />
              <line x1="48" y1="150" x2="71" y2="107" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#bc-arr-a)" />
              <line x1="48" y1="150" x2="198" y2="70" stroke="var(--success)" strokeWidth="2.8" markerEnd="url(#bc-arr-s)" />
              <text x="86" y="150" fill="var(--primary)" fontSize="12" fontWeight="700">b₁</text>
              <text x="48" y="102" fill="var(--accent)" fontSize="12" fontWeight="700">b₂</text>
              <text x="204" y="68" fill="var(--success)" fontSize="12" fontWeight="700">x</text>
              <text x="134" y="172" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
                {isEn ? 'Basis B: x = 2b₁ + 1b₂ → [x]_B = (2, 1)ᵀ' : 'B tabanı: x = 2b₁ + 1b₂ → [x]_B = (2, 1)ᵀ'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'inner-product-angle' && (
          <svg
            viewBox="0 0 640 205"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Angle between two vectors via inner product and orthogonal Pythagorean case'
                : 'İç çarpımla iki vektör arasındaki açı ve dik vektörlerde Pisagor teoremi'
            }
          >
            <defs>
              <marker id="ip-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="ip-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
              <marker id="ip-arr-s" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--success)" />
              </marker>
            </defs>

            {/* Left: Angle theta */}
            <g transform="translate(22, 14)">
              <rect x="0" y="0" width="290" height="176" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="56" y1="130" x2="236" y2="118" stroke="var(--primary)" strokeWidth="2.8" markerEnd="url(#ip-arr-p)" />
              <line x1="56" y1="130" x2="176" y2="38" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#ip-arr-a)" />
              {/* Arc for theta */}
              <path d="M 106 126 A 50 50 0 0 0 94 100" fill="none" stroke="var(--success)" strokeWidth="2" />
              <text x="114" y="108" fill="var(--success)" fontSize="13" fontWeight="700">θ</text>
              <text x="164" y="142" fill="var(--primary)" fontSize="13" fontWeight="700">u</text>
              <text x="110" y="66" fill="var(--accent)" fontSize="13" fontWeight="700">v</text>
              <text x="145" y="162" fill="var(--text)" fontSize="12" textAnchor="middle">
                cos θ = ⟨u, v⟩ / (‖u‖ · ‖v‖)
              </text>
            </g>

            {/* Right: Orthogonal / Pythagoras */}
            <g transform="translate(332, 14)">
              <rect x="0" y="0" width="286" height="176" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="68" y1="132" x2="210" y2="132" stroke="var(--primary)" strokeWidth="2.8" markerEnd="url(#ip-arr-p)" />
              <line x1="68" y1="132" x2="68" y2="36" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#ip-arr-a)" />
              <line x1="68" y1="132" x2="208" y2="38" stroke="var(--success)" strokeWidth="2.4" strokeDasharray="5 4" markerEnd="url(#ip-arr-s)" />
              <polyline points="86,132 86,114 68,114" fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" />
              <text x="142" y="148" fill="var(--primary)" fontSize="13" fontWeight="700">u</text>
              <text x="48" y="84" fill="var(--accent)" fontSize="13" fontWeight="700">v</text>
              <text x="160" y="78" fill="var(--success)" fontSize="12" fontWeight="700">u + v</text>
              <text x="143" y="166" fill="var(--text)" fontSize="12" textAnchor="middle">
                {isEn ? 'u ⊥ v ⟺ ⟨u, v⟩ = 0 (Pythagoras)' : 'u ⊥ v ⟺ ⟨u, v⟩ = 0 (Pisagor)'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'gram-schmidt-step' && (
          <svg
            viewBox="0 0 600 220"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Gram-Schmidt orthogonalization subtracting the projection onto u1 from u2'
                : 'Gram-Schmidt sürecinde u2 vektöründen u1 üzerindeki izdüşümün çıkarılması'
            }
          >
            <defs>
              <marker id="gs-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="gs-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
              <marker id="gs-arr-s" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--success)" />
              </marker>
            </defs>

            <rect x="20" y="12" width="560" height="196" rx="8" fill="var(--surface)" stroke="var(--border)" />

            {/* Axis along v1 */}
            <line x1="60" y1="158" x2="360" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 4" />
            {/* v1 */}
            <line x1="90" y1="158" x2="328" y2="158" stroke="var(--primary)" strokeWidth="3" markerEnd="url(#gs-arr-p)" />
            {/* Projection vector */}
            <line x1="90" y1="158" x2="220" y2="158" stroke="var(--accent)" strokeWidth="4.2" strokeOpacity="0.42" />
            {/* Original u2 */}
            <line x1="90" y1="158" x2="219" y2="48" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#gs-arr-a)" />
            {/* Vertical drop line */}
            <line x1="220" y1="46" x2="220" y2="158" stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Right angle mark */}
            <polyline points="206,158 206,144 220,144" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
            {/* Orthogonalized v2 */}
            <line x1="90" y1="158" x2="90" y2="50" stroke="var(--success)" strokeWidth="3" markerEnd="url(#gs-arr-s)" />
            <line x1="90" y1="48" x2="220" y2="48" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" />

            <text x="336" y="162" fill="var(--primary)" fontSize="13" fontWeight="700">v₁ = u₁</text>
            <text x="155" y="177" fill="var(--accent)" fontSize="12" fontWeight="600" textAnchor="middle">
              {isEn ? 'proj_v₁(u₂)' : 'izdüşüm p'}
            </text>
            <text x="166" y="88" fill="var(--accent)" fontSize="13" fontWeight="700">u₂</text>
            <text x="72" y="102" fill="var(--success)" fontSize="13" fontWeight="700" textAnchor="end">v₂</text>
            <text x="90" y="34" fill="var(--success)" fontSize="12" fontWeight="700" textAnchor="middle">v₂ ⊥ v₁</text>

            {/* Formula box on right */}
            <rect x="386" y="54" width="174" height="98" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
            <text x="473" y="80" fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle">
              {isEn ? 'Subtract Shadow:' : 'Gölgeyi Çıkar:'}
            </text>
            <text x="473" y="105" fill="var(--success)" fontSize="12" fontWeight="600" textAnchor="middle">
              v₂ = u₂ − p
            </text>
            <text x="473" y="128" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
              p = (⟨u₂, v₁⟩ / ‖v₁‖²) v₁
            </text>
          </svg>
        )}

        {diagramId === 'linear-map-grid-transform' && (
          <svg
            viewBox="0 0 650 205"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Linear transformation mapping a square grid to a sheared parallel grid while fixing the origin'
                : 'Lineer dönüşümün orijini sabit tutup kareli ızgarayı paralel bir ızgaraya dönüştürmesi'
            }
          >
            <defs>
              <marker id="lm-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
            </defs>

            {/* Left grid */}
            <g transform="translate(22, 14)">
              <rect x="0" y="0" width="244" height="176" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <g stroke="var(--border)" strokeWidth="1.1">
                <line x1="62" y1="24" x2="62" y2="146" />
                <line x1="102" y1="24" x2="102" y2="146" />
                <line x1="142" y1="24" x2="142" y2="146" />
                <line x1="182" y1="24" x2="182" y2="146" />
                <line x1="36" y1="36" x2="208" y2="36" />
                <line x1="36" y1="72" x2="208" y2="72" />
                <line x1="36" y1="108" x2="208" y2="108" />
                <line x1="36" y1="144" x2="208" y2="144" />
              </g>
              <line x1="102" y1="108" x2="142" y2="108" stroke="var(--primary)" strokeWidth="2.8" />
              <line x1="102" y1="108" x2="102" y2="72" stroke="var(--accent)" strokeWidth="2.8" />
              <circle cx="102" cy="108" r="4.5" fill="var(--text)" />
              <text x="122" y="166" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Input grid (V)' : 'Girdi ızgarası (V)'}
              </text>
            </g>

            {/* Arrow */}
            <g transform="translate(278, 86)">
              <line x1="0" y1="16" x2="66" y2="16" stroke="var(--primary)" strokeWidth="2.2" markerEnd="url(#lm-arr)" />
              <text x="33" y="8" fill="var(--primary)" fontSize="13" fontWeight="700" textAnchor="middle">T</text>
              <text x="33" y="34" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">T(0) = 0</text>
            </g>

            {/* Right sheared grid */}
            <g transform="translate(358, 14)">
              <rect x="0" y="0" width="270" height="176" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <g stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.2">
                <line x1="42" y1="144" x2="114" y2="28" />
                <line x1="88" y1="144" x2="160" y2="28" />
                <line x1="134" y1="144" x2="206" y2="28" />
                <line x1="180" y1="144" x2="252" y2="28" />
                <line x1="36" y1="134" x2="210" y2="122" />
                <line x1="56" y1="100" x2="230" y2="88" />
                <line x1="76" y1="66" x2="250" y2="54" />
                <line x1="96" y1="34" x2="262" y2="24" />
              </g>
              <line x1="112" y1="96" x2="156" y2="93" stroke="var(--primary)" strokeWidth="2.8" />
              <line x1="112" y1="96" x2="132" y2="62" stroke="var(--accent)" strokeWidth="2.8" />
              <circle cx="112" cy="96" r="4.5" fill="var(--text)" />
              <text x="135" y="166" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
                {isEn ? 'Lines stay straight, parallel & evenly spaced' : 'Doğrular düz, paralel ve eşit aralıklı kalır'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'kernel-image-rank-nullity' && (
          <svg
            viewBox="0 0 650 225"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Kernel and Image mapping diagram illustrating the Rank-Nullity theorem'
                : 'Çekirdek ve Görüntü Uzayı ile Boyut (Rank-Nullity) teoremini gösteren şema'
            }
          >
            <defs>
              <marker id="ki-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
              <marker id="ki-arr-s" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--success)" />
              </marker>
            </defs>

            {/* Domain V */}
            <ellipse cx="145" cy="96" rx="108" ry="74" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.8" />
            <text x="145" y="38" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">
              {isEn ? 'Domain V' : 'Tanım Uzayı V'}
            </text>
            {/* Kernel inside V */}
            <ellipse cx="145" cy="116" rx="64" ry="34" fill="var(--accent)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="1.8" />
            <text x="145" y="121" fill="var(--accent)" fontSize="12" fontWeight="700" textAnchor="middle">
              {isEn ? 'ker(T)' : 'Çek T'}
            </text>
            <circle cx="106" cy="70" r="4" fill="var(--success)" />
            <circle cx="184" cy="64" r="4" fill="var(--success)" />

            {/* Codomain W */}
            <ellipse cx="505" cy="96" rx="108" ry="74" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.8" />
            <text x="505" y="38" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">
              {isEn ? 'Codomain W' : 'Değer Uzayı W'}
            </text>
            {/* Image inside W */}
            <ellipse cx="505" cy="98" rx="70" ry="44" fill="var(--success)" fillOpacity="0.18" stroke="var(--success)" strokeWidth="1.8" />
            <text x="505" y="76" fill="var(--success)" fontSize="12" fontWeight="700" textAnchor="middle">
              {isEn ? 'Im(T)' : 'Gör T'}
            </text>
            <circle cx="505" cy="116" r="5" fill="var(--accent)" />
            <text x="528" y="120" fill="var(--accent)" fontSize="12" fontWeight="700">0_W</text>

            {/* Mapping arrows */}
            <path d="M 209 116 C 295 142, 370 142, 496 116" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#ki-arr-a)" />
            <text x="325" y="148" fill="var(--accent)" fontSize="11" fontWeight="600" textAnchor="middle">
              {isEn ? 'collapses to zero' : 'sıfıra ezilir'}
            </text>

            <path d="M 188 64 C 280 42, 375 48, 464 80" fill="none" stroke="var(--success)" strokeWidth="2.2" markerEnd="url(#ki-arr-s)" />
            <text x="325" y="45" fill="var(--primary)" fontSize="13" fontWeight="700" textAnchor="middle">T : V → W</text>

            {/* Bottom balance bar */}
            <rect x="86" y="182" width="478" height="32" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
            <text x="325" y="203" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">
              {isEn
                ? 'dim(V)  =  dim(ker T)  +  dim(Im T)'
                : 'dim(V)  =  dim(Çek T)  +  dim(Gör T)'}
            </text>
          </svg>
        )}

        {diagramId === 'change-of-basis-commutative' && (
          <svg
            viewBox="0 0 600 220"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Commutative diagram for change of basis and similarity B equals P inverse A P'
                : 'Taban değişimi ve benzerlik (B = P⁻¹AP) değişmeli diyagramı'
            }
          >
            <defs>
              <marker id="cb-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="cb-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Top left: [v]_B */}
            <rect x="52" y="28" width="160" height="54" rx="8" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.8" />
            <text x="132" y="53" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">[v]_B</text>
            <text x="132" y="70" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
              {isEn ? 'coords in basis B' : 'B tabanı koordinatı'}
            </text>

            {/* Top right: [T(v)]_B */}
            <rect x="388" y="28" width="160" height="54" rx="8" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.8" />
            <text x="468" y="53" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">[T(v)]_B</text>
            <text x="468" y="70" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
              {isEn ? 'output in basis B' : 'B tabanı çıktısı'}
            </text>

            {/* Bottom left: [v]_E */}
            <rect x="52" y="138" width="160" height="54" rx="8" fill="var(--surface-muted)" stroke="var(--border-strong)" strokeWidth="1.6" />
            <text x="132" y="163" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">[v]_E</text>
            <text x="132" y="180" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
              {isEn ? 'coords in basis E' : 'E tabanı koordinatı'}
            </text>

            {/* Bottom right: [T(v)]_E */}
            <rect x="388" y="138" width="160" height="54" rx="8" fill="var(--surface-muted)" stroke="var(--border-strong)" strokeWidth="1.6" />
            <text x="468" y="163" fill="var(--text)" fontSize="13" fontWeight="700" textAnchor="middle">[T(v)]_E</text>
            <text x="468" y="180" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
              {isEn ? 'output in basis E' : 'E tabanı çıktısı'}
            </text>

            {/* Horizontal arrows */}
            <line x1="214" y1="55" x2="384" y2="55" stroke="var(--primary)" strokeWidth="2.4" markerEnd="url(#cb-arr-p)" />
            <text x="300" y="45" fill="var(--primary)" fontSize="13" fontWeight="700" textAnchor="middle">B = P⁻¹ A P</text>

            <line x1="214" y1="165" x2="384" y2="165" stroke="var(--primary)" strokeWidth="2.4" markerEnd="url(#cb-arr-p)" />
            <text x="300" y="156" fill="var(--primary)" fontSize="13" fontWeight="700" textAnchor="middle">A</text>

            {/* Vertical arrows */}
            <line x1="132" y1="84" x2="132" y2="134" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#cb-arr-a)" />
            <text x="116" y="114" fill="var(--accent)" fontSize="13" fontWeight="700" textAnchor="end">P</text>

            <line x1="468" y1="136" x2="468" y2="86" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#cb-arr-a)" />
            <text x="484" y="114" fill="var(--accent)" fontSize="13" fontWeight="700">P⁻¹</text>

            <text x="300" y="210" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">
              {isEn
                ? 'Top shortcut = Go down (P) → Apply A → Return up (P⁻¹)'
                : 'Üst yol = Aşağı in (P) → A uygula → Yukarı dön (P⁻¹)'}
            </text>
          </svg>
        )}

        {diagramId === 'eigenvector-invariant-line' && (
          <svg
            viewBox="0 0 600 220"
            className="lesson-diagram-svg"
            role="img"
            aria-label={
              isEn
                ? 'Eigenvector stays on its invariant span line while a regular vector rotates off its line'
                : 'Özvektörün aynı doğru üzerinde uzaması, sıradan vektörün ise yön değiştirmesi'
            }
          >
            <defs>
              <marker id="ev-arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--primary)" />
              </marker>
              <marker id="ev-arr-s" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--success)" />
              </marker>
              <marker id="ev-arr-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="var(--accent)" />
              </marker>
            </defs>

            <rect x="20" y="12" width="560" height="196" rx="8" fill="var(--surface)" stroke="var(--border)" />
            {/* Axes */}
            <line x1="56" y1="154" x2="340" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
            <line x1="120" y1="184" x2="120" y2="26" stroke="var(--border-strong)" strokeWidth="1.2" />

            {/* Invariant eigen-line */}
            <line x1="78" y1="182" x2="318" y2="22" stroke="var(--success)" strokeWidth="1.5" strokeDasharray="6 4" />
            {/* Eigenvector v and scaled lambda*v */}
            <line x1="120" y1="154" x2="290" y2="41" stroke="var(--success)" strokeWidth="3.2" strokeOpacity="0.45" markerEnd="url(#ev-arr-s)" />
            <line x1="120" y1="154" x2="205" y2="97" stroke="var(--primary)" strokeWidth="2.8" markerEnd="url(#ev-arr-p)" />

            {/* Ordinary vector u rotated to Au */}
            <line x1="120" y1="154" x2="210" y2="148" stroke="var(--border-strong)" strokeWidth="2.2" markerEnd="url(#ev-arr-a)" />
            <line x1="120" y1="154" x2="246" y2="112" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="5 3" markerEnd="url(#ev-arr-a)" />
            <path d="M 192 148 A 72 72 0 0 0 188 128" fill="none" stroke="var(--accent)" strokeWidth="1.4" />

            <circle cx="120" cy="154" r="4" fill="var(--text)" />
            <text x="190" y="90" fill="var(--primary)" fontSize="13" fontWeight="700">v</text>
            <text x="296" y="42" fill="var(--success)" fontSize="13" fontWeight="700">Av = λv</text>
            <text x="218" y="152" fill="var(--text-secondary)" fontSize="12" fontWeight="600">u</text>
            <text x="252" y="114" fill="var(--accent)" fontSize="12" fontWeight="700">Au</text>

            {/* Legend */}
            <rect x="372" y="44" width="188" height="126" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
            <text x="388" y="72" fill="var(--success)" fontSize="12" fontWeight="700">
              {isEn ? 'Eigenvector v:' : 'Özvektör v:'}
            </text>
            <text x="388" y="90" fill="var(--text-secondary)" fontSize="11">
              {isEn ? 'Stays on same dashed line;' : 'Aynı doğru üzerinde kalır;'}
            </text>
            <text x="388" y="106" fill="var(--text-secondary)" fontSize="11">
              {isEn ? 'only scaled by λ.' : 'yalnızca λ katı uzar/ters döner.'}
            </text>
            <text x="388" y="132" fill="var(--accent)" fontSize="12" fontWeight="700">
              {isEn ? 'Regular vector u:' : 'Sıradan vektör u:'}
            </text>
            <text x="388" y="150" fill="var(--text-secondary)" fontSize="11">
              {isEn ? 'Rotated off its original span.' : 'Kendi doğrultusundan sapar.'}
            </text>
          </svg>
        )}
      </div>
      {caption && (
        <figcaption className="lesson-diagram-caption">
          <RichMath text={caption} />
        </figcaption>
      )}
    </figure>
  );
}
