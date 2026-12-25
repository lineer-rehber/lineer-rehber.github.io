import type { TopicContent } from '../../../types/curriculum';

export const CH02A_TOPICS_EN: TopicContent[] = [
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
        text: String.raw`Calling an equation linear is directly geometric: the set of points satisfying it never bends or curves. In two dimensions ($\mathbb{R}^2$) it traces a straight line, in three dimensions ($\mathbb{R}^3$) a flat plane, and in higher dimensions a flat hyperplane. The algebraic definition is simply the exact restriction that guarantees this flatness.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Equation',
        body: [
          String.raw`An equation that can be arranged into the form below—where $x_1, x_2, \dots, x_n$ are unknowns and $a_1, a_2, \dots, a_n, b$ are real constants—is called a linear equation. Every unknown must stand alone to the first power, multiplied only by a fixed real coefficient.`,
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b`,
      },
      {
        type: 'heading',
        text: String.raw`What Breaks Linearity—and What Doesn’t`,
      },
      {
        type: 'table',
        headers: ['Type of Term', 'Example', 'Status', 'Reason'],
        rows: [
          [
            String.raw`Roots, $\pi$, or trig in coefficients`,
            String.raw`$\cos(60^\circ)x - \sqrt{7}y + \pi z = 3$`,
            'Linear',
            String.raw`$\cos(60^\circ) = \frac{1}{2}$, $-\sqrt{7}$, and $\pi$ are fixed real numbers; the unknowns stay outside to the power $1$.`,
          ],
          [
            'Powers or roots of unknowns',
            String.raw`$x^2 + 3y = 1$ or $\sqrt{x} - y = 2$`,
            'Nonlinear',
            String.raw`The exponent on the unknown is $2$ or $\frac{1}{2}$, not $1$, so the graph curves.`,
          ],
          [
            'Products or reciprocals of unknowns',
            String.raw`$xy + z = 4$ or $\frac{1}{x} + y = 5$`,
            'Nonlinear',
            String.raw`$xy$ has combined degree $2$, and $\frac{1}{x} = x^{-1}$ has exponent $-1$.`,
          ],
          [
            'Unknowns inside special functions',
            String.raw`$\sin x + 2y = 0$ or $e^x - y = 1$`,
            'Nonlinear',
            'The unknown is the argument of a nonlinear (trigonometric, exponential, logarithmic) function.',
          ],
        ],
        caption: String.raw`When testing linearity, ignore how complicated the constant coefficients look—check where the unknowns sit and what powers they carry.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Homogeneous vs. Nonhomogeneous Linear Equation',
        body: [
          String.raw`When the right-hand constant is $b = 0$, the equation is called homogeneous; when $b \ne 0$, it is called nonhomogeneous.`,
          String.raw`Geometrically, $b = 0$ forces the line or plane to pass through the origin $(0, 0, \dots, 0)$, because setting every unknown to $0$ automatically makes the left-hand side equal to $0$.`,
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = 0 \qquad (\text{homogeneous})`,
      },
      {
        type: 'heading',
        text: String.raw`Solution Sets, Free Parameters, and Degenerate Cases`,
      },
      {
        type: 'paragraph',
        text: String.raw`If substituting $x_1 = s_1, x_2 = s_2, \dots, x_n = s_n$ satisfies the equation, then the ordered $n$-tuple $(s_1, s_2, \dots, s_n)$ is a solution, and the collection of all solutions is the solution set. When a single equation has $n$ unknowns and at least one nonzero coefficient, we have only one constraint linking the variables. That leaves $n - 1$ unknowns free to take arbitrary real values (parameters such as $s, t \in \mathbb{R}$), and the remaining unknown (one with a nonzero coefficient) is solved in terms of them.`,
      },
      {
        type: 'formula',
        latex: String.raw`x + 2y = 6 \;\xrightarrow{\;y = t\;}\; x = 6 - 2t \;\Longrightarrow\; \{(6 - 2t,\; t) \mid t \in \mathbb{R}\}`,
        caption: String.raw`Setting $t = 0$ gives $(6,0)$, $t = 1$ gives $(4,1)$, and $t = 3$ gives $(0,3)$; every $t \in \mathbb{R}$ produces another point on the same line.`,
      },
      {
        type: 'table',
        headers: ['Form', 'Condition', 'Solution Set', 'Free Parameters'],
        rows: [
          [
            String.raw`$a_1 x_1 + \cdots + a_n x_n = b$`,
            String.raw`At least one $a_i \ne 0$`,
            'Infinitely many solutions (hyperplane)',
            String.raw`$n - 1$ (if $n = 1$, unique solution $x_1 = b/a_1$)`,
          ],
          [
            String.raw`$0x_1 + \cdots + 0x_n = 0$`,
            String.raw`All $a_i = 0$ and $b = 0$`,
            String.raw`All of $\mathbb{R}^n$`,
            String.raw`$n$ (every unknown is free)`,
          ],
          [
            String.raw`$0x_1 + \cdots + 0x_n = b$`,
            String.raw`All $a_i = 0$ and $b \ne 0$`,
            String.raw`Empty set $\varnothing$`,
            'No solution (nothing satisfies $0 = b$)',
          ],
        ],
        caption: String.raw`Standard definitions assume not all coefficients vanish at once, yet the last two rows appear constantly in parameter problems and row reduction.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Steps for Writing a Parametric Solution',
        body: [
          String.raw`1. Pick a variable with a nonzero coefficient that is easiest to divide by (preferably $1$ or $-1$).`,
          String.raw`2. Assign distinct real parameters ($s, t, r \in \mathbb{R}$) to the remaining $n - 1$ unknowns.`,
          String.raw`3. Solve for the chosen variable in terms of those parameters and write the ordered $n$-tuple $(x_1, \dots, x_n)$ with the parameter domain explicitly stated.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Confusion: Constants vs. Variables',
        body: [
          String.raw`Terms like $\sqrt{5}y$, $e^2 x$, $\ln(3)z$, and $\sin(30^\circ)$ are completely linear. Linearity breaks only in expressions such as $\sqrt{y}$, $e^x$, $\ln(z)$, and $\sin(x)$, where the unknown itself sits inside a function or exponent. Likewise, remember to state $t \in \mathbb{R}$ when presenting a parametric solution set.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Because a single linear equation imposes only one restriction, it cannot pin down a unique point once $n \ge 2$; its solutions fill out a line or plane. To locate a specific intersection—or to see whether restrictions contradict one another—we consider several linear equations simultaneously. That brings us directly to systems of linear equations in the next section.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex-01',
        title: 'Checking Linearity and Homogeneity',
        problem: String.raw`Determine whether each equation is linear, and classify each linear equation as homogeneous or nonhomogeneous:
(a) $3x - \sqrt{5}y + \pi z = 4$
(b) $2x + xy - z = 1$
(c) $x_1 - 2x_2 = \sin(30^\circ)$
(d) $\sqrt{x_1} + 3x_2 - x_3 = 0$
(e) $e^2 x - \ln(5)y = 0$`,
        steps: [
          String.raw`Compare each equation against the standard form $a_1 x_1 + \cdots + a_n x_n = b$, checking that every unknown appears alone to the first power with a fixed real coefficient.`,
          String.raw`(a) $3, -\sqrt{5}, \pi$, and $4$ are real constants, and $x, y, z$ each have power $1$. Since the right-hand side is $4 \ne 0$, it is linear and nonhomogeneous.`,
          String.raw`(b) The term $xy$ multiplies two unknowns together (combined degree $2$), so it cannot be placed in standard form. It is nonlinear.`,
          String.raw`(c) $\sin(30^\circ) = \frac{1}{2}$ contains no unknown—it is simply a constant; $x_1$ and $x_2$ have power $1$. Since $\frac{1}{2} \ne 0$, it is linear and nonhomogeneous.`,
          String.raw`(d) In $\sqrt{x_1} = x_1^{1/2}$, the unknown has exponent $\frac{1}{2} \ne 1$, so the equation is nonlinear.`,
          String.raw`(e) $e^2$ and $-\ln(5)$ are real constants, $x$ and $y$ have power $1$, and the right-hand side is $0$. It is linear and homogeneous.`,
        ],
        finalAnswer: String.raw`(a) and (c) linear (nonhomogeneous); (e) linear (homogeneous); (b) and (d) nonlinear.`,
      },
      {
        id: 'ch2-t1-ex-02',
        title: 'Parametric Solution Set and Verification',
        problem: String.raw`Write the solution set of $4x_1 - 2x_2 + 6x_3 = 10$ in parametric form. Check two concrete solutions by substitution, and show an equivalent fraction-free parameterization of the same plane.`,
        steps: [
          String.raw`This is a single non-degenerate equation in $n = 3$ unknowns, so we need $n - 1 = 2$ free parameters. First set $x_2 = s$ and $x_3 = t$ ($s, t \in \mathbb{R}$).`,
          String.raw`Isolate $4x_1$: $4x_1 = 10 + 2s - 6t$. Dividing every term by $4$ gives $x_1 = \frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t$.`,
          String.raw`The solution set is $\left\{\left(\frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$. General check: $4\left(\frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t\right) - 2s + 6t = 10 + 2s - 6t - 2s + 6t = 10$.`,
          String.raw`Concrete check: $s = 1, t = 0$ yields $(3, 1, 0)$, giving $4(3) - 2(1) + 6(0) = 10$. Setting $s = 0, t = 1$ yields $(1, 0, 1)$, giving $4(1) - 2(0) + 6(1) = 10$.`,
          String.raw`To avoid fractions, solve for $x_2$ (whose coefficient $-2$ divides every term cleanly): with $x_1 = u, x_3 = v$ ($u, v \in \mathbb{R}$), $2x_2 = 4u + 6v - 10 \Rightarrow x_2 = 2u + 3v - 5$. This describes the exact same plane as $\{(u,\; 2u + 3v - 5,\; v) \mid u, v \in \mathbb{R}\}$ (for instance, $u = 3, v = 0$ again gives $(3, 1, 0)$).`,
        ],
        finalAnswer: String.raw`$\left\{\left(\frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$ (equivalent fraction-free form: $\{(u,\; 2u + 3v - 5,\; v) \mid u, v \in \mathbb{R}\}$).`,
      },
      {
        id: 'ch2-t1-ex-03',
        title: 'Parameter-Dependent Degenerate Equation',
        problem: String.raw`Analyze the solution set of $(a^2 - 4)x + (a - 2)y = a - 2$ for every real value of the parameter $a \in \mathbb{R}$.`,
        steps: [
          String.raw`Special cases arise where variable coefficients vanish. Factoring $a^2 - 4 = (a - 2)(a + 2)$ identifies the critical values $a = 2$ and $a = -2$.`,
          String.raw`For $a = 2$, the equation becomes $0x + 0y = 0$. Every ordered pair $(x, y) \in \mathbb{R}^2$ satisfies it, so the solution set is all of $\mathbb{R}^2$ ($2$ free parameters).`,
          String.raw`For $a = -2$, the equation becomes $0x - 4y = -4$, i.e., $y = 1$. With $x = t \in \mathbb{R}$ free, the solution set is the horizontal line $\{(t, 1) \mid t \in \mathbb{R}\}$. Check: $0(t) - 4(1) = -4$.`,
          String.raw`For $a \ne \pm 2$, we have $a - 2 \ne 0$, so we may divide both sides by $(a - 2)$ to get $(a + 2)x + y = 1$. Letting $x = t \in \mathbb{R}$ gives $y = 1 - (a + 2)t$. Check: $(a^2 - 4)t + (a - 2)(1 - (a + 2)t) = a - 2$.`,
        ],
        finalAnswer: String.raw`$a = 2$: $\mathbb{R}^2$; $a = -2$: $\{(t, 1) \mid t \in \mathbb{R}\}$; $a \ne \pm 2$: $\{(t,\; 1 - (a + 2)t) \mid t \in \mathbb{R}\}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Write the solution set of $2x - y + 3z = 6$ using free parameters $y = s$ and $z = t$ ($s, t \in \mathbb{R}$), and verify your formula by substitution.`,
        hint: String.raw`Substitute $y = s$ and $z = t$, then isolate $x$.`,
        steps: [
          String.raw`Substitute the free parameters into the equation: $2x - s + 3t = 6$.`,
          String.raw`Move parameter terms to the right-hand side: $2x = 6 + s - 3t$.`,
          String.raw`Divide every term by $2$: $x = 3 + \frac{1}{2}s - \frac{3}{2}t$.`,
          String.raw`Verify: $2\left(3 + \frac{1}{2}s - \frac{3}{2}t\right) - s + 3t = 6 + s - 3t - s + 3t = 6$.`,
        ],
        answer: String.raw`$\left\{\left(3 + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$.`,
      },
      {
        id: 'ch2-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Classify each equation as linear or nonlinear, and note whether each linear equation is homogeneous:
(a) $x_1 + \frac{1}{3}x_2 - \cos\left(\frac{\pi}{4}\right)x_3 = 0$
(b) $2x - 3y^{-1} = 4$
(c) $\ln(2)x + 5y = 7$
(d) $x + 2\sin(y) = 0$`,
        steps: [
          String.raw`(a) $\frac{1}{3}$ and $-\cos(\frac{\pi}{4}) = -\frac{\sqrt{2}}{2}$ are real constants, every unknown has power $1$, and the right-hand side is $0$. Linear and homogeneous.`,
          String.raw`(b) $y^{-1} = \frac{1}{y}$ puts an unknown to the power $-1 \ne 1$, so it is nonlinear.`,
          String.raw`(c) $\ln(2)$ is a real constant, $x$ and $y$ have power $1$, and the right-hand side is $7 \ne 0$. Linear and nonhomogeneous.`,
          String.raw`(d) The unknown $y$ sits inside the nonlinear function $\sin$, so it is nonlinear.`,
        ],
        answer: String.raw`(a) linear (homogeneous); (c) linear (nonhomogeneous); (b) and (d) nonlinear.`,
      },
      {
        id: 'ch2-t1-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Analyze $0x_1 + (k - 3)x_2 = k^2 - 9$ for all $k \in \mathbb{R}$. Can this equation ever be inconsistent (no solution)?`,
        hint: String.raw`Check what happens to the right-hand side at the unique value of $k$ that makes both coefficients zero.`,
        steps: [
          String.raw`The coefficient of $x_1$ is already $0$ for every $k$. The only value making the coefficient of $x_2$ vanish is $k = 3$.`,
          String.raw`At $k = 3$, the right-hand side becomes $3^2 - 9 = 0$, so the equation reduces to $0x_1 + 0x_2 = 0$, whose solution set is all of $\mathbb{R}^2$.`,
          String.raw`For $k \ne 3$, divide by $(k - 3) \ne 0$: $x_2 = \frac{k^2 - 9}{k - 3} = k + 3$. With $x_1 = t \in \mathbb{R}$ free, the solution set is $\{(t,\; k + 3) \mid t \in \mathbb{R}\}$. Check: $0(t) + (k - 3)(k + 3) = k^2 - 9$.`,
          String.raw`Inconsistency ($0 = b \ne 0$) requires all coefficients to vanish while the right-hand side stays nonzero. Because $k - 3 = 0$ also forces $k^2 - 9 = 0$, the equation can never be inconsistent.`,
        ],
        answer: String.raw`$k = 3$: $\mathbb{R}^2$; $k \ne 3$: $\{(t,\; k + 3) \mid t \in \mathbb{R}\}$; it is never inconsistent for any $k \in \mathbb{R}$.`,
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
        text: String.raw`A system of linear equations asks for all points that satisfy several linear equations in the same unknowns $x_1, x_2, \dots, x_n$ simultaneously. Since each equation describes a flat line, plane, or hyperplane, solving the system means finding the exact intersection shared by all of them.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear System in Matrix Form (A x = b)',
        body: [
          String.raw`Packing the coefficients of $m$ equations in $n$ unknowns into an $m \times n$ matrix $A$, the unknowns into an $n \times 1$ column vector $\mathbf{x}$, and the right-hand constants into an $m \times 1$ column vector $\mathbf{b}$ turns the whole system into one compact matrix equation. If $\mathbf{b} = \mathbf{0}$, the system is homogeneous; otherwise it is nonhomogeneous.`,
        ],
        latex: String.raw`\begin{cases} a_{11}x_1 + \cdots + a_{1n}x_n = b_1 \\ \vdots \\ a_{m1}x_1 + \cdots + a_{mn}x_n = b_m \end{cases} \;\Longleftrightarrow\; \underbrace{\begin{bmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{m1} & \cdots & a_{mn} \end{bmatrix}}_{A}\underbrace{\begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix}}_{\mathbf{x}} = \underbrace{\begin{bmatrix} b_1 \\ \vdots \\ b_m \end{bmatrix}}_{\mathbf{b}}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Consistent vs. Inconsistent Systems',
        body: [
          String.raw`A linear system is called consistent if it has at least one solution. If no $n$-tuple satisfies every equation simultaneously (the solution set is $\varnothing$), the system is called inconsistent.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'The Three Possible Solution Outcomes (0, 1, or Infinite)',
        body: [
          String.raw`Every linear system over the real numbers satisfies exactly one of the following three statements:`,
          String.raw`1. It has a unique solution (consistent).`,
          String.raw`2. It has infinitely many solutions (consistent).`,
          String.raw`3. It has no solution (inconsistent).`,
          String.raw`A linear system can never have exactly $2$, $3$, or $100$ solutions.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`The algebraic proof takes one line. Suppose $\mathbf{x}_1$ and $\mathbf{x}_2$ are two distinct solutions of $A\mathbf{x} = \mathbf{b}$, so $A\mathbf{x}_1 = \mathbf{b}$ and $A\mathbf{x}_2 = \mathbf{b}$. Then for every real number $t \in \mathbb{R}$, the point $\mathbf{x}(t) = \mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)$ on the straight line joining them satisfies the equation below by linearity of matrix multiplication. Whenever two solutions exist, the entire line connecting them consists of solutions, forcing infinitely many.`,
      },
      {
        type: 'formula',
        latex: String.raw`A\big(\mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)\big) = A\mathbf{x}_1 + t(A\mathbf{x}_2 - A\mathbf{x}_1) = \mathbf{b} + t(\mathbf{b} - \mathbf{b}) = \mathbf{b}`,
        caption: String.raw`Distinct values of $t \in \mathbb{R}$ produce distinct solutions: $t = 0$ gives $\mathbf{x}_1$, $t = 1$ gives $\mathbf{x}_2$, and $t = \frac{1}{2}$ gives their midpoint.`,
      },
      {
        type: 'diagram',
        diagramId: 'system-2d-three-cases',
        caption: String.raw`The three geometric configurations of two lines in $\mathbb{R}^2$: intersecting at one point (consistent, unique), parallel and separate (inconsistent), and coincident (consistent, infinitely many).`,
      },
      {
        type: 'heading',
        text: String.raw`Algebraic Classification Test in $\mathbb{R}^2$`,
      },
      {
        type: 'table',
        headers: ['Geometric Case', 'Cross-Product Test (Always Valid)', String.raw`Ratio Test ($a_2, b_2, c_2 \ne 0$)`, 'Solution Count'],
        rows: [
          [
            'Intersecting lines',
            String.raw`$a_1 b_2 - a_2 b_1 \ne 0$`,
            String.raw`$\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$`,
            'Unique (consistent)',
          ],
          [
            'Coincident lines',
            String.raw`$a_1 b_2 - a_2 b_1 = 0$ and equations are nonzero multiples`,
            String.raw`$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$`,
            'Infinitely many (consistent)',
          ],
          [
            'Parallel distinct lines',
            String.raw`$a_1 b_2 - a_2 b_1 = 0$ but constants do not share the same factor`,
            String.raw`$\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$`,
            'No solution (inconsistent)',
          ],
        ],
        caption: String.raw`For $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$ (with neither left side identically zero). Using $a_1 b_2 - a_2 b_1$ avoids division by zero.`,
      },
      {
        type: 'heading',
        text: String.raw`Three Planes in Three Dimensions ($\mathbb{R}^3$)`,
      },
      {
        type: 'list',
        items: [
          String.raw`**Unique solution:** Three planes meet at one single corner point (like two adjacent walls and the floor of a room).`,
          String.raw`**Infinitely many solutions (1 parameter):** Three planes share a common line (like pages fanning out from a book’s spine); two coincident planes cut by a third also produce a common line.`,
          String.raw`**Infinitely many solutions (2 parameters):** All three planes coincide as the exact same plane.`,
          String.raw`**No solution:** Two or all three planes are parallel and separate, or the three planes intersect pairwise like a hollow triangular prism (tent)—every pair meets, yet no single point lies on all three at once.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Zero-Denominator Trap in the Ratio Test',
        body: [
          String.raw`If any coefficient or right-hand constant is $0$, do not write $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$, because dividing by zero is undefined. Check the cross product $a_1 b_2 - a_2 b_1$ first; if it vanishes, inspect directly whether one equation is a scalar multiple of the other.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex-01',
        title: 'Classifying a 2×2 System Using Parameters',
        problem: String.raw`$$\begin{cases} 2x + ky = 4 \\ 4x + 6y = m \end{cases}$$ Find the conditions on $k, m \in \mathbb{R}$ so that the system has (a) a unique solution, (b) infinitely many solutions, and (c) no solution.`,
        steps: [
          String.raw`To avoid missing $m = 0$, start with the cross-product test: $a_1 b_2 - a_2 b_1 = 2(6) - 4k = 12 - 4k$.`,
          String.raw`(a) The lines intersect at one point precisely when $12 - 4k \ne 0$, i.e., $k \ne 3$. Changing $m$ shifts the second line without altering its slope, so $m \in \mathbb{R}$ is completely arbitrary.`,
          String.raw`When $k = 3$, the system becomes $\begin{cases} 2x + 3y = 4 \\ 4x + 6y = m \end{cases}$. Multiplying the first equation by $2$ matches the left-hand sides: $4x + 6y = 8$.`,
          String.raw`(b) For both equations to represent the same (coincident) line, we need $m = 8$, yielding infinitely many solutions. (c) For $m \ne 8$ (including $m = 0$), the left-hand side $4x + 6y$ cannot equal both $8$ and $m$, so the lines are parallel and distinct—no solution.`,
        ],
        finalAnswer: String.raw`(a) $k \ne 3$, $m \in \mathbb{R}$; (b) $k = 3, m = 8$; (c) $k = 3, m \ne 8$.`,
      },
      {
        id: 'ch2-t2-ex-02',
        title: 'Writing a System as A x = b and Verifying a Solution',
        problem: String.raw`$$\begin{cases} 2x_1 - x_2 + 5x_3 = 15 \\ x_1 + 2x_2 - 3x_3 = -4 \\ 3x_1 - 3x_2 + 4x_3 = 9 \end{cases}$$ Write this system in the matrix form $A\mathbf{x} = \mathbf{b}$ and verify that $\mathbf{x} = (1, 2, 3)^T$ is a solution.`,
        steps: [
          String.raw`Aligning the columns with $x_1, x_2, x_3$ produces $A = \begin{bmatrix} 2 & -1 & 5 \\ 1 & 2 & -3 \\ 3 & -3 & 4 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$, and $\mathbf{b} = \begin{bmatrix} 15 \\ -4 \\ 9 \end{bmatrix}$.`,
          String.raw`Compute the product $A\mathbf{x}$ row by row (each row evaluates the left-hand side of one equation).`,
          String.raw`Row 1: $2(1) + (-1)(2) + 5(3) = 2 - 2 + 15 = 15 = b_1$.`,
          String.raw`Row 2: $1(1) + 2(2) + (-3)(3) = 1 + 4 - 9 = -4 = b_2$.`,
          String.raw`Row 3: $3(1) + (-3)(2) + 4(3) = 3 - 6 + 12 = 9 = b_3$. All three match, confirming $A\mathbf{x} = \mathbf{b}$.`,
        ],
        finalAnswer: String.raw`$\begin{bmatrix} 2 & -1 & 5 \\ 1 & 2 & -3 \\ 3 & -3 & 4 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 15 \\ -4 \\ 9 \end{bmatrix}$; $\mathbf{x} = (1, 2, 3)^T$ is a solution.`,
      },
      {
        id: 'ch2-t2-ex-03',
        title: 'Zero Coefficients and Parallel Planes in Three Dimensions',
        problem: String.raw`Interpret both systems geometrically without relying on the ratio table:
(a) $\begin{cases} 2y = 6 \\ 3x = -9 \end{cases}$
(b) $\begin{cases} x + y + z = 1 \\ x + y + z = 2 \\ 2x - y + z = 0 \end{cases}$`,
        steps: [
          String.raw`(a) Some coefficients are $0$, so $\frac{a_1}{a_2}$ is undefined. Checking the cross product gives $a_1 b_2 - a_2 b_1 = 0(0) - 3(2) = -6 \ne 0$.`,
          String.raw`Geometrically, the horizontal line $y = 3$ and the vertical line $x = -3$ are perpendicular and intersect at the unique point $(-3, 3)$. Check: $2(3) = 6$ and $3(-3) = -9$.`,
          String.raw`(b) The first two equations have identical left-hand sides ($x + y + z$) but unequal right-hand sides ($1 \ne 2$), so they represent two parallel, separated planes in $\mathbb{R}^3$.`,
          String.raw`Even though the third plane ($2x - y + z = 0$) cuts across each of them along a line, no point can lie on both parallel planes simultaneously ($1 = 2$ contradiction). The system is inconsistent.`,
        ],
        finalAnswer: String.raw`(a) Unique solution $(-3, 3)$ (consistent); (b) no solution, $\varnothing$ (inconsistent, first two planes parallel and distinct).`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`State the geometric interpretation, consistency, and solution set of $$\begin{cases} 3x - y = 5 \\ -6x + 2y = -10. \end{cases}$$`,
        steps: [
          String.raw`Multiplying the first equation by $-2$ gives $-6x + 2y = -10$, exactly the second equation.`,
          String.raw`Both equations describe the same line, so the lines coincide; the system is consistent with infinitely many solutions.`,
          String.raw`Solving the first equation gives $y = 3x - 5$. With $x = t \in \mathbb{R}$, the solution set is $\{(t,\; 3t - 5) \mid t \in \mathbb{R}\}$.`,
          String.raw`Check: $3t - (3t - 5) = 5$ and $-6t + 2(3t - 5) = -10$.`,
        ],
        answer: String.raw`Coincident lines; consistent with infinitely many solutions $\{(t,\; 3t - 5) \mid t \in \mathbb{R}\}$.`,
      },
      {
        id: 'ch2-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Determine all $a \in \mathbb{R}$ for which $$\begin{cases} ax - 4y = 2 \\ 3x + (a - 7)y = 6 \end{cases}$$ has a unique solution, infinitely many solutions, or no solution.`,
        hint: String.raw`Factor the cross product $a_1 b_2 - a_2 b_1$, then substitute each critical value directly into the system.`,
        steps: [
          String.raw`Compute and factor the cross product: $a(a - 7) - 3(-4) = a^2 - 7a + 12 = (a - 3)(a - 4)$.`,
          String.raw`Whenever $a \ne 3$ and $a \ne 4$, $(a - 3)(a - 4) \ne 0$, so the lines intersect and the system has a unique solution.`,
          String.raw`At $a = 3$, the system becomes $\begin{cases} 3x - 4y = 2 \\ 3x - 4y = 6 \end{cases}$, giving parallel distinct lines ($2 \ne 6$): no solution.`,
          String.raw`At $a = 4$, the system becomes $\begin{cases} 4x - 4y = 2 \\ 3x - 3y = 6 \end{cases}$, which simplify to $x - y = \frac{1}{2}$ and $x - y = 2$. Again contradictory ($\frac{1}{2} \ne 2$): no solution. Hence no value of $a$ gives infinitely many solutions.`,
        ],
        answer: String.raw`Unique solution: $a \ne 3, 4$; no solution: $a = 3$ or $a = 4$; infinitely many solutions: none.`,
      },
      {
        id: 'ch2-t2-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Suppose $\mathbf{x}_1 = (1, 2)$ and $\mathbf{x}_2 = (4, -1)$ both solve the same linear system $A\mathbf{x} = \mathbf{b}$. Write the formula $\mathbf{x}(t)$ generating infinitely many solutions, and compute two additional solutions for $t = \frac{1}{2}$ and $t = 2$.`,
        steps: [
          String.raw`Using $\mathbf{x}(t) = \mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)$ guarantees $A\mathbf{x}(t) = \mathbf{b}$ for every $t \in \mathbb{R}$.`,
          String.raw`Compute $\mathbf{x}_2 - \mathbf{x}_1 = (4 - 1,\; -1 - 2) = (3, -3)$, giving $\mathbf{x}(t) = (1 + 3t,\; 2 - 3t)$, $t \in \mathbb{R}$.`,
          String.raw`At $t = \frac{1}{2}$: $\mathbf{x}\left(\frac{1}{2}\right) = \left(1 + \frac{3}{2},\; 2 - \frac{3}{2}\right) = \left(\frac{5}{2},\; \frac{1}{2}\right)$ (the midpoint).`,
          String.raw`At $t = 2$: $\mathbf{x}(2) = (1 + 6,\; 2 - 6) = (7, -4)$. Notice the invariant $(1 + 3t) + (2 - 3t) = 3$ holds for every point on this line.`,
        ],
        answer: String.raw`$\mathbf{x}(t) = (1 + 3t,\; 2 - 3t)$, $t \in \mathbb{R}$; additional solutions: $\left(\frac{5}{2}, \frac{1}{2}\right)$ and $(7, -4)$.`,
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
        text: String.raw`As the number of equations and unknowns grows, recopying $x_1, x_2, \dots, x_n$ and equals signs on every line of elimination becomes tedious and error-prone. All essential information in a linear system lives strictly in the ordered grid of coefficients and the constants on the right.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Augmented Matrix',
        body: [
          String.raw`Appending the constant column vector $\mathbf{b}$ to the right of the coefficient matrix $A$ creates the $m \times (n + 1)$ augmented matrix $[A \mid \mathbf{b}]$. The vertical bar plays the role of the equals sign.`,
        ],
        latex: String.raw`\begin{cases} 2x_1 - x_2 + 5x_3 = 15 \\ x_1 + 2x_2 - 3x_3 = -4 \\ 3x_1 - 3x_2 + 4x_3 = 9 \end{cases} \;\Longleftrightarrow\; \left[\begin{array}{ccc|c} 2 & -1 & 5 & 15 \\ 1 & 2 & -3 & -4 \\ 3 & -3 & 4 & 9 \end{array}\right]`,
      },
      {
        type: 'paragraph',
        text: String.raw`Before writing the augmented matrix, arrange every equation with variables in the exact same left-hand order and constants on the right. If a variable does not appear in some equation, record a $0$ placeholder in its column—omitting it shifts later columns left and represents a completely different system.`,
      },
      {
        type: 'heading',
        text: String.raw`The Three Elementary Row Operations`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Elementary Row Operations',
        body: [
          String.raw`Because each row of $[A \mid \mathbf{b}]$ corresponds to one equation, the three standard elimination moves translate directly to rows:`,
          String.raw`1. Row swap ($R_i \leftrightarrow R_j$): interchange row $i$ and row $j$.`,
          String.raw`2. Nonzero scaling ($cR_i \to R_i$, $c \ne 0$): multiply every entry in row $i$ by a nonzero scalar $c$.`,
          String.raw`3. Row replacement ($R_j + cR_i \to R_j$, $i \ne j$): add $c$ times row $i$ to row $j$ and store the result in row $j$ (row $i$ stays untouched).`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Why Elementary Row Operations Preserve the Exact Solution Set`,
      },
      {
        type: 'paragraph',
        text: String.raw`Keeping a solution set intact requires a two-way guarantee: every solution of the old system must satisfy the new one (no lost solutions), and every solution of the new system must satisfy the old one (no fake solutions). The forward direction is immediate because reordering equations, scaling both sides by $c$, or adding a multiple of one true equation to another keeps true statements true. The reverse direction holds because each elementary row operation can be undone by another elementary row operation of the exact same type, so every solution of the new system must also satisfy the original equations.`,
      },
      {
        type: 'table',
        headers: ['Elementary Operation', 'Inverse Operation', 'Why It Is Safe'],
        rows: [
          [
            String.raw`$R_i \leftrightarrow R_j$`,
            String.raw`$R_i \leftrightarrow R_j$`,
            'Listing equations in a different order does not alter their logical conjunction; swapping again restores the original matrix.',
          ],
          [
            String.raw`$cR_i \to R_i \quad (c \ne 0)$`,
            String.raw`$\frac{1}{c}R_i \to R_i$`,
            String.raw`Since $c \ne 0$, the reciprocal $\frac{1}{c}$ exists; multiplying by $0$ cannot be undone.`,
          ],
          [
            String.raw`$R_j + cR_i \to R_j \quad (i \ne j)$`,
            String.raw`$R_j - cR_i \to R_j$`,
            String.raw`Because row $i$ remains unchanged, subtracting $cR_i$ recovers the exact original row $j$.`,
          ],
        ],
        caption: String.raw`Note: Keeping $i \ne j$ ensures we never erase the target equation without leaving its information recoverable.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Row Equivalence and Equivalent Systems',
        body: [
          String.raw`If a matrix $B$ can be obtained from $A$ by a finite sequence of elementary row operations, then $A$ and $B$ are row equivalent ($A \sim B$).`,
          String.raw`If $[A \mid \mathbf{b}] \sim [C \mid \mathbf{d}]$, then the linear systems $A\mathbf{x} = \mathbf{b}$ and $C\mathbf{x} = \mathbf{d}$ are equivalent—they have the exact same solution set.`,
          String.raw`Corollary: Because no row operation can turn a column of zeros into nonzero entries, $A \sim C$ guarantees that the homogeneous systems $A\mathbf{x} = \mathbf{0}$ and $C\mathbf{x} = \mathbf{0}$ share the exact same solution set.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Reversibility makes row equivalence an equivalence relation: every matrix is row equivalent to itself ($A \sim A$, reflexivity); if $A \sim B$, applying the inverse operations in reverse order gives $B \sim A$ (symmetry); and if $A \sim B$ and $B \sim C$, chaining the operations yields $A \sim C$ (transitivity).`,
      },
      {
        type: 'heading',
        text: String.raw`Pivots, Basic/Free Variables, and Echelon Forms`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Pivot, Pivot Column, and Variable Types',
        body: [
          String.raw`When a matrix is in row echelon form, the first nonzero entry of each nonzero row (scaled to $1$ here) is called a pivot (or leading $1$), its location is a pivot position, and its column is a pivot column.`,
          String.raw`In an augmented matrix, variables corresponding to pivot columns on the left of the bar are basic (leading) variables; variables corresponding to non-pivot columns are free variables.`,
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Row Echelon Form (REF) and Reduced Row Echelon Form (RREF)',
        body: [
          String.raw`A matrix satisfying the first three conditions below is in row echelon form (REF). Satisfying all four puts it in reduced row echelon form (RREF).`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \text{Any rows consisting entirely of zeros are at the bottom.} \\
2.\ & \text{The first nonzero entry (pivot) in each nonzero row is } 1. \\
3.\ & \text{Each leading } 1 \text{ lies strictly to the right of the leading } 1 \text{ above it.} \\
4.\ & \text{Each column containing a leading } 1 \text{ has zeros everywhere else.}
\end{aligned}`,
      },
      {
        type: 'diagram',
        diagramId: 'echelon-pivots-free',
        caption: String.raw`Staircase layout of an RREF augmented matrix: columns $x_1, x_2, x_4$ are pivot (basic) columns with zeros above and below each leading $1$. Column $x_3$ has no pivot, making $x_3 = t$ a free variable.`,
      },
      {
        type: 'table',
        headers: ['Matrix', 'Classification', 'Reason'],
        rows: [
          [
            String.raw`$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 4 \end{bmatrix}$`,
            'REF (not RREF)',
            String.raw`Rules 1–3 hold, but column 2 has a $2$ sitting above its leading $1$.`,
          ],
          [
            String.raw`$\begin{bmatrix} 1 & 0 & -8 \\ 0 & 1 & 4 \end{bmatrix}$`,
            'RREF (and REF)',
            String.raw`All four rules hold; every pivot column is zero everywhere except at its leading $1$.`,
          ],
          [
            String.raw`$\begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 2 \end{bmatrix}$`,
            'Neither',
            'Zero row is not at the bottom (violates rule 1).',
          ],
          [
            String.raw`$\begin{bmatrix} 1 & 0 & 3 \\ 0 & 2 & 4 \end{bmatrix}$`,
            'Neither',
            String.raw`The leading nonzero entry of row 2 is $2$, not $1$ (violates rule 2).`,
          ],
          [
            String.raw`$\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 2 \end{bmatrix}$`,
            'Neither',
            'The leading $1$ in row 2 (column 1) sits left of row 1’s leading $1$ (column 2), violating rule 3.',
          ],
        ],
        caption: String.raw`Every matrix in RREF is automatically in REF, but the converse is false.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Uniqueness of RREF',
        body: [
          String.raw`Every matrix is row equivalent to a unique reduced row echelon form (RREF). No matter which valid sequence of row operations two people choose, completing rule 4 brings both to the exact same matrix.`,
          String.raw`In contrast, REF is not unique: entries above pivots can vary depending on which row operations were performed along the way.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Two Forbidden Moves: Scaling by Zero and Column Operations',
        body: [
          String.raw`1. Scaling a row by $c = 0$ ($0R_i \to R_i$) deletes an equation irreversibly and lets fake solutions slip into the solution set.`,
          String.raw`2. Never swap or add columns while solving a linear system. Each column is tied to a fixed variable ($x_1, x_2, \dots$), so column operations scramble the variables; use row operations only.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex-01',
        title: 'Building an Augmented Matrix from Scrambled Equations',
        problem: String.raw`Align the variables in the order $x, y, z$ and write the augmented matrix of:
$$\begin{cases} 2z - x + 3 = 4y \\ y + 5x = 7 \\ 3x - 2z = 1 \end{cases}$$`,
        steps: [
          String.raw`First move every variable term to the left side (in $x, y, z$ order) and every constant to the right side.`,
          String.raw`Equation 1: $2z - x + 3 = 4y \iff -x - 4y + 2z = -3$.`,
          String.raw`Equation 2: $5x + y + 0z = 7$ (insert $0$ as a placeholder for the missing $z$).`,
          String.raw`Equation 3: $3x + 0y - 2z = 1$ (insert $0$ as a placeholder for the missing $y$).`,
          String.raw`Collect the coefficients on the left and constants on the right of the vertical bar to form the $3 \times 4$ augmented matrix.`,
        ],
        finalAnswer: String.raw`$\left[\begin{array}{ccc|c} -1 & -4 & 2 & -3 \\ 5 & 1 & 0 & 7 \\ 3 & 0 & -2 & 1 \end{array}\right]$.`,
      },
      {
        id: 'ch2-t3-ex-02',
        title: 'Reducing a 3×4 Matrix Step by Step to REF and RREF',
        problem: String.raw`$$M = \begin{bmatrix} 0 & 2 & -4 & 6 \\ 1 & -1 & 3 & 2 \\ 2 & 0 & 2 & 10 \end{bmatrix}$$ Reduce $M$ first to REF and then to RREF, recording every row operation and intermediate matrix.`,
        steps: [
          String.raw`The top-left entry is $0$, so swap $R_1 \leftrightarrow R_2$ to bring a clean $1$ to the top: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 2 & -4 & 6 \\ 2 & 0 & 2 & 10 \end{bmatrix}$.`,
          String.raw`Clear the $2$ below the $(1,1)$ pivot with $R_3 - 2R_1 \to R_3$. Row 3 becomes $(2 - 2(1),\; 0 - 2(-1),\; 2 - 2(3),\; 10 - 2(2)) = (0, 2, -4, 6)$: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 2 & -4 & 6 \\ 0 & 2 & -4 & 6 \end{bmatrix}$.`,
          String.raw`Scale row 2 by $\frac{1}{2}$ ($\frac{1}{2}R_2 \to R_2$) to create a leading $1$: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 1 & -2 & 3 \\ 0 & 2 & -4 & 6 \end{bmatrix}$.`,
          String.raw`Clear the $2$ below the new pivot with $R_3 - 2R_2 \to R_3$. Row 3 becomes $(0,\; 2 - 2(1),\; -4 - 2(-2),\; 6 - 2(3)) = (0, 0, 0, 0)$: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$. Rules 1–3 all hold, so this is REF.`,
          String.raw`To reach RREF, clear the $-1$ above the row 2 pivot using $R_1 + R_2 \to R_1$. Row 1 becomes $(1 + 0,\; -1 + 1,\; 3 + (-2),\; 2 + 3) = (1, 0, 1, 5)$: $\begin{bmatrix} 1 & 0 & 1 & 5 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Final check: leading $1$s sit at $(1,1)$ and $(2,2)$, the zero row is at the bottom, and both pivot columns are zero everywhere else. (If $M$ is read as an augmented matrix, $x_3 = t$ yields $(5 - t, 3 + 2t, t)$; plugging $t = 0$, i.e., $(5, 3, 0)$, into the original rows of $M$ returns $6, 2, 10$.)`,
        ],
        finalAnswer: String.raw`$\operatorname{RREF}(M) = \begin{bmatrix} 1 & 0 & 1 & 5 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t3-ex-03',
        title: 'Classifying Matrices as REF, RREF, or Neither',
        problem: String.raw`Classify each matrix as REF, RREF, or neither, identifying pivot and free columns (or the rule violated):
$$A = \begin{bmatrix} 0 & 1 & 4 & 0 & 3 \\ 0 & 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 2 & -5 & 2 \\ 0 & 1 & 2 & -3 \\ 0 & 0 & 1 & 6 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 2 \end{bmatrix}, \quad D = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$`,
        steps: [
          String.raw`$A$: The zero row is at the bottom (1), leading nonzero entries are $1$ (2), row 2’s pivot (col 4) sits right of row 1’s pivot (col 2) (3), and both pivot columns are zero elsewhere (4). So $A$ is in RREF (and REF). Pivot columns: 2, 4; free columns: 1, 3, 5 (even the all-zero column 1 is free).`,
          String.raw`$B$: Rules 1–3 hold, but column 2 has $2$ above its pivot and column 3 has $-5$ and $2$ above its pivot. It is in REF only, not RREF. Pivot columns: 1, 2, 3.`,
          String.raw`$C$: The zero row in row 2 is not at the bottom (violates rule 1). Neither. (Swapping $R_2 \leftrightarrow R_3$ puts it into RREF.)`,
          String.raw`$D$: The leading nonzero entry of row 2 is $2$, not $1$ (violates rule 2). Neither. (Applying $\frac{1}{2}R_2 \to R_2$ turns it into REF.)`,
        ],
        finalAnswer: String.raw`$A$: RREF (pivot cols 2, 4); $B$: REF only (pivot cols 1, 2, 3); $C$ and $D$: neither.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Is $$P = \begin{bmatrix} 1 & 3 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$ in REF, RREF, or neither? If not in RREF, apply the single row operation that converts it to RREF.`,
        steps: [
          String.raw`Rule 1: zero row (row 3) at the bottom (ok). Rule 2: leading nonzero entries are $1$ (ok). Rule 3: row 2’s pivot is in col 2, strictly right of col 1 (ok). So $P$ is in REF.`,
          String.raw`Rule 4: column 2 has $3 \ne 0$ above its leading $1$, so it is not in RREF.`,
          String.raw`Apply $R_1 - 3R_2 \to R_1$. Row 1 becomes $(1 - 3(0),\; 3 - 3(1),\; 0 - 3(2)) = (1, 0, -6)$.`,
        ],
        answer: String.raw`REF only, not RREF. After $R_1 - 3R_2 \to R_1$: $\operatorname{RREF}(P) = \begin{bmatrix} 1 & 0 & -6 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Write the exact inverse elementary row operation that undoes each move:
(a) $R_2 \leftrightarrow R_4$
(b) $-5R_3 \to R_3$
(c) $R_1 + 7R_2 \to R_1$`,
        steps: [
          String.raw`(a) Swapping the same two rows back restores the original order: $R_2 \leftrightarrow R_4$.`,
          String.raw`(b) The reciprocal of $-5$ is $-\frac{1}{5}$: $-\frac{1}{5}R_3 \to R_3$.`,
          String.raw`(c) Row 2 stayed intact, so subtract $7$ times row 2 from row 1: $R_1 - 7R_2 \to R_1$.`,
        ],
        answer: String.raw`(a) $R_2 \leftrightarrow R_4$; (b) $-\frac{1}{5}R_3 \to R_3$; (c) $R_1 - 7R_2 \to R_1$.`,
      },
      {
        id: 'ch2-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Reduce $$Q = \begin{bmatrix} 1 & 3 & -2 & 0 \\ 2 & 6 & -3 & 5 \\ -1 & -3 & 3 & 5 \end{bmatrix}$$ to RREF, and treat $Q$ as a coefficient matrix to identify pivot and free columns.`,
        steps: [
          String.raw`Clear below the $(1,1)$ pivot with $R_2 - 2R_1 \to R_2$ and $R_3 + R_1 \to R_3$: row 2 becomes $(0, 0, 1, 5)$ and row 3 becomes $(0, 0, 1, 5)$, giving $\begin{bmatrix} 1 & 3 & -2 & 0 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 1 & 5 \end{bmatrix}$.`,
          String.raw`Column 2 has no nonzero entry below row 1, so move to column 3. The $(2,3)$ pivot is already $1$; apply $R_3 - R_2 \to R_3$ to reach REF: $\begin{bmatrix} 1 & 3 & -2 & 0 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Clear the $-2$ above the $(2,3)$ pivot via $R_1 + 2R_2 \to R_1$: row 1 becomes $(1 + 0,\; 3 + 0,\; -2 + 2,\; 0 + 10) = (1, 3, 0, 10)$.`,
          String.raw`Quick check on $Q\mathbf{x} = \mathbf{0}$: with $x_2 = s, x_4 = t$, we get $x_1 = -3s - 10t, x_3 = -5t$. Indeed $(-3, 1, 0, 0)$ and $(-10, 0, -5, 1)$ both give $Q\mathbf{x} = \mathbf{0}$.`,
        ],
        answer: String.raw`$\operatorname{RREF}(Q) = \begin{bmatrix} 1 & 3 & 0 & 10 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$; pivot columns 1 and 3, free columns 2 and 4.`,
      },
      {
        id: 'ch2-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Suppose someone mistakenly applies the illegal operation $0R_2 \to R_2$ to the augmented matrix of $\begin{cases} x + 2y + z = 3 \\ 2x + 5y + 4z = 8. \end{cases}$ Compare the original and corrupted solution sets, and exhibit one fake solution that satisfies the corrupted system but fails the original.`,
        steps: [
          String.raw`For the original augmented matrix $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 2 & 5 & 4 & 8 \end{array}\right]$, applying $R_2 - 2R_1 \to R_2$ gives $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 0 & 1 & 2 & 2 \end{array}\right]$, and $R_1 - 2R_2 \to R_1$ gives $\left[\begin{array}{ccc|c} 1 & 0 & -3 & -1 \\ 0 & 1 & 2 & 2 \end{array}\right]$.`,
          String.raw`Setting $z = t \in \mathbb{R}$, the original solution set is the line $\{(-1 + 3t,\; 2 - 2t,\; t) \mid t \in \mathbb{R}\}$. Check: $(-1 + 3t) + 2(2 - 2t) + t = 3$ and $2(-1 + 3t) + 5(2 - 2t) + 4t = 8$.`,
          String.raw`After $0R_2 \to R_2$, the corrupted matrix is $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$—equation 2 has been wiped out. With $y = s, z = t \in \mathbb{R}$, the solution set expands to the plane $\{(3 - 2s - t,\; s,\; t) \mid s, t \in \mathbb{R}\}$.`,
          String.raw`Setting $s = 0, t = 0$ gives $(3, 0, 0)$, which satisfies the corrupted system ($3 = 3, 0 = 0$) yet fails original equation 2: $2(3) + 5(0) + 4(0) = 6 \ne 8$.`,
        ],
        answer: String.raw`Original: line $\{(-1 + 3t,\; 2 - 2t,\; t) \mid t \in \mathbb{R}\}$; corrupted: plane $\{(3 - 2s - t,\; s,\; t) \mid s, t \in \mathbb{R}\}$; fake solution example: $(3, 0, 0)$.`,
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
        text: String.raw`Now we turn row equivalence into a complete solving algorithm. Both Gaussian elimination and Gauss-Jordan elimination share the exact same forward phase: form $[A \mid \mathbf{b}]$ and march left to right, clearing strictly below every pivot to build a staircase. Their only difference is whether you stop at the bottom staircase and back-substitute, or sweep back upward to eliminate above every pivot as well.`,
      },
      {
        type: 'heading',
        text: String.raw`Two Systematic Methods`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Gaussian Elimination',
        body: [
          String.raw`1. Form the augmented matrix $[A \mid \mathbf{b}]$.`,
          String.raw`2. Forward elimination: apply elementary row operations to reach row echelon form (REF), turning each pivot into $1$ and clearing only below it.`,
          String.raw`3. Back-substitution: translate the upper-triangular system back into equations and solve from the bottom row upward.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Gauss-Jordan Elimination',
        body: [
          String.raw`1. Form the augmented matrix $[A \mid \mathbf{b}]$.`,
          String.raw`2. Forward elimination: reduce to REF.`,
          String.raw`3. Backward (upward) elimination: starting at the rightmost pivot and moving left, zero out every entry above each pivot to reach RREF. Read off the solution directly.`,
        ],
      },
      {
        type: 'table',
        headers: ['Feature', 'Gaussian Elimination', 'Gauss-Jordan Elimination'],
        rows: [
          ['Target form', 'REF (staircase upper-triangular)', 'RREF (fully reduced)'],
          ['Phases', 'Forward elimination + back-substitution', 'Forward elimination + upward elimination'],
          ['Reading the solution', 'Substitute from bottom row upward', 'Read directly from each row'],
          ['Best suited for', 'Solving a single system quickly by hand', String.raw`Inverting matrices ($[A \mid I_n]$) and displaying parametric solutions cleanly`],
        ],
        caption: String.raw`At the end of the forward phase, both methods stand at the exact same matrix.`,
      },
      {
        type: 'heading',
        text: String.raw`Step Order in the Forward Phase`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Locate the leftmost column among the remaining coefficient columns that contains a nonzero entry (skip all-zero columns).`,
          String.raw`Choose a nonzero entry in that column at or below the current working row; swap rows ($R_i \leftrightarrow R_j$) to place the best candidate at the top.`,
          String.raw`If the pivot entry $p$ is not $1$, scale the working row via $\frac{1}{p}R_i \to R_i$ to make it $1$.`,
          String.raw`For every nonzero entry $a$ below the pivot, apply $R_k - aR_i \to R_k$ to zero out that entry.`,
          String.raw`Lock the working row and repeat on the remaining lower rows until no nonzero rows remain; REF is complete.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Strategy to Avoid Fractions',
        body: [
          String.raw`When the top entry of a pivot column is $3$ or $7$ while a lower row starts with $1$ or $-1$, swap that row up ($R_i \leftrightarrow R_j$) before doing anything else. Also, during Gaussian elimination you may even defer scaling a row until the back-substitution step if keeping integer entries makes clearing below it cleaner.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Reading the Final Matrix: All Three Outcomes`,
      },
      {
        type: 'table',
        headers: ['Signal in the Echelon Matrix', 'Meaning', 'Action'],
        rows: [
          [
            String.raw`$[\,0\;0\;\cdots\;0 \mid c\,]$ with $c \ne 0$`,
            String.raw`$0 = c$ contradiction (inconsistent)`,
            String.raw`Stop immediately; the solution set is $\varnothing$.`,
          ],
          [
            'No contradiction and every column on the left has a pivot',
            'No free variables (unique solution)',
            String.raw`Back-substitute (from REF) or read the right column directly (from RREF).`,
          ],
          [
            'No contradiction, at least one column on the left lacks a pivot',
            'Free variable(s) present (infinitely many solutions)',
            String.raw`Assign parameters $s, t \in \mathbb{R}$ to every free variable and solve for the basic variables in terms of them.`,
          ],
        ],
        caption: String.raw`Always scan for a contradiction row first: no matter how many pivots appear elsewhere, a single $[0\;\cdots\;0 \mid c]$ ($c \ne 0$) row makes the entire system inconsistent.`,
      },
      {
        type: 'paragraph',
        text: String.raw`In infinite-solution cases, RREF makes reading off the answer effortless: every basic variable sits alone with coefficient $1$ in its own row and has zeros in every other basic row. Rewriting each row as basic variable = constant − (free terms) and separating the constant vector from the parameter direction vectors reveals the exact geometry of the solution set.`,
      },
      {
        type: 'formula',
        latex: String.raw`\left[\begin{array}{cccc|c} 1 & 0 & 2 & 0 & 5 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & -2 \end{array}\right] \;\xrightarrow{x_3 = t}\; \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 5 \\ 3 \\ 0 \\ -2 \end{bmatrix} + t\begin{bmatrix} -2 \\ 1 \\ 1 \\ 0 \end{bmatrix}, \quad t \in \mathbb{R}`,
        caption: String.raw`Reading the diagram matrix from Section 2.3 directly: $t = 0$ gives the particular solution $(5, 3, 0, -2)$, and $(-2, 1, 1, 0)$ gives the direction of the solution line.`,
      },
      {
        type: 'heading',
        text: String.raw`Verification, Parameters, and Two Textbook Notes`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Always Verify in the Original System',
        body: [
          String.raw`One arithmetic slip can silently propagate through every remaining row. Always plug your final unique solution—or your entire parametric formula—back into every original equation (never just an intermediate matrix). When a parameter expression such as $k - 2$ sits in a pivot position, analyze the value making it zero separately.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Textbook Accuracy Note (PDF pp. 45 and 47)',
        body: [
          String.raw`The remark on PDF p. 45 stating that “if $A$ is an $n \times n$ square matrix, $A\mathbf{x} = \mathbf{b}$ has a unique solution” is missing a hypothesis: square systems can also have infinitely many solutions ($x + y = 1$, $2x + 2y = 2$) or no solution ($x + y = 1$, $x + y = 2$). Uniqueness requires $A$ to be invertible (a pivot in every column, i.e., $\operatorname{RREF}(A) = I_n$).`,
          String.raw`Similarly, the remark on PDF p. 47 stating that “if $m \ne n$, $A\mathbf{x} = \mathbf{b}$ has either infinitely many solutions or no solution” holds only when $m < n$ (fewer equations than unknowns). An overdetermined consistent system ($m > n$) can have a unique solution—for example, $x = 1$, $y = 2$, $x + y = 3$ ($m = 3 > n = 2$) has the unique solution $(1, 2)$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Never Divide by a Parameter Expression Blindly',
        body: [
          String.raw`If $(k - 2)(k + 2)$ shows up in a pivot slot, do not immediately scale row 3 by $\frac{1}{(k - 2)(k + 2)}$. Division is valid only under the assumption $k \ne \pm 2$; substitute $k = 2$ and $k = -2$ directly into the row-reduced matrix before dividing to classify each special case.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`An especially important special case occurs when the entire right-hand column is zero ($A\mathbf{x} = \mathbf{0}$). Because a zero column can never create a contradiction row, these systems behave cleanly and carry a useful dimension guarantee, which we examine next in homogeneous linear systems.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex-01',
        title: 'Unique 3×3 Solution: Gaussian vs. Gauss-Jordan Side by Side',
        problem: String.raw`$$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$ Solve first by Gaussian elimination, then continue from the same REF matrix to complete Gauss-Jordan elimination.`,
        steps: [
          String.raw`Write the augmented matrix aligned in $x, y, z$ order: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right]$.`,
          String.raw`The $(1,1)$ pivot is already $1$. Clear below it via $R_2 - 2R_1 \to R_2$ ($(0, -3, -1 \mid -9)$) and $R_3 - R_1 \to R_3$ ($(0, 1, -2 \mid -4)$): $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right]$.`,
          String.raw`Row 3 has a clean $1$ in column 2, so swap $R_2 \leftrightarrow R_3$ to avoid fractions: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & -3 & -1 & -9 \end{array}\right]$.`,
          String.raw`Clear the $-3$ below the row 2 pivot using $R_3 + 3R_2 \to R_3$; row 3 becomes $(0,\; -3 + 3(1),\; -1 + 3(-2) \mid -9 + 3(-4)) = (0, 0, -7 \mid -21)$: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right]$.`,
          String.raw`Scale row 3 by $-\frac{1}{7}$ ($-\frac{1}{7}R_3 \to R_3$) to obtain REF: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & 1 & 3 \end{array}\right]$.`,
          String.raw`Gaussian back-substitution: row 3 gives $z = 3$; row 2 gives $y - 2(3) = -4 \Rightarrow y = 2$; row 1 gives $x + 2 + 3 = 6 \Rightarrow x = 1$.`,
          String.raw`Continuing with Gauss-Jordan (RREF): clear column 3 via $R_2 + 2R_3 \to R_2$ and $R_1 - R_3 \to R_1$ to get $\left[\begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$. Then clear column 2 via $R_1 - R_2 \to R_1$: $\left[\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$. Read off $(x, y, z) = (1, 2, 3)$ directly.`,
          String.raw`Verify in original equations: $1 + 2 + 3 = 6$, $2(1) - 2 + 3 = 3$, and $1 + 2(2) - 3 = 2$.`,
        ],
        finalAnswer: String.raw`Unique solution: $(x, y, z) = (1, 2, 3)$.`,
      },
      {
        id: 'ch2-t4-ex-02',
        title: 'Infinitely Many Solutions in a 3×4 System (Two Free Variables)',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 + x_4 = 3 \\ 2x_1 + 4x_2 - x_3 + 3x_4 = 8 \\ -x_1 - 2x_2 + 2x_3 = -1 \end{cases}$$ Solve using Gauss-Jordan elimination and express the general solution in both component and vector parametric form.`,
        steps: [
          String.raw`Form the augmented matrix with a $0$ placeholder for the missing $x_4$ in equation 3: $\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\ 2 & 4 & -1 & 3 & 8 \\ -1 & -2 & 2 & 0 & -1 \end{array}\right]$.`,
          String.raw`Clear column 1 below the pivot using $R_2 - 2R_1 \to R_2$ ($(0, 0, 1, 1 \mid 2)$) and $R_3 + R_1 \to R_3$ ($(0, 0, 1, 1 \mid 2)$): $\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\ 0 & 0 & 1 & 1 & 2 \\ 0 & 0 & 1 & 1 & 2 \end{array}\right]$.`,
          String.raw`Column 2 has no nonzero entry below row 1, so advance to column 3. The $(2,3)$ pivot is already $1$; apply $R_3 - R_2 \to R_3$ to reach REF: $\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\ 0 & 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$.`,
          String.raw`Complete RREF by clearing the $-1$ above the $(2,3)$ pivot via $R_1 + R_2 \to R_1$, turning row 1 into $(1, 2, 0, 2 \mid 5)$: $\left[\begin{array}{cccc|c} 1 & 2 & 0 & 2 & 5 \\ 0 & 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$.`,
          String.raw`There is no contradiction row. Pivot columns are 1 ($x_1$) and 3 ($x_3$); free columns are 2 ($x_2$) and 4 ($x_4$). Setting $x_2 = s$ and $x_4 = t$ ($s, t \in \mathbb{R}$) yields $x_1 = 5 - 2s - 2t$ and $x_3 = 2 - t$.`,
          String.raw`Verify in all three original equations: (1) $(5 - 2s - 2t) + 2s - (2 - t) + t = 3$; (2) $2(5 - 2s - 2t) + 4s - (2 - t) + 3t = 8$; (3) $-(5 - 2s - 2t) - 2s + 2(2 - t) = -1$.`,
        ],
        finalAnswer: String.raw`$(x_1, x_2, x_3, x_4) = (5 - 2s - 2t,\; s,\; 2 - t,\; t) = (5, 0, 2, 0) + s(-2, 1, 0, 0) + t(-2, 0, -1, 1)$, $s, t \in \mathbb{R}$.`,
      },
      {
        id: 'ch2-t4-ex-03',
        title: 'An Inconsistent 3×3 System',
        problem: String.raw`$$\begin{cases} x_1 - 2x_2 + x_3 = 2 \\ 2x_1 - 3x_2 + 3x_3 = 7 \\ 3x_1 - 5x_2 + 4x_3 = 10 \end{cases}$$ Determine consistency and state the solution set.`,
        steps: [
          String.raw`Write the augmented matrix: $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 2 & -3 & 3 & 7 \\ 3 & -5 & 4 & 10 \end{array}\right]$.`,
          String.raw`Clear below the $(1,1)$ pivot with $R_2 - 2R_1 \to R_2$ ($(0,\; -3 + 4,\; 3 - 2 \mid 7 - 4) = (0, 1, 1 \mid 3)$) and $R_3 - 3R_1 \to R_3$ ($(0,\; -5 + 6,\; 4 - 3 \mid 10 - 6) = (0, 1, 1 \mid 4)$): $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 1 & 1 & 4 \end{array}\right]$.`,
          String.raw`Rows 2 and 3 match on the left but disagree on the right. Applying $R_3 - R_2 \to R_3$ produces $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`The bottom row states $0x_1 + 0x_2 + 0x_3 = 1$, i.e., $0 = 1$, a contradiction. (Indeed, adding original equations 1 and 2 gives $3x_1 - 5x_2 + 4x_3 = 9$, directly contradicting equation 3’s right-hand side of $10$.)`,
        ],
        finalAnswer: String.raw`The system is inconsistent; the solution set is $\varnothing$.`,
      },
      {
        id: 'ch2-t4-ex-04',
        title: 'Parameter k Analysis in a 3×3 System',
        problem: String.raw`$$\begin{cases} x + y + z = 2 \\ x + 2y + z = 3 \\ x + y + (k^2 - 3)z = k \end{cases}$$ Find all values of $k \in \mathbb{R}$ for which the system has (a) a unique solution, (b) infinitely many solutions, and (c) no solution. Write the solution in each consistent case.`,
        steps: [
          String.raw`Form the augmented matrix: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 1 & 2 & 1 & 3 \\ 1 & 1 & k^2 - 3 & k \end{array}\right]$.`,
          String.raw`Eliminate column 1 below the pivot without dividing by anything involving $k$: $R_2 - R_1 \to R_2$ and $R_3 - R_1 \to R_3$ yield $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & k^2 - 4 & k - 2 \end{array}\right]$.`,
          String.raw`Factor the candidate pivot in row 3: $k^2 - 4 = (k - 2)(k + 2)$. To avoid dividing by zero, split into $k = 2$, $k = -2$, and $k \ne \pm 2$.`,
          String.raw`Case 1 ($k = 2$): row 3 becomes $(0, 0, 0 \mid 0)$, leaving $z$ free with no contradiction. Setting $z = t \in \mathbb{R}$ gives $y = 1$ and $x = 2 - 1 - t = 1 - t$ (infinitely many solutions). Check ($k = 2$): $(1-t)+1+t=2$, $(1-t)+2+t=3$, $(1-t)+1+t=2$.`,
          String.raw`Case 2 ($k = -2$): row 3 becomes $(0, 0, 0 \mid -4)$, asserting $0 = -4$. The system is inconsistent ($\varnothing$).`,
          String.raw`Case 3 ($k \ne \pm 2$): now $(k - 2)(k + 2) \ne 0$, so divide row 3 to get $z = \frac{k - 2}{(k - 2)(k + 2)} = \frac{1}{k + 2}$. Back-substitution gives $y = 1$ and $x = 2 - 1 - \frac{1}{k + 2} = \frac{k + 1}{k + 2}$ (unique solution). Check in equation 3: $\frac{k + 1}{k + 2} + 1 + \frac{k^2 - 3}{k + 2} = \frac{k^2 + k - 2}{k + 2} + 1 = (k - 1) + 1 = k$.`,
        ],
        finalAnswer: String.raw`(a) $k \ne \pm 2$: unique solution $\left(\frac{k + 1}{k + 2},\; 1,\; \frac{1}{k + 2}\right)$; (b) $k = 2$: infinitely many $\{(1 - t,\; 1,\; t) \mid t \in \mathbb{R}\}$; (c) $k = -2$: no solution ($\varnothing$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Solve $$\begin{cases} 2x - y + z = 5 \\ x + y - z = 1 \\ x - 2y + 3z = 8 \end{cases}$$ by Gaussian elimination and verify your answer in all three original equations.`,
        hint: String.raw`Swap $R_1 \leftrightarrow R_2$ first to place a clean $1$ in the top-left corner.`,
        steps: [
          String.raw`Swap $R_1 \leftrightarrow R_2$ in the augmented matrix: $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 2 & -1 & 1 & 5 \\ 1 & -2 & 3 & 8 \end{array}\right]$.`,
          String.raw`Apply $R_2 - 2R_1 \to R_2$ and $R_3 - R_1 \to R_3$ to get $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & -3 & 3 & 3 \\ 0 & -3 & 4 & 7 \end{array}\right]$.`,
          String.raw`Scale $-\frac{1}{3}R_2 \to R_2$ to obtain $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & 1 & -1 & -1 \\ 0 & -3 & 4 & 7 \end{array}\right]$, then clear below with $R_3 + 3R_2 \to R_3$: $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & 1 & -1 & -1 \\ 0 & 0 & 1 & 4 \end{array}\right]$ (REF).`,
          String.raw`Back-substitute: $z = 4$; $y - 4 = -1 \Rightarrow y = 3$; $x + 3 - 4 = 1 \Rightarrow x = 2$.`,
          String.raw`Check: $2(2) - 3 + 4 = 5$, $2 + 3 - 4 = 1$, and $2 - 2(3) + 3(4) = 8$.`,
        ],
        answer: String.raw`$(x, y, z) = (2, 3, 4)$.`,
      },
      {
        id: 'ch2-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Solve $$\begin{cases} x + y + 2z = 4 \\ 2x + 3y + 5z = 11 \\ -x + y = 2 \end{cases}$$ using Gauss-Jordan elimination.`,
        steps: [
          String.raw`Form the augmented matrix: $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\ 2 & 3 & 5 & 11 \\ -1 & 1 & 0 & 2 \end{array}\right]$.`,
          String.raw`Apply $R_2 - 2R_1 \to R_2$ and $R_3 + R_1 \to R_3$: $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\ 0 & 1 & 1 & 3 \\ 0 & 2 & 2 & 6 \end{array}\right]$.`,
          String.raw`Zero out row 3 via $R_3 - 2R_2 \to R_3$ (REF), then clear above the row 2 pivot via $R_1 - R_2 \to R_1$ (RREF): $\left[\begin{array}{ccc|c} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$.`,
          String.raw`Column 3 is free; with $z = t \in \mathbb{R}$, we get $x = 1 - t$ and $y = 3 - t$. Check: $(1 - t) + (3 - t) + 2t = 4$, $2(1 - t) + 3(3 - t) + 5t = 11$, and $-(1 - t) + (3 - t) = 2$.`,
        ],
        answer: String.raw`Infinitely many solutions: $\{(1 - t,\; 3 - t,\; t) \mid t \in \mathbb{R}\}$.`,
      },
      {
        id: 'ch2-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Determine the consistency and solution set of $$\begin{cases} x + 3y - 2z = 4 \\ 2x + 5y - 3z = 7 \\ -x - 4y + 3z = -2 \end{cases}$$ using elementary row operations.`,
        steps: [
          String.raw`The $(1,1)$ pivot is $1$. Apply $R_2 - 2R_1 \to R_2$ ($(0, -1, 1 \mid -1)$) and $R_3 + R_1 \to R_3$ ($(0, -1, 1 \mid 2)$): $\left[\begin{array}{ccc|c} 1 & 3 & -2 & 4 \\ 0 & -1 & 1 & -1 \\ 0 & -1 & 1 & 2 \end{array}\right]$.`,
          String.raw`Scale $-R_2 \to R_2$ to obtain $\left[\begin{array}{ccc|c} 1 & 3 & -2 & 4 \\ 0 & 1 & -1 & 1 \\ 0 & -1 & 1 & 2 \end{array}\right]$.`,
          String.raw`Apply $R_3 + R_2 \to R_3$, turning row 3 into $(0, 0, 0 \mid 3)$—the contradiction $0 = 3$.`,
        ],
        answer: String.raw`The system is inconsistent; the solution set is $\varnothing$.`,
      },
      {
        id: 'ch2-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Completely classify $$\begin{cases} x + 2y + z = 1 \\ 2x + 5y + 2z = 3 \\ x + 2y + (k^2 - 8)z = k - 2 \end{cases}$$ for all $k \in \mathbb{R}$, and give the solution in every consistent case.`,
        hint: String.raw`Clear column 1 below the pivot first, then factor the resulting $k^2 - 9$ entry in row 3.`,
        steps: [
          String.raw`Apply $R_2 - 2R_1 \to R_2$ and $R_3 - R_1 \to R_3$: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & k^2 - 9 & k - 3 \end{array}\right]$.`,
          String.raw`Factor $k^2 - 9 = (k - 3)(k + 3)$ to isolate the critical values $k = 3$ and $k = -3$.`,
          String.raw`Case $k = 3$: row 3 is $(0, 0, 0 \mid 0)$. Setting $z = t \in \mathbb{R}$ gives $y = 1$ and $x = 1 - 2(1) - t = -1 - t$. Check: $(-1-t)+2+t=1$, $2(-1-t)+5+2t=3$, and $(-1-t)+2+t=1=3-2$.`,
          String.raw`Case $k = -3$: row 3 is $(0, 0, 0 \mid -6)$, giving $0 = -6$ (inconsistent, $\varnothing$).`,
          String.raw`Case $k \ne \pm 3$: divide row 3 to get $z = \frac{k - 3}{(k - 3)(k + 3)} = \frac{1}{k + 3}$, $y = 1$, and $x = 1 - 2 - \frac{1}{k + 3} = -\frac{k + 4}{k + 3}$. Check in equation 3: $-\frac{k + 4}{k + 3} + 2 + \frac{k^2 - 8}{k + 3} = \frac{k^2 - k - 12}{k + 3} + 2 = (k - 4) + 2 = k - 2$.`,
        ],
        answer: String.raw`$k \ne \pm 3$: unique solution $\left(-\frac{k + 4}{k + 3},\; 1,\; \frac{1}{k + 3}\right)$; $k = 3$: infinitely many $\{(-1 - t,\; 1,\; t) \mid t \in \mathbb{R}\}$; $k = -3$: no solution ($\varnothing$).`,
      },
    ],
  },
];
