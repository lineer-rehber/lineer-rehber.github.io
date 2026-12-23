import type { TopicContent } from '../../../types/curriculum';

export const CH02_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch2-t1',
    chapterId: 'ch2',
    number: '2.1',
    title: 'Linear Equations',
    shortSummary: 'Distinguishing linear from nonlinear equations, solution sets, and parameters.',
    pdfPages: 'PDF pp. 34–35',
    blocks: [
      {
        type: 'paragraph',
        text: 'We call an equation **"linear"** for a very geometric reason: its graph is always completely **flat**. It describes a straight line in $\\mathbb{R}^2$, a flat plane in $\\mathbb{R}^3$, or a flat hyperplane in higher dimensions—with no curves, bends, or twists.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Equation',
        body: [
          'An equation that can be written in the form below—where $x_1, \\dots, x_n$ are unknowns and $a_1, \\dots, a_n, b$ are real constants—is called a **linear equation**. Each unknown must appear alone to the **first power** multiplied by a constant coefficient:',
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b`,
      },
      {
        type: 'heading',
        text: 'Linear vs. Nonlinear: Trap Check',
      },
      {
        type: 'table',
        headers: ['Type of Term', 'Example', 'Verdict', 'Why?'],
        rows: [
          ['Roots / trig / $\\pi$ in coefficients', String.raw`$\cos(60^\circ)x - \sqrt{7}y = 3$`, '**Linear**', 'The root and $\\cos(60^\\circ) = \\frac{1}{2}$ are just fixed numbers; variables stay outside.'],
          ['Powers or roots of unknowns', String.raw`$x^2 + 3y = 1$ or $\sqrt{x} - y = 2$`, 'Nonlinear', 'Variable power is not $1$, curving the graph.'],
          ['Products or reciprocals of unknowns', String.raw`$xy + z = 4$ or $\frac{1}{x} + y = 5$`, 'Nonlinear', 'Variables multiply each other or sit in the denominator.'],
          ['Functions of unknowns', String.raw`$\sin x + 2y = 0$ or $e^x - y = 1$`, 'Nonlinear', 'Variable sits inside a nonlinear function.'],
        ],
        caption: 'In short, ignore how complicated the constant coefficients look—check **where the unknowns sit**.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Solution Set and Parametric Form',
        body: [
          'An ordered $n$-tuple $(s_1, \\dots, s_n)$ satisfying the equation is a **solution**, and the collection of all solutions is the **solution set**.',
          'When a single equation has $2$ or more unknowns, you only have **one rule** tying them together. You leave the extra unknowns free as **parameters** ($s, t \\in \\mathbb{R}$) and express the remaining unknown in terms of them, yielding infinitely many solutions.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`x + 2y = 6 \;\xrightarrow{\;y = t\;}\; x = 6 - 2t \;\Longrightarrow\; \{(6 - 2t, t) \mid t \in \mathbb{R}\}`,
        caption: 'Picking $t = 0$ gives $(6,0)$, $t = 1$ gives $(4,1)$, and $t = 3$ gives $(0,3)$—every choice lands on the exact same line.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Quick Recognition Checklist',
        body: [
          '- **Don’t be fooled by constants:** $\\sqrt{5}y$, $\\pi z$, and $\\sin(30^\\circ)$ are totally legal; $\\sqrt{y}$, $yz$, and $\\sin(y)$ break linearity.',
          '- **State the parameter domain:** Always write $t \\in \\mathbb{R}$ (or $s, t \\in \\mathbb{R}$) alongside parametric solutions.',
          '- **How many parameters?** One non-degenerate linear equation in $n$ unknowns always needs $n - 1$ free parameters.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex-01',
        title: 'Identifying Linear Equations',
        problem: String.raw`Determine whether each equation is linear: (a) $3x - \sqrt{5}y + \pi z = 4$, (b) $2x + xy - z = 1$, (c) $x_1 - 2x_2 = \sin(30^\circ)$.`,
        steps: [
          'Recall the definition of a linear equation ($a_1 x_1 + \\cdots + a_n x_n = b$): all coefficients must be real constants and every unknown must appear alone to the $1$st power.',
          '(a) $3, -\\sqrt{5}, \\pi$, and $4$ are all fixed real constants, and $x, y, z$ each have exponent $1$. **Linear.**',
          '(b) The term $xy$ multiplies two unknowns together (combined degree $2$), breaking the linear form. **Nonlinear.**',
          '(c) $\\sin(30^\\circ) = \\frac{1}{2}$ contains no variable—it is just a constant; $x_1$ and $x_2$ are both degree $1$. **Linear.**',
        ],
        finalAnswer: '(a) and (c) are linear; (b) is nonlinear.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Write the solution set of $2x - y + 3z = 6$ using free parameters $y = s$ and $z = t$ ($s, t \in \mathbb{R}$).`,
        steps: [
          'Substitute the free parameters ($y = s$ and $z = t$) directly into the equation: $2x - s + 3t = 6$.',
          'Move the parameter terms to the right-hand side to isolate $2x$: $2x = 6 + s - 3t$.',
          'Divide every term on both sides by $2$: $x = \\frac{6}{2} + \\frac{1}{2}s - \\frac{3}{2}t = 3 + \\frac{1}{2}s - \\frac{3}{2}t$.',
          'Write the result as the ordered triple $(x, y, z)$ and specify $s, t \\in \\mathbb{R}$.',
        ],
        answer: String.raw`$\left\{\left(3 + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$.`,
      },
    ],
  },
  {
    id: 'ch2-t2',
    chapterId: 'ch2',
    number: '2.2',
    title: 'Linear Systems and Geometric Interpretation',
    shortSummary: 'Consistent vs. inconsistent systems; unique, infinite, and no-solution cases.',
    pdfPages: 'PDF pp. 35–39',
    blocks: [
      {
        type: 'paragraph',
        text: 'A **system of linear equations** asks for the point(s) that satisfy multiple linear equations **at the exact same time**. Packing $m$ equations in $n$ unknowns into matrix multiplication gives the compact form $A\\mathbf{x} = \\mathbf{b}$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Writing a System as A x = b',
        body: [
          'Coefficients go into $A$, unknowns into the column $\\mathbf{x}$, and right-hand constants into the column $\\mathbf{b}$:',
        ],
        latex: String.raw`\begin{cases} 2x - y = 3 \\ x + 4y = 5 \end{cases} \quad \Longleftrightarrow \quad \underbrace{\begin{bmatrix} 2 & -1 \\ 1 & 4 \end{bmatrix}}_{A}\underbrace{\begin{bmatrix} x \\ y \end{bmatrix}}_{\mathbf{x}} = \underbrace{\begin{bmatrix} 3 \\ 5 \end{bmatrix}}_{\mathbf{b}}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Three Possible Solution Cases',
        body: [
          'Every linear system has **exactly one** of the following three outcomes—it can never have "exactly 2 solutions" (because if two flat lines or planes share two distinct points, they must share the entire line connecting them):',
          '1. **Unique solution (Consistent):** Two lines in $\\mathbb{R}^2$ intersect at a single point.',
          '2. **Infinitely many solutions (Consistent):** Two lines in $\\mathbb{R}^2$ coincide.',
          '3. **No solution (Inconsistent):** Two lines in $\\mathbb{R}^2$ are parallel and distinct.',
        ],
      },
      {
        type: 'table',
        headers: ['Two Lines: $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$', 'Coefficient Ratio Condition', 'Number of Solutions'],
        rows: [
          ['Intersecting lines', '$\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$', 'Unique solution'],
          ['Coincident lines', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$', 'Infinitely many'],
          ['Parallel lines', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$', 'No solution'],
        ],
        caption: 'Quick geometric check when denominators are nonzero.',
      },
      {
        type: 'heading',
        text: 'Visual Meaning in Three Dimensions (ℝ³)',
      },
      {
        type: 'list',
        items: [
          '**Unique solution:** Three planes meet at one corner point (like two walls and the floor meeting in the corner of a room).',
          '**Infinitely many solutions:** Three planes share a common line (like pages opening from a book’s spine) or coincide as the same plane.',
          '**No solution:** At least two planes are parallel and separate, **or** the three planes meet pairwise like a hollow triangular prism with no single point shared by all three.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Pitfall with the Ratio Table',
        body: [
          'Never divide by $a_2, b_2,$ or $c_2$ when any of them is $0$—you would hit division by zero. Inspect directly or eliminate instead. Also keep the labels straight: **consistent** means at least one solution; **inconsistent** means zero solutions.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex-01',
        title: 'Classifying Solutions Using Parameters',
        problem: String.raw`$$\begin{cases} 2x + ky = 4 \\ 4x + 6y = m \end{cases}$$ Find conditions on $k$ and $m$ so that the system has (a) a unique solution, (b) infinitely many solutions, (c) no solution.`,
        steps: [
          'Use the coefficient ratio test for two lines ($a_2 = 4 \\ne 0$, $b_2 = 6 \\ne 0$). First compute the $x$-coefficient ratio: $\\frac{a_1}{a_2} = \\frac{2}{4} = \\frac{1}{2}$.',
          '(a) Unique solution (intersecting lines) requires $\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$: $\\frac{k}{6} \\ne \\frac{1}{2} \\Rightarrow k \\ne 3$ ($m$ does not affect slopes, so $m \\in \\mathbb{R}$ is arbitrary).',
          '(b) Infinitely many solutions (coincident lines) requires all three ratios equal: $\\frac{k}{6} = \\frac{1}{2} \\Rightarrow k = 3$ and $\\frac{4}{m} = \\frac{1}{2} \\Rightarrow m = 8$ (note $m \\ne 0$ here).',
          '(c) No solution (parallel distinct lines) keeps equal slopes but unequal constants: $k = 3$ and $m \\ne 8$.',
        ],
        finalAnswer: '(a) $k \\ne 3$; (b) $k=3, m=8$; (c) $k=3, m \\ne 8$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Give the geometric interpretation and solution set of $$\begin{cases} 3x - y = 5 \\ -6x + 2y = -10. \end{cases}$$`,
        steps: [
          'Compare both equations directly (or check ratios $\\frac{3}{-6} = \\frac{-1}{2} = \\frac{5}{-10} = -\\frac{1}{2}$): multiplying the first equation by $-2$ yields $-6x + 2y = -10$, the exact second equation.',
          'Because both equations describe the same line, the lines **coincide**; the system is consistent with infinitely many solutions.',
          'Solve the first equation for $y$: $y = 3x - 5$. Setting $x = t \\in \\mathbb{R}$ expresses every point as $(t, 3t - 5)$.',
        ],
        answer: 'Coincident lines; infinitely many solutions $\\{(t, 3t-5) \\mid t \\in \\mathbb{R}\\}$.',
      },
    ],
  },
  {
    id: 'ch2-t3',
    chapterId: 'ch2',
    number: '2.3',
    title: 'Augmented Matrices, Row Operations, and RREF',
    shortSummary: 'Matrix representation, three elementary row operations, row equivalence, and RREF.',
    pdfPages: 'PDF pp. 39–43',
    blocks: [
      {
        type: 'paragraph',
        text: 'Copying $x, y, z$ and equals signs on every line of elimination wastes effort and invites typos. Putting the coefficient matrix $A$ and right-hand vector $\\mathbf{b}$ side by side creates the **augmented matrix** $[A \\mid \\mathbf{b}]$, where the vertical bar stands in for the equals sign.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{cases} x - 3y = 4 \\ 2x + y = -1 \end{cases} \quad \Longleftrightarrow \quad \left[\begin{array}{cc|c} 1 & -3 & 4 \\ 2 & 1 & -1 \end{array}\right]`,
        caption: 'Each column belongs to one variable ($x$, $y$), and the right of the bar holds the constants.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Three Elementary Row Operations (Why Solutions Stay Intact)',
        body: [
          '1. **Swap two rows ($R_i \\leftrightarrow R_j$):** Listing equations in a different order obviously leaves their common solution unchanged.',
          '2. **Multiply a row by a nonzero scalar ($kR_i \\to R_i$, $k \\ne 0$):** Scaling both sides is reversible (multiply by $\\frac{1}{k}$). **$k = 0$ is forbidden** because it erases an equation and creates fake solutions.',
          '3. **Add a multiple of one row to another ($kR_i + R_j \\to R_j$):** Combining two true equations yields another true equation and can be undone by adding $-kR_i$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Row Equivalence',
        body: [
          'If $B$ can be obtained from $A$ via a finite sequence of elementary row operations, then $A$ and $B$ are **row equivalent** ($A \\sim B$). If $[A \\mid \\mathbf{b}] \\sim [C \\mid \\mathbf{d}]$, then the corresponding systems have the **exact same solution set**. In particular, $A \\sim C$ implies $A\\mathbf{x}=\\mathbf{0}$ and $C\\mathbf{x}=\\mathbf{0}$ are equivalent.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Pivot, Row Echelon Form (REF), and RREF',
        body: [
          'Scanning a nonzero row from the left, its **first nonzero entry is called a pivot** (think of the corner of a stair step). Satisfying the first **three** rules gives **row echelon form (REF)**; satisfying **all four** gives **reduced row echelon form (RREF)**:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \text{Any rows consisting entirely of zeros are at the bottom.} \\
2.\ & \text{The first nonzero entry (pivot) in each nonzero row is } 1. \\
3.\ & \text{Each leading } 1 \text{ is strictly to the right of the leading } 1 \text{ above it.} \\
4.\ & \text{Each column containing a leading } 1 \text{ has zeros everywhere else.}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'REF vs. RREF: Quick Comparison',
      },
      {
        type: 'table',
        headers: ['Example Matrix', 'Status', 'Reason'],
        rows: [
          [String.raw`$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 4 \end{bmatrix}$`, '**REF** (not RREF)', 'Rules 1–3 hold, but column 2 has a $2$ sitting above its leading $1$.'],
          [String.raw`$\begin{bmatrix} 1 & 0 & -8 \\ 0 & 1 & 4 \end{bmatrix}$`, '**RREF** (and REF)', 'All 4 rules hold; pivot columns have zeros both above and below.'],
          [String.raw`$\begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 2 \end{bmatrix}$`, 'Neither', 'Zero row is not at the bottom (violates rule 1).'],
          [String.raw`$\begin{bmatrix} 1 & 0 & 3 \\ 0 & 2 & 4 \end{bmatrix}$`, 'Neither', 'Leading nonzero entry in row 2 is $2$, not $1$ (violates rule 2).'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Common Mistake: No Column Operations Allowed',
        body: [
          'When solving a linear system, stick strictly to **row operations**. Swapping or adding columns scrambles which column corresponds to $x, y, z$ and breaks the solution.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex-01',
        title: 'Reducing an Augmented Matrix to RREF',
        problem: String.raw`$$M = \begin{bmatrix} 1 & 2 & 5 \\ 2 & 5 & 12 \end{bmatrix}$$ Reduce $M$ to RREF using elementary row operations.`,
        steps: [
          String.raw`The pivot in row 1, column 1 is already $1$. To clear the $2$ below it, apply $-2R_1 + R_2 \to R_2$; row 2 becomes $(2 - 2(1),\; 5 - 2(2),\; 12 - 2(5)) = (0, 1, 2)$: $\begin{bmatrix} 1 & 2 & 5 \\ 0 & 1 & 2 \end{bmatrix}$. (Now in **REF**.)`,
          String.raw`To reach **RREF**, clear the $2$ above the row 2 pivot using $-2R_2 + R_1 \to R_1$; row 1 becomes $(1 - 2(0),\; 2 - 2(1),\; 5 - 2(2)) = (1, 0, 1)$: $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.`,
          'Check all 4 RREF rules: both pivot columns now hold zeros everywhere else, so we are done.',
        ],
        finalAnswer: String.raw`$\operatorname{RREF}(M) = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Is $$P = \begin{bmatrix} 1 & 3 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$ in REF, RREF, or neither? Explain.`,
        steps: [
          'Test the 4 REF/RREF rules one by one.',
          'Condition 1 (zero rows at bottom): row 3 is all zeros and sits at the bottom (OK).',
          'Condition 2 (leading nonzero entries are $1$): row 1 starts with $1$, row 2 starts with $1$ (OK).',
          'Condition 3 (staircase right-shift): row 2’s leading $1$ (column 2) is strictly to the right of row 1’s leading $1$ (column 1) (OK). Thus $P$ **is in REF**.',
          'Condition 4 (no other nonzero entries in pivot columns): column 2 has $3 \\ne 0$ above its leading $1$, so it is **not in RREF**.',
        ],
        answer: '**In REF, not RREF** (the $3$ in column 2 must be eliminated).',
      },
    ],
  },
  {
    id: 'ch2-t4',
    chapterId: 'ch2',
    number: '2.4',
    title: 'Gaussian and Gauss-Jordan Elimination',
    shortSummary: 'Systematic solution of linear systems via back-substitution and full reduction.',
    pdfPages: 'PDF pp. 44–49',
    blocks: [
      {
        type: 'paragraph',
        text: 'Both methods begin the exact same way: build $[A \\mid \\mathbf{b}]$ and march left to right, turning each pivot into $1$ and clearing everything **below** it to form a staircase. The only difference is whether you stop at the bottom staircase and back-substitute, or keep sweeping back upward to finish the job.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Gaussian Elimination',
        body: [
          '1. Form the augmented matrix $[A \\mid \\mathbf{b}]$.',
          '2. Apply row operations to reach **row echelon form (REF)** (zero below pivots only).',
          '3. Rewrite the resulting upper-triangular system and solve from the bottom up via **back-substitution**.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Gauss-Jordan Elimination',
        body: [
          '1. Form the augmented matrix $[A \\mid \\mathbf{b}]$.',
          '2. Reduce all the way to **reduced row echelon form (RREF)** (zero both below and above pivots).',
          '3. Read off the solution directly without back-substitution.',
        ],
      },
      {
        type: 'table',
        headers: ['Feature', 'Gaussian Elimination', 'Gauss-Jordan Elimination'],
        rows: [
          ['Target form', 'REF (staircase upper-triangular)', 'RREF (fully reduced)'],
          ['Phases', 'Forward elimination + back-substitution', 'Forward elimination + upward elimination'],
          ['Reading the answer', 'Solve bottom row upward', 'Read directly from the right column'],
          ['Best used when', 'Solving a single system quickly by hand', 'Finding $A^{-1}$ or displaying parametric solutions cleanly'],
        ],
      },
      {
        type: 'heading',
        text: 'Reading the Final Matrix',
      },
      {
        type: 'list',
        items: [
          '**Contradiction row (no solution):** Any row $[0\\;0\\;\\cdots\\;0 \\mid c]$ with $c \\ne 0$ says $0 = c$—impossible! Stop right there: the system is **inconsistent** ($\\varnothing$).',
          '**Every variable has a pivot (unique solution):** With no contradiction row and a pivot in every column on the left, there is a single unique answer.',
          String.raw`**Non-pivot column (free variable):** For instance, in $\left[\begin{array}{ccc|c} 1 & 0 & 2 & 5 \\ 0 & 1 & -1 & 3 \end{array}\right]$, column 3 lacks a pivot. Set $z = t \in \mathbb{R}$ and write $x = 5 - 2t$, $y = 3 + t$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Practical Tip: Avoid Fractions Early',
        body: [
          'Dividing a top row starting with $3$ or $7$ introduces messy fractions on step 1. If a lower row already starts with $1$ or $-1$, **swap it to the top first ($R_i \\leftrightarrow R_j$)**—you’ll save time and catch far fewer arithmetic slips.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex-01',
        title: 'Solving a 3×3 System via Gaussian Elimination',
        problem: String.raw`$$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$ Solve using Gaussian elimination.`,
        steps: [
          String.raw`Align columns for $x, y, z$ to build the augmented matrix: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right]$.`,
          String.raw`The $(1,1)$ pivot is already $1$. Clear below it via $-2R_1 + R_2 \to R_2$ ($(2-2,\; -1-2,\; 1-2 \mid 3-12) = (0,-3,-1 \mid -9)$) and $-R_1 + R_3 \to R_3$ ($(1-1,\; 2-1,\; -1-1 \mid 2-6) = (0,1,-2 \mid -4)$): $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right]$.`,
          String.raw`Row 3 starts with a clean $1$ in column 2, so swap $R_2 \leftrightarrow R_3$ to avoid fractions: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & -3 & -1 & -9 \end{array}\right]$.`,
          String.raw`Clear the $-3$ below the new pivot via $3R_2 + R_3 \to R_3$; row 3 becomes $(0,\; -3+3(1),\; -1+3(-2) \mid -9+3(-4)) = (0, 0, -7 \mid -21)$: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right]$.`,
          'Scale row 3 by $-\\frac{1}{7}$ ($-\\frac{1}{7}R_3 \\to R_3$) to turn the last pivot into $1$: $\\frac{-21}{-7} = 3$, giving $z = 3$.',
          'Back-substitute bottom-up: row 2 gives $y - 2(3) = -4 \\Rightarrow y = -4 + 6 = 2$; row 1 gives $x + 2 + 3 = 6 \\Rightarrow x = 6 - 5 = 1$.',
        ],
        finalAnswer: '$(x, y, z) = (1, 2, 3)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Determine the consistency of $$\begin{cases} x - 2y + z = 2 \\ 2x - 3y + 3z = 7 \\ 3x - 5y + 4z = 10. \end{cases}$$`,
        steps: [
          String.raw`In the augmented matrix, the $(1,1)$ pivot is already $1$. Clear column 1 below it via $-2R_1 + R_2 \to R_2$ ($(0,\; -3+4,\; 3-2 \mid 7-4) = (0,1,1 \mid 3)$) and $-3R_1 + R_3 \to R_3$ ($(0,\; -5+6,\; 4-3 \mid 10-6) = (0,1,1 \mid 4)$): $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 1 & 1 & 4 \end{array}\right]$.`,
          'Rows 2 and 3 have identical left sides $(0, 1, 1)$ but different constants ($3$ vs. $4$). Applying $-R_2 + R_3 \\to R_3$ turns row 3 into $(0,\\; 1-1,\\; 1-1 \\mid 4-3) = (0, 0, 0 \\mid 1)$.',
          'That row reads $0x + 0y + 0z = 1$, i.e., $0 = 1$ (a contradiction), so the system is inconsistent.',
        ],
        answer: 'The system is **inconsistent**; the solution set is $\\varnothing$.',
      },
    ],
  },
  {
    id: 'ch2-t5',
    chapterId: 'ch2',
    number: '2.5',
    title: 'Homogeneous Linear Systems',
    shortSummary: 'Trivial vs. nontrivial solutions; guarantee when unknowns exceed equations.',
    pdfPages: 'PDF pp. 49–52',
    blocks: [
      {
        type: 'paragraph',
        text: 'When every right-hand constant is set to $0$, every line or plane in the system passes right through the **origin** $(0, 0, \\dots, 0)$. That single fact gives homogeneous systems a special name and an unbeatable guarantee.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Homogeneous System',
        body: [
          'A system $A\\mathbf{x} = \\mathbf{0}$ where every right-hand side is zero is **homogeneous**. Plugging in $\\mathbf{x} = \\mathbf{0}$ always produces $0 = 0$; this is called the **trivial solution**. Any solution with at least one nonzero component is a **nontrivial solution**.',
          'Because the origin always works, a homogeneous system is **never inconsistent**.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Handy shortcut:** The rightmost column of $[A \\mid \\mathbf{0}]$ is all zeros, and no elementary row operation can turn zeros into nonzero numbers. You can simply row-reduce the coefficient matrix $A$ by itself (keeping in mind the right-hand side stays $0$).',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Guarantee of Nontrivial Solutions (n > m)',
        body: [
          'If a homogeneous system has **more unknowns than equations** ($n > m$), it necessarily has infinitely many (nontrivial) solutions.',
          '**Why?** A matrix with $m$ rows can hold at most $m$ pivots. Since there are $n > m$ variable columns, at least $n - m \\ge 1$ columns are guaranteed to lack a pivot—turning them into **free variables** that automatically generate infinitely many solutions.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`2x - y = 0 \quad (m=1,\; n=2) \;\Longrightarrow\; y = 2x \;\Longrightarrow\; \mathbf{x} = t(1, 2), \; t \in \mathbb{R}`,
        caption: 'Setting $t = 0$ gives the trivial solution $(0,0)$ and $t = 1$ gives $(1,2)$—the solution set is an entire line through the origin.',
      },
      {
        type: 'list',
        items: [
          '**Trivial solution only:** The solution set is just the single origin point $\\{\\mathbf{0}\\}$.',
          '**1 free variable:** A line passing through the origin.',
          '**2 free variables:** A plane passing through the origin.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Common Pitfall: Don’t Reverse the Theorem',
        body: [
          'The condition $n > m$ **guarantees** infinitely many solutions, but the converse is false! Even when $n \\le m$, dependent equations can still produce infinitely many solutions—for example, $x + y = 0$ and $2x + 2y = 0$ has $n = m = 2$, yet $\\mathbf{x} = t(-1, 1)$ gives infinitely many solutions.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex-01',
        title: 'Solving a Homogeneous System with Infinite Solutions',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 = 0 \\ 2x_1 + 3x_2 + x_3 = 0 \end{cases}$$ Find the general solution.`,
        steps: [
          String.raw`Since unknowns ($n = 3$) exceed equations ($m = 2$), the theorem guarantees infinitely many nontrivial solutions. Form $[A \mid \mathbf{0}]$.`,
          String.raw`Clear below the $(1,1)$ pivot via $-2R_1 + R_2 \to R_2$; row 2 becomes $(2-2,\; 3-4,\; 1-(-2) \mid 0) = (0, -1, 3 \mid 0)$: $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\ 0 & -1 & 3 & 0 \end{array}\right]$.`,
          String.raw`Scale row 2 by $-1$ ($-R_2 \to R_2$) to make its pivot $+1$: $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\ 0 & 1 & -3 & 0 \end{array}\right]$. Then clear the $2$ above it via $-2R_2 + R_1 \to R_1$ ($(1,\; 2-2,\; -1-2(-3) \mid 0) = (1, 0, 5 \mid 0)$): $\left[\begin{array}{ccc|c} 1 & 0 & 5 & 0 \\ 0 & 1 & -3 & 0 \end{array}\right]$.`,
          'Column 3 lacks a pivot, so let $x_3 = t \\in \\mathbb{R}$ be free. Reading the rows gives $x_1 + 5t = 0 \\Rightarrow x_1 = -5t$ and $x_2 - 3t = 0 \\Rightarrow x_2 = 3t$.',
        ],
        finalAnswer: String.raw`$\mathbf{x} = t(-5, 3, 1)$, $t \in \mathbb{R}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Does $$\begin{cases} 3x - y = 0 \\ 2x + 5y = 0 \end{cases}$$ have only the trivial solution or infinitely many solutions?`,
        steps: [
          'Here $m = n = 2$, so the $n > m$ guarantee does not apply; check whether the two rows are proportional.',
          'Compute $ad - bc = 3(5) - (-1)(2) = 15 + 2 = 17 \\ne 0$, so the coefficient matrix is invertible (the two lines have distinct slopes).',
          'Two non-parallel lines through the origin meet only at $(0, 0)$, so there is only the trivial solution.',
        ],
        answer: 'Only the trivial solution: $(x, y) = (0, 0)$.',
      },
    ],
  },
  {
    id: 'ch2-t6',
    chapterId: 'ch2',
    number: '2.6',
    title: 'Elementary Matrices and Matrix Inverses',
    shortSummary: 'Encoding row operations as matrices and finding A⁻¹ via Gauss-Jordan.',
    pdfPages: 'PDF pp. 52–59',
    blocks: [
      {
        type: 'paragraph',
        text: 'The big idea of this section fits in one sentence: **every elementary row operation is secretly a left-multiplication by a special matrix.** Once you see that, the Gauss-Jordan inversion method $[A \\mid I_n] \\to [I_n \\mid A^{-1}]$ stops feeling like magic and makes complete sense.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Elementary Matrix',
        body: [
          'A matrix obtained by applying **exactly one** elementary row operation to the identity matrix $I_n$ is called an **elementary matrix**.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`E = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}, \; A = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix} \;\Longrightarrow\; EA = \begin{bmatrix} 2 & 1 \\ 3(2)-1 & 3(1)+4 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 5 & 7 \end{bmatrix}`,
        caption: String.raw`$E$ came from applying $R_2 + 3R_1 \to R_2$ to $I_2$. Computing $EA$ performs the exact same row operation on $A$!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Action and Inverses of Elementary Matrices',
        body: [
          'Multiplying $A$ on the **left** by an elementary matrix $E$ ($EA$) performs the same row operation on $A$ that produced $E$ from $I_n$. Every elementary matrix is invertible, and its inverse is an elementary matrix of the same type that reverses the operation:',
          '- Swap ($R_i \\leftrightarrow R_j$) $\\longleftrightarrow$ swap the same rows back ($E^{-1} = E$).',
          '- Scale ($kR_i \\to R_i$, $k \\ne 0$) $\\longleftrightarrow$ scale by the reciprocal ($\\frac{1}{k}R_i \\to R_i$).',
          '- Row addition ($kR_i + R_j \\to R_j$) $\\longleftrightarrow$ subtract the same multiple ($-kR_i + R_j \\to R_j$).',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Equivalent Conditions for Invertibility',
        body: [
          'For an $n \\times n$ square matrix $A$, the following statements are equivalent (if one holds, all four hold):',
          '1. $A$ is invertible (regular).',
          '2. $A$ is row equivalent to $I_n$ ($\\operatorname{RREF}(A) = I_n$).',
          '3. $A$ can be written as a product of elementary matrices.',
          '4. $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution.',
        ],
      },
      {
        type: 'heading',
        text: 'Why Does [A | Iₙ] → [Iₙ | A⁻¹] Work?',
      },
      {
        type: 'paragraph',
        text: 'Suppose row operations $E_1, E_2, \\dots, E_k$ transform $A$ into $I_n$. That means $(E_k \\cdots E_2 E_1) A = I_n$, so the combined matrix $E_k \\cdots E_2 E_1$ **is** $A^{-1}$! Performing that exact same sequence on the right half $I_n$ automatically computes $(E_k \\cdots E_2 E_1) I_n = A^{-1}$.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Finding A⁻¹ via Gauss-Jordan',
        body: [
          '1. Build the block matrix $[A \\mid I_n]$.',
          '2. Apply row operations until the left half becomes $I_n$; the right half simultaneously becomes $A^{-1}$: $[A \\mid I_n] \\sim [I_n \\mid A^{-1}]$.',
          '3. **Warning:** If a zero row appears on the left, it can never become $I_n$, so $A$ is singular (no inverse). Also remember to multiply $E$ on the **left** ($EA$); right-multiplication ($AE$) performs column operations instead.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t6-ex-01',
        title: 'Finding a 3×3 Inverse via Gauss-Jordan',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$ Compute $A^{-1}$ using $[A \mid I_3]$.`,
        steps: [
          String.raw`Form the block matrix $[A \mid I_3]$. Because the left block is already upper triangular with $1$s on the diagonal, we only need to eliminate **upward**: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`Clear $(2,3)$ via $-R_3 + R_2 \to R_2$; left row 2 becomes $(0, 1, 1-1) = (0, 1, 0)$ and right row 2 becomes $(0-0,\; 1-0,\; 0-1) = (0, 1, -1)$: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`Clear $(1,2)$ via $-R_2 + R_1 \to R_1$; left row 1 becomes $(1, 1-1, 0) = (1, 0, 0)$ and right row 1 becomes $(1-0,\; 0-1,\; 0-(-1)) = (1, -1, 1)$: $\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 1 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          'Now that the left block is $I_3$, the right block is directly $A^{-1}$.',
        ],
        finalAnswer: String.raw`$A^{-1} = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Describe the row operation encoded by $$E = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -4 & 0 & 1 \end{bmatrix}$$ and write $E^{-1}$.`,
        steps: [
          'Compare $E$ to $I_3$: rows 1 and 2 are unchanged, while row 3 has $-4$ in column 1—so $E$ was obtained from $I_3$ by $-4R_1 + R_3 \\to R_3$.',
          'By the elementary matrix property, left-multiplying $EA$ performs the exact same row operation on $A$ (adds $-4$ times row 1 to row 3).',
          String.raw`The inverse operation is $4R_1 + R_3 \to R_3$; applying it to $I_3$ yields $E^{-1}$ (simply flip $-4$ to $+4$): $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`Adds $-4$ times row 1 to row 3; $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch2-t7',
    chapterId: 'ch2',
    number: '2.7',
    title: 'Solving Systems Using Matrix Inverses',
    shortSummary: 'Solving Ax = b via x = A⁻¹b for invertible square systems.',
    pdfPages: 'PDF pp. 60–61',
    blocks: [
      {
        type: 'paragraph',
        text: 'In ordinary algebra, solving $5x = 15$ takes one step: multiply both sides by $5^{-1}$ to get $x = 5^{-1} \\cdot 15 = 3$. Whenever the coefficient matrix $A$ is square and invertible, $A\\mathbf{x} = \\mathbf{b}$ follows the exact same move.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Unique Solution Formula',
        body: [
          'If $A$ is an invertible $n \\times n$ matrix, then for every $\\mathbf{b} \\in \\mathbb{R}^n$, the system $A\\mathbf{x} = \\mathbf{b}$ has a **unique solution**. Left-multiplying both sides by $A^{-1}$ gives $A^{-1}(A\\mathbf{x}) = I_n \\mathbf{x} = \\mathbf{x}$:',
          'Note: Order matters—never write $\\mathbf{b}A^{-1}$ (even the dimensions fail to match).',
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{b} \implies \mathbf{x} = A^{-1}\mathbf{b}`,
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} \Rightarrow A^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} \quad\Longrightarrow\quad \mathbf{b}_1 = \begin{bmatrix} 5 \\ 3 \end{bmatrix} \Rightarrow \mathbf{x}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad \mathbf{b}_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \Rightarrow \mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}`,
        caption: '$A^{-1}$ is computed only **once**; then each new right-hand side takes just a single quick matrix-vector product.',
      },
      {
        type: 'table',
        headers: ['Situation', 'Best Method', 'Why?'],
        rows: [
          ['One system with a single $\\mathbf{b}$', 'Gaussian elimination', 'Computing $A^{-1}$ takes more work than solving once.'],
          ['Same $A$, many different $\\mathbf{b}_1, \\mathbf{b}_2, \\dots$', '$A^{-1}$ (or $LU$)', 'Invert $A$ once, then multiply for each new $\\mathbf{b}$.'],
          ['Non-square ($m \\ne n$) or singular $A$', 'Gauss / Gauss-Jordan', '$A^{-1}$ does not exist, so this formula cannot apply.'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'When This Method Fails',
        body: [
          'If $A$ is non-square or singular ($ad - bc = 0$, or a zero row appears during inversion), $A^{-1}$ does not exist. **Important trap:** A singular matrix does **not** automatically mean "no solution"—the system could have either **no solution** or **infinitely many solutions**. Switch to Gaussian elimination to find out which.',
        ],
      },
      {
        type: 'list',
        items: [
          '1. Write the system as $A\\mathbf{x} = \\mathbf{b}$ and check that $A$ is square.',
          '2. Compute $A^{-1}$ (short formula for $2 \\times 2$, or $[A \\mid I_n]$ for larger matrices).',
          '3. Multiply on the **left** to obtain $\\mathbf{x} = A^{-1}\\mathbf{b}$.',
          '4. Plug $\\mathbf{x}$ back into the original equations for a quick sanity check.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t7-ex-01',
        title: 'Solving a 2×2 System with A⁻¹',
        problem: String.raw`$$\begin{cases} 5x + 3y = 11 \\ 3x + 2y = 7 \end{cases}$$ Solve using $A^{-1}$.`,
        steps: [
          String.raw`Rewrite the system in matrix form $A\mathbf{x} = \mathbf{b}$: $A = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 11 \\ 7 \end{bmatrix}$.`,
          String.raw`Check invertibility: $ad - bc = 5(2) - 3(3) = 10 - 9 = 1 \ne 0$. Apply the $2 \times 2$ inverse formula (swap diagonal, negate off-diagonal, divide by $1$): $A^{-1} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$.`,
          String.raw`Multiply on the **left** using $\mathbf{x} = A^{-1}\mathbf{b}$: $x = 2(11) + (-3)(7) = 22 - 21 = 1$ and $y = (-3)(11) + 5(7) = -33 + 35 = 2 \Rightarrow \mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
        ],
        finalAnswer: '$(x, y) = (1, 2)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t7-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Using the same method, solve $\begin{cases} 4x - y = 5 \\ -3x + y = -3 \end{cases}$.`,
        steps: [
          String.raw`Write $A = \begin{bmatrix} 4 & -1 \\ -3 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 5 \\ -3 \end{bmatrix}$. Check $ad - bc = 4(1) - (-1)(-3) = 4 - 3 = 1 \ne 0$.`,
          String.raw`Apply the $2 \times 2$ inverse formula—swap $(4,1 \to 1,4)$ and negate $(-1,-3 \to 1,3)$: $A^{-1} = \begin{bmatrix} 1 & 1 \\ 3 & 4 \end{bmatrix}$.`,
          String.raw`Compute $\mathbf{x} = A^{-1}\mathbf{b}$: $x = 1(5) + 1(-3) = 5 - 3 = 2$ and $y = 3(5) + 4(-3) = 15 - 12 = 3 \Rightarrow \mathbf{x} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.`,
        ],
        answer: '$(x, y) = (2, 3)$.',
      },
    ],
  },
  {
    id: 'ch2-t8',
    chapterId: 'ch2',
    number: '2.8',
    title: 'LU Factorization Method',
    shortSummary: 'Factoring A = LU, constructing L and U, and solving systems in two stages.',
    pdfPages: 'PDF pp. 62–73',
    blocks: [
      {
        type: 'paragraph',
        text: 'Placed after the Chapter 2 summary (p. 61) in the source PDF, **LU factorization** saves you from repeating expensive Gaussian elimination whenever $\\mathbf{b}$ changes for the same matrix $A$. You record the elimination steps **once** inside $L$ and keep the upper-triangular staircase in $U$; every new $\\mathbf{b}$ then needs only two super-fast triangular solves.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'LU Factorization',
        body: [
          'A square matrix $A$ has an **LU factorization** if it can be written as $A = LU$, where $L$ is a **lower triangular matrix** and $U$ is an **upper triangular matrix**. In the standard (Doolittle) convention, all diagonal entries of $L$ equal $1$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Existence Condition for A = LU',
        body: [
          'If a square matrix $A$ can be reduced to an upper triangular row-echelon matrix $U$ **without swapping any two rows (no row interchanges)**—using only operations $R_j - m_{ji} R_i \\to R_j$—then $A = LU$ exists.',
          'Here $U$ is the resulting upper triangular matrix, and $L$ is the unit lower triangular matrix whose subdiagonal entry $l_{ji}$ equals the exact **multiplier $m_{ji}$** used to eliminate row $j$ with row $i$ (arising from the inverses of those elementary operations).',
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Source PDF Clarification (p. 62)',
        body: [
          'The theorem on page 62 of the source notes phrases the condition ambiguously as "without changing any row" (also duplicating a word). The precise mathematical requirement is **"without swapping any two rows (no row interchanges)"**. When row swaps are needed, one uses $PA = LU$ (permuted LU factorization).',
        ],
      },
      {
        type: 'heading',
        text: 'Mini 2×2 LU Walk-Through',
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 3 & 2 \\ 9 & 8 \end{bmatrix} \xrightarrow{R_2 - \mathbf{3}R_1 \to R_2} U = \begin{bmatrix} 3 & 2 \\ 0 & 2 \end{bmatrix}, \quad L = \begin{bmatrix} 1 & 0 \\ \mathbf{3} & 1 \end{bmatrix} \quad (\text{Check: } LU = A)`,
        caption: String.raw`For $\mathbf{b} = \begin{bmatrix} 7 \\ 25 \end{bmatrix}$: first solve $L\mathbf{y} = \mathbf{b}$ to get $y_1 = 7,\; 3(7)+y_2 = 25 \Rightarrow y_2 = 4$; then solve $U\mathbf{x} = \mathbf{y}$ to get $2x_2 = 4 \Rightarrow x_2 = 2,\; 3x_1+2(2) = 7 \Rightarrow x_1 = 1$.`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Two-Stage Solution Algorithm',
        body: [
          'From $LU\\mathbf{x} = \\mathbf{b}$, set $\\mathbf{y} = U\\mathbf{x}$:',
          '1. **Forward substitution (top-down):** Solve the lower triangular system $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$.',
          '2. **Back substitution (bottom-up):** Solve the upper triangular system $U\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$.',
          '**Uniqueness note:** A general $A = LU$ factorization is **not unique** (any invertible diagonal scaling $D$ gives $A = (LD)(D^{-1}U)$). Fixing the diagonal of $L$ to all $1$s (Doolittle) or the diagonal of $U$ to all $1$s (Crout) makes the factorization **unique** when it exists.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'The #1 Sign Trap & 5-Second Check',
        body: [
          'The most common mistake is writing $-m_{ji}$ instead of $+m_{ji}$ inside $L$. Always phrase your row step as **$R_j - m_{ji} R_i \\to R_j$**: for instance, $R_2 + 2R_1 \\to R_2$ means $R_2 - (-2)R_1$, so **$-2$** drops into entry $(2,1)$ of $L$. When finished, multiply $LU$ back together to confirm it equals $A$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t8-ex-01',
        title: 'LU Factorization and Two-Stage Solve',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 4 \\ 16 \end{bmatrix}$$ Find $A = LU$ and solve $A\mathbf{x} = \mathbf{b}$ in two stages.`,
        steps: [
          String.raw`Using pivot $2$ in row 1 to eliminate $6$ in row 2 gives multiplier $m_{21} = \frac{6}{2} = 3$. Apply $R_2 - 3R_1 \to R_2$: row 2 becomes $(6 - 3(2),\; 5 - 3(1)) = (0, 2)$, giving $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$.`,
          String.raw`Place $+m_{21} = 3$ into entry $(2,1)$ of the unit lower triangular matrix $L$: $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. Check: $LU = \begin{bmatrix} 1(2)+0 & 1(1)+0 \\ 3(2)+0 & 3(1)+1(2) \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix} = A$.`,
          'Stage 1 — forward substitution ($L\\mathbf{y} = \\mathbf{b}$): row 1 gives $1\\cdot y_1 = 4 \\Rightarrow y_1 = 4$. Substitute into row 2: $3(4) + 1\\cdot y_2 = 16 \\Rightarrow 12 + y_2 = 16 \\Rightarrow y_2 = 4$.',
          'Stage 2 — back substitution ($U\\mathbf{x} = \\mathbf{y}$): row 2 gives $2x_2 = 4 \\Rightarrow x_2 = 2$. Substitute into row 1: $2x_1 + 1(2) = 4 \\Rightarrow 2x_1 = 2 \\Rightarrow x_1 = 1$.',
        ],
        finalAnswer: String.raw`$L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t8-try-01',
        difficulty: 'İleri',
        prompt: String.raw`Find the $A = LU$ factorization (with unit diagonal $L$) of $$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 0 \\ -1 & 0 & 4 \end{bmatrix}.$$`,
        steps: [
          'Work down column 1 using pivot $a_{11} = 1$. Multipliers: $m_{21} = \\frac{2}{1} = 2$ ($R_2 - 2R_1 \\to R_2$) and $m_{31} = \\frac{-1}{1} = -1$ ($R_3 - (-1)R_1 \\to R_3$, i.e., $R_3 + R_1$).',
          String.raw`Row 2 becomes $(2-2,\; 5-4,\; 0-2) = (0, 1, -2)$ and row 3 becomes $(-1+1,\; 0+2,\; 4+1) = (0, 2, 5)$: $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 2 & 5 \end{bmatrix}$.`,
          String.raw`In column 2 the pivot is $1$; eliminate the $2$ below it using $m_{32} = \frac{2}{1} = 2$ ($R_3 - 2R_2 \to R_3$). Row 3 becomes $(0,\; 2-2(1),\; 5-2(-2)) = (0, 0, 9)$, completing $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
          String.raw`Assemble unit lower triangular $L$ by placing $m_{21} = 2$, $m_{31} = -1$, and $m_{32} = 2$ in entries $(2,1), (3,1), (3,2)$ (watch the negative sign of $m_{31}$!): $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
      },
    ],
  },
];
