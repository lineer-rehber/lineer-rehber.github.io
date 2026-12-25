import type { TopicContent } from '../../../types/curriculum';

export const CH04A_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch4-t1',
    chapterId: 'ch4',
    number: '4.1',
    title: 'Vector Space Definition and 10 Axioms',
    shortSummary: 'Abstract vector space rules and examples: ℝⁿ, polynomials, matrices, and functions.',
    pdfPages: 'PDF pp. 94–98',
    blocks: [
      {
        type: 'heading',
        text: 'Why Go Beyond Arrows?',
      },
      {
        type: 'paragraph',
        text: String.raw`Adding two arrows tip to tail in the plane, adding like terms of two polynomials, adding corresponding entries of two $2 \times 2$ matrices, and scaling a continuous function by a real number look like four completely different tasks at first glance. Algebraically, however, all four obey the exact same ten rules. Rather than proving every theorem in linear algebra four separate times, we collect those shared rules into one abstract structure called a vector space, and we call its elements vectors.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ten Axioms of a Real Vector Space',
        body: [
          String.raw`Let $V$ be a nonempty set equipped with two operations: addition assigns a sum $\mathbf{u} + \mathbf{v}$ to each pair $\mathbf{u}, \mathbf{v} \in V$, and scalar multiplication assigns a product $\lambda\mathbf{u}$ to each real scalar $\lambda \in \mathbb{R}$ and each $\mathbf{u} \in V$. If the following 10 axioms hold for all $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ and all $\lambda, \mu \in \mathbb{R}$, then $V$ is a real vector space (the source PDF, pp. 94–95, also writes Axiom 4 with $\mathbf{x}$ as $\mathbf{x} + \mathbf{0} = \mathbf{0} + \mathbf{x} = \mathbf{x}$):`,
        ],
        latex: String.raw`\begin{aligned}
\text{Addition axioms (1–5):} & \\
1.\ & \mathbf{u} + \mathbf{v} \in V \quad \text{(closure under addition)} \\
2.\ & \mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u} \quad \text{(commutativity)} \\
3.\ & \mathbf{u} + (\mathbf{v} + \mathbf{w}) = (\mathbf{u} + \mathbf{v}) + \mathbf{w} \quad \text{(associativity)} \\
4.\ & \exists\,\mathbf{0} \in V:\ \mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u} \quad \text{(zero vector)} \\
5.\ & \forall\,\mathbf{u} \in V,\ \exists\,(-\mathbf{u}) \in V:\ \mathbf{u} + (-\mathbf{u}) = (-\mathbf{u}) + \mathbf{u} = \mathbf{0} \quad \text{(additive inverse)} \\
\text{Scalar multiplication axioms (6–10):} & \\
6.\ & \lambda\mathbf{u} \in V \quad \text{(closure under scalar multiplication)} \\
7.\ & \lambda(\mathbf{u} + \mathbf{v}) = \lambda\mathbf{u} + \lambda\mathbf{v} \quad \text{(distributivity over vectors)} \\
8.\ & (\lambda + \mu)\mathbf{u} = \lambda\mathbf{u} + \mu\mathbf{u} \quad \text{(distributivity over scalars)} \\
9.\ & \lambda(\mu\mathbf{u}) = (\lambda\mu)\mathbf{u} \quad \text{(scalar associativity)} \\
10.\ & 1 \cdot \mathbf{u} = \mathbf{u} \quad \text{(unit scalar)}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Reading the 10 Axioms by Their Algebraic Jobs',
      },
      {
        type: 'paragraph',
        text: String.raw`Grouping the axioms makes them easy to understand without rote memorization. First, the closure axioms (1 and 6) keep both operations from escaping the set $V$; for instance, scaling an integer pair by $1/2$ lands outside $\mathbb{Z}^2$, so closure breaks. Second, Axioms 2, 3, 4, and 5 make addition reliable: order and parentheses do not matter, a neutral zero vector exists, and every vector has a negative so subtraction works. Third, Axioms 7, 8, 9, and 10 keep addition and scaling compatible. Axiom 10 ($1 \cdot \mathbf{u} = \mathbf{u}$) can look trivial at first, yet without it a degenerate rule like $\lambda \odot \mathbf{u} = \mathbf{0}$ satisfies Axioms 1 through 9 and would falsely sneak in as a vector space.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Scalar Fields and a Small Notation Note in the Source PDF',
        body: [
          String.raw`If scalars are drawn from the complex numbers $\mathbb{C}$ instead of $\mathbb{R}$, the structure is called a complex vector space (PDF p. 94); unless stated otherwise, all scalars in this guide are real.`,
          String.raw`Also note a minor slip on PDF p. 98 when verifying Axiom 10 for continuous functions: the textbook writes the constant function $I(t) = 1$ in $(I \otimes f)(t) = I(t)f(t) = f(t)$. That describes multiplying two functions together, whereas Axiom 10 multiplies by the real scalar $1 \in \mathbb{R}$: $(1 \odot f)(t) = 1 \cdot f(t) = f(t)$.`,
        ],
      },
      {
        type: 'heading',
        text: 'The Five Classic Vector Spaces',
      },
      {
        type: 'table',
        headers: ['Vector Space', 'Typical Element', String.raw`Zero Vector ($\mathbf{0}$)`, 'Standard Addition / Scaling'],
        rows: [
          [String.raw`$\{\mathbf{0}\}$ (zero space)`, String.raw`Only $\mathbf{0}$`, String.raw`$\mathbf{0}$`, String.raw`$\mathbf{0} + \mathbf{0} = \mathbf{0}$, $\lambda \cdot \mathbf{0} = \mathbf{0}$`],
          [String.raw`$\mathbb{R}^n$`, String.raw`$(x_1, x_2, \dots, x_n)$`, String.raw`$(0, 0, \dots, 0)$`, String.raw`Componentwise addition and scaling`],
          [String.raw`$P_n(\mathbb{R})$ and $P(\mathbb{R})$`, String.raw`$a_0 + a_1 x + \cdots + a_n x^n$`, String.raw`Zero polynomial ($0$)`, String.raw`Coefficientwise on matching powers of $x$`],
          [String.raw`$M_{m\times n}(\mathbb{R})$`, String.raw`$m \times n$ real matrix`, String.raw`All-zero $m \times n$ matrix`, String.raw`Entrywise addition and scaling`],
          [String.raw`$C(\mathbb{R})$ and $F(\mathbb{R})$`, String.raw`Continuous / all real functions`, String.raw`Constant function $g(t) = 0$`, String.raw`Pointwise: $(f+g)(t)=f(t)+g(t)$, $(\lambda f)(t)=\lambda f(t)$`],
        ],
        caption: String.raw`The zero vector is not always the ordinary number $0$; it is whichever element acts as the additive identity in that space.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Notice a subtle point about $P_n(\mathbb{R})$: it contains all polynomials of degree at most $n$ together with the zero polynomial. When you add two polynomials, their highest-degree terms might cancel, dropping the degree, but the degree can never rise above $\max(\deg p_1, \deg p_2)$. That guarantees closure under addition. Likewise, the sum and real scalar multiple of continuous functions remain continuous, so $C(\mathbb{R})$ forms a vector space sitting inside $F(\mathbb{R})$, the space of all real-valued functions.`,
      },
      {
        type: 'heading',
        text: 'Basic Consequences Derived From the 10 Axioms',
      },
      {
        type: 'paragraph',
        text: String.raw`You may have noticed that familiar rules like $0 \cdot \mathbf{u} = \mathbf{0}$ and $(-1)\mathbf{u} = -\mathbf{u}$ do not appear on the list of 10 axioms. They are omitted on purpose: they are not extra assumptions, but theorems that follow logically from the axioms we already adopted.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Elementary Algebraic Properties of Vector Spaces',
        body: [
          String.raw`In every real vector space $V$, for all $\mathbf{u} \in V$ and $\lambda \in \mathbb{R}$:`,
          String.raw`1. The zero vector $\mathbf{0}$ is unique.`,
          String.raw`2. For each $\mathbf{u} \in V$, the additive inverse $-\mathbf{u}$ is unique.`,
          String.raw`3. $0 \cdot \mathbf{u} = \mathbf{0}$ (left $0$ is a real scalar; right $\mathbf{0}$ is the zero vector).`,
          String.raw`4. $\lambda \cdot \mathbf{0} = \mathbf{0}$.`,
          String.raw`5. $(-1)\mathbf{u} = -\mathbf{u}$.`,
          String.raw`6. If $\lambda \mathbf{u} = \mathbf{0}$, then either $\lambda = 0$ or $\mathbf{u} = \mathbf{0}$.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{(3) } 0\mathbf{u} &= (0 + 0)\mathbf{u} = 0\mathbf{u} + 0\mathbf{u} \quad \text{(Axiom 8)} \\
\implies \mathbf{0} = 0\mathbf{u} + (-(0\mathbf{u})) &= (0\mathbf{u} + 0\mathbf{u}) + (-(0\mathbf{u})) = 0\mathbf{u} + \mathbf{0} = 0\mathbf{u} \quad \text{(Axioms 5, 3, 4)} \\[6pt]
\text{(5) } (-1)\mathbf{u} + \mathbf{u} &= (-1)\mathbf{u} + 1\mathbf{u} = (-1 + 1)\mathbf{u} = 0\mathbf{u} = \mathbf{0} \quad \text{(Axioms 10, 8, and (3))} \\
&\implies (-1)\mathbf{u} = -\mathbf{u} \quad \text{(by uniqueness of the inverse)}
\end{aligned}`,
        caption: String.raw`The exact same cancellation proves (4): start with $\lambda\mathbf{0} = \lambda(\mathbf{0}+\mathbf{0}) = \lambda\mathbf{0} + \lambda\mathbf{0}$ and add $-(\lambda\mathbf{0})$ to both sides to get $\lambda\mathbf{0} = \mathbf{0}$.`,
      },
      {
        type: 'heading',
        text: 'Non-Standard Operations and Counterexample Diagnostics',
      },
      {
        type: 'table',
        headers: ['Candidate Structure', 'Failing Axiom', 'Concrete Counterexample'],
        rows: [
          [String.raw`$\mathbb{R}^+$ with standard $+$ and $\cdot$`, String.raw`6 (and 4, 5)`, String.raw`$(-1)\cdot 2 = -2 \notin \mathbb{R}^+$`],
          [String.raw`$\mathbb{Z}^2$ over $\mathbb{R}$ with standard $+, \cdot$`, String.raw`6 (scalar closure)`, String.raw`$\frac{1}{2}(1, 0) = (\frac{1}{2}, 0) \notin \mathbb{Z}^2$`],
          [String.raw`$\mathbb{R}^2$, standard $+$, $\lambda \odot (x, y) = (\lambda x, y)$`, String.raw`8 (scalar distributivity)`, String.raw`$2 \odot (1,1) = (2,1) \ne (2,2) = (1,1) \oplus (1,1)$`],
          [String.raw`$\mathbb{R}^2$, standard $+$, $\lambda \odot (x, y) = (\lambda x, 0)$`, String.raw`10 (unit scalar)`, String.raw`$1 \odot (1, 1) = (1, 0) \ne (1, 1)$`],
          [String.raw`$\mathbb{R}^2$, $(x_1,y_1)\oplus(x_2,y_2)=(x_1+x_2+1,y_1+y_2)$, standard $\cdot$`, String.raw`7 (vector distributivity)`, String.raw`$2((0,0)\oplus(0,0))=(2,0) \ne (1,0) = (0,0)\oplus(0,0)$`],
        ],
        caption: String.raw`One concrete counterexample is enough to prove a candidate fails to be a vector space.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'One Counterexample Kills, Ten Axioms Confirm',
        body: [
          String.raw`To prove a structure is a vector space, you must verify all 10 axioms using arbitrary vectors $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ and arbitrary scalars $\lambda, \mu \in \mathbb{R}$; checking one numeric example proves nothing.`,
          String.raw`Conversely, to disprove a vector space, exhibit a single failing axiom with explicit numbers where the two sides disagree. Also always find the true zero vector from Axiom 4 before testing Axiom 5—the zero vector need not look like $0$.`,
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Verify that $V$ is nonempty and write down the exact rules for $\oplus$ and $\odot$.`,
          String.raw`Check Axioms 1 and 6 (closure) first, since they fail most often.`,
          String.raw`Solve $\mathbf{u} \oplus \mathbf{e} = \mathbf{u}$ to locate the candidate zero vector and confirm $\mathbf{e} \in V$; only then solve $\mathbf{u} \oplus \mathbf{y} = \mathbf{e}$ for the negative.`,
          String.raw`When scalar multiplication looks unusual, probe Axioms 7, 8, and 10 with small numbers first, then prove them symbolically if they appear to hold.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t1-ex-01',
        title: 'Checking a Non-Standard Vector Space on Positive Reals',
        problem: String.raw`On the set of positive real numbers $V = \mathbb{R}^+$, define $x \oplus y = xy$ and $\lambda \odot x = x^\lambda$. Find the zero vector and additive inverse $-x$, and verify all 10 axioms.`,
        steps: [
          String.raw`Axioms 1 and 6 (closure): For any $x, y > 0$ and $\lambda \in \mathbb{R}$, both $xy > 0$ and $x^\lambda = e^{\lambda \ln x} > 0$, so both operations stay in $\mathbb{R}^+$.`,
          String.raw`Axioms 2 and 3 (commutativity and associativity): Ordinary multiplication of real numbers satisfies $x \oplus y = xy = yx = y \oplus x$ and $x \oplus (y \oplus z) = x(yz) = (xy)z = (x \oplus y) \oplus z$.`,
          String.raw`Axiom 4 (zero vector): Solve $x \oplus e = x$, meaning $xe = x$. Since $x > 0$ is nonzero, dividing yields $e = 1$, and $1 > 0$ confirms $1 \in \mathbb{R}^+$. Check: $x \oplus 1 = 1 \oplus x = x$.`,
          String.raw`Axiom 5 (additive inverse): Solve $x \oplus y = e$, meaning $xy = 1$, which gives $y = \frac{1}{x}$. Because $x > 0$, we have $\frac{1}{x} > 0$, so $-x = \frac{1}{x} \in \mathbb{R}^+$.`,
          String.raw`Axioms 7 and 8 (distributivity): Left: $\lambda \odot (x \oplus y) = (xy)^\lambda = x^\lambda y^\lambda = (\lambda \odot x) \oplus (\lambda \odot y)$. Right: $(\lambda + \mu) \odot x = x^{\lambda + \mu} = x^\lambda x^\mu = (\lambda \odot x) \oplus (\mu \odot x)$.`,
          String.raw`Axioms 9 and 10 (scalar associativity and unit scalar): $\lambda \odot (\mu \odot x) = (x^\mu)^\lambda = x^{\lambda\mu} = (\lambda\mu) \odot x$ and $1 \odot x = x^1 = x$. All 10 axioms hold, so $(\mathbb{R}^+, \oplus, \odot)$ is a real vector space.`,
        ],
        finalAnswer: String.raw`Yes, it is a real vector space. The zero vector is $1$, and the negative of $x$ is $1/x$.`,
      },
      {
        id: 'ch4-t1-ex-02',
        title: 'A Sneaky Non-Example Where 9 of 10 Axioms Hold',
        problem: String.raw`On $\mathbb{R}^2$, keep ordinary addition $(x_1, y_1) \oplus (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ and define $\lambda \odot (x, y) = (\lambda x, \lambda^2 y)$. Determine whether this is a real vector space.`,
        steps: [
          String.raw`Addition is standard, so Axioms 1–5 hold immediately. Scalar multiplication always outputs an element of $\mathbb{R}^2$, so Axiom 6 holds as well.`,
          String.raw`Surprisingly, Axiom 7 ($\lambda^2(y_1+y_2) = \lambda^2 y_1 + \lambda^2 y_2$), Axiom 9 ($\lambda^2(\mu^2 y) = (\lambda\mu)^2 y$), and Axiom 10 ($1^2 y = y$) also pass.`,
          String.raw`Check the remaining axiom, Axiom 8 (distributivity over scalars): the second component of $(\lambda + \mu) \odot \mathbf{u}$ is $(\lambda + \mu)^2 y = (\lambda^2 + 2\lambda\mu + \mu^2)y$, whereas $(\lambda \odot \mathbf{u}) \oplus (\mu \odot \mathbf{u})$ produces $(\lambda^2 + \mu^2)y$. The cross term $2\lambda\mu y$ breaks equality.`,
          String.raw`Give a concrete counterexample with $\mathbf{u} = (0, 1)$, $\lambda = 1$, $\mu = 1$: LHS is $(1 + 1) \odot (0, 1) = 2 \odot (0, 1) = (0, 2^2 \cdot 1) = (0, 4)$, while RHS is $(1 \odot (0, 1)) \oplus (1 \odot (0, 1)) = (0, 1) \oplus (0, 1) = (0, 2)$.`,
          String.raw`Since $(0, 4) \ne (0, 2)$, Axiom 8 fails and this is not a vector space.`,
        ],
        finalAnswer: String.raw`No, it is not a vector space (Axiom 8 fails).`,
      },
      {
        id: 'ch4-t1-ex-03',
        title: 'Proving Consequences Directly From the Axioms',
        problem: String.raw`Using only the 10 axioms and the established fact $\alpha \mathbf{0} = \mathbf{0}$, prove that in any real vector space $V$: (a) $\mathbf{u} + \mathbf{v} = \mathbf{u} + \mathbf{w} \implies \mathbf{v} = \mathbf{w}$ (cancellation), and (b) $\lambda \mathbf{u} = \mathbf{0} \implies \lambda = 0$ or $\mathbf{u} = \mathbf{0}$.`,
        steps: [
          String.raw`(a) Assume $\mathbf{u} + \mathbf{v} = \mathbf{u} + \mathbf{w}$. By Axiom 5, $-\mathbf{u} \in V$ exists; add it on the left to both sides: $(-\mathbf{u}) + (\mathbf{u} + \mathbf{v}) = (-\mathbf{u}) + (\mathbf{u} + \mathbf{w})$.`,
          String.raw`Regroup by Axiom 3: $((-\mathbf{u}) + \mathbf{u}) + \mathbf{v} = ((-\mathbf{u}) + \mathbf{u}) + \mathbf{w}$. Apply Axiom 5 to get $\mathbf{0} + \mathbf{v} = \mathbf{0} + \mathbf{w}$, and then Axiom 4 to conclude $\mathbf{v} = \mathbf{w}$.`,
          String.raw`(b) Suppose $\lambda \mathbf{u} = \mathbf{0}$. If $\lambda = 0$, the conclusion already holds. Otherwise $\lambda \ne 0$, so the real reciprocal $\frac{1}{\lambda} \in \mathbb{R}$ exists.`,
          String.raw`Scale both sides by $\frac{1}{\lambda}$: $\frac{1}{\lambda}(\lambda \mathbf{u}) = \frac{1}{\lambda}\mathbf{0}$. The right side equals $\mathbf{0}$ by $\alpha \mathbf{0} = \mathbf{0}$. The left side simplifies via Axiom 9 to $\left(\frac{1}{\lambda} \cdot \lambda\right)\mathbf{u} = 1 \cdot \mathbf{u}$, and via Axiom 10 to $\mathbf{u}$. Hence $\mathbf{u} = \mathbf{0}$.`,
        ],
        finalAnswer: String.raw`Both statements follow directly from the vector space axioms.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`On $\mathbb{R}^2$, define $(x_1, y_1) \oplus (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ and $\lambda \odot (x, y) = (\lambda x, y)$. Is this a vector space?`,
        hint: String.raw`Test Axiom 8 ($(\lambda + \mu)\odot \mathbf{u} = (\lambda\odot\mathbf{u}) \oplus (\mu\odot\mathbf{u})$) with small numbers.`,
        steps: [
          String.raw`Because scalar multiplication scales only the first coordinate, check Axiom 8 with $\mathbf{u} = (1, 1)$, $\lambda = 1$, $\mu = 1$.`,
          String.raw`LHS: $(1 + 1) \odot (1, 1) = 2 \odot (1, 1) = (2 \cdot 1,\, 1) = (2, 1)$.`,
          String.raw`RHS: $(1 \odot (1, 1)) \oplus (1 \odot (1, 1)) = (1, 1) \oplus (1, 1) = (2, 2)$.`,
          String.raw`Since $(2, 1) \ne (2, 2)$, Axiom 8 fails.`,
        ],
        answer: String.raw`No, it is not a vector space (Axiom 8 fails).`,
      },
      {
        id: 'ch4-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`On $\mathbb{R}^2$, keep standard addition and define $\lambda \odot (x, y) = (\lambda x, 0)$. Which axiom fails?`,
        hint: String.raw`Multiply $(0, 1)$ by the unit scalar $\lambda = 1$.`,
        steps: [
          String.raw`All of Axioms 1–9 actually hold (for example, both sides of Axiom 7 evaluate to $(\lambda(x_1+x_2), 0)$).`,
          String.raw`For Axiom 10 ($1 \odot \mathbf{u} = \mathbf{u}$), pick $\mathbf{u} = (0, 1)$: $1 \odot (0, 1) = (1 \cdot 0,\, 0) = (0, 0) \ne (0, 1)$.`,
          String.raw`That single counterexample rules out a vector space.`,
        ],
        answer: String.raw`No, Axiom 10 ($1 \odot \mathbf{u} = \mathbf{u}$) fails.`,
      },
      {
        id: 'ch4-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`On $V = \mathbb{R}$, define $x \oplus y = x + y - 1$ and $\lambda \odot x = 1 + \lambda(x - 1)$. Find the zero vector, the negative of $x = 5$, and verify Axiom 7.`,
        hint: String.raw`Solve $x \oplus e = x$ to find the zero vector.`,
        steps: [
          String.raw`Zero vector: $x \oplus e = x \implies x + e - 1 = x \implies e = 1 \in \mathbb{R}$. Check: $x \oplus 1 = x + 1 - 1 = x$.`,
          String.raw`Negative of $x = 5$: $5 \oplus y = e = 1 \implies 5 + y - 1 = 1 \implies y + 4 = 1 \implies y = -3$. Check: $5 \oplus (-3) = 5 - 3 - 1 = 1$.`,
          String.raw`Axiom 7 LHS: $\lambda \odot (x \oplus y) = 1 + \lambda((x + y - 1) - 1) = 1 + \lambda(x + y - 2) = 1 + \lambda x + \lambda y - 2\lambda$.`,
          String.raw`Axiom 7 RHS: $(\lambda \odot x) \oplus (\lambda \odot y) = (1 + \lambda(x - 1)) + (1 + \lambda(y - 1)) - 1 = 1 + \lambda x - \lambda + \lambda y - \lambda = 1 + \lambda x + \lambda y - 2\lambda$. Both sides match identically.`,
        ],
        answer: String.raw`The zero vector is $1$, the negative of $5$ is $-3$, and Axiom 7 holds for all $\lambda, x, y \in \mathbb{R}$.`,
      },
      {
        id: 'ch4-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`With ordinary pointwise addition and scalar multiplication, is $W = \{f : \mathbb{R} \to \mathbb{R} \mid f(0) = 1\}$ a real vector space?`,
        hint: String.raw`Check $(f + f)(0)$ for the constant function $f(t) = 1$, and evaluate the zero function at $0$.`,
        steps: [
          String.raw`The set is nonempty because the constant function $f(t) = 1$ satisfies $f(0) = 1$, so $f \in W$.`,
          String.raw`However, for any $f, g \in W$, $(f + g)(0) = f(0) + g(0) = 1 + 1 = 2 \ne 1$, so $f + g \notin W$ (Axiom 1 fails).`,
          String.raw`Scalar closure also fails since $(2f)(0) = 2 \cdot 1 = 2 \ne 1$ (Axiom 6), and the zero function satisfies $0(0) = 0 \ne 1$ (Axiom 4).`,
        ],
        answer: String.raw`No, it is not a vector space (Axioms 1, 4, and 6 fail).`,
      },
    ],
  },
  {
    id: 'ch4-t2',
    chapterId: 'ch4',
    number: '4.2',
    title: 'Subspaces',
    shortSummary: 'Subspace test: non-emptiness, closure under addition and scalar multiplication.',
    pdfPages: 'PDF pp. 98–100',
    blocks: [
      {
        type: 'heading',
        text: 'A Self-Contained Flat World Through the Origin',
      },
      {
        type: 'paragraph',
        text: String.raw`A subspace of a vector space $V$ is a flat subset passing through the origin that acts as a complete vector space in its own right. No matter how small it is inside $V$, adding any two vectors from the subset or stretching and flipping one by any real scalar never pushes you outside it.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '3-Step Subspace Test (Why 3 Conditions Replace All 10)',
        body: [
          String.raw`Let $W$ be a subset of a real vector space $V$. Commutativity, associativity, distributivity, and $1 \cdot \mathbf{x} = \mathbf{x}$ (Axioms 2, 3, 7, 8, 9, and 10) already hold for all elements of $V$, so $W$ inherits them automatically. The zero vector and additive inverses then follow for free from non-emptiness and scalar closure: once some $\mathbf{x} \in W$ exists, $\mathbf{0} = 0\mathbf{x} \in W$ and $-\mathbf{x} = (-1)\mathbf{x} \in W$.`,
          String.raw`Therefore only three checks are needed (PDF p. 99 assumes $W \ne \varnothing$ upfront and states conditions 2 and 3):`,
          String.raw`1. $\mathbf{0} \in W$ (the quickest way to check $W \ne \varnothing$).`,
          String.raw`2. For all $\mathbf{x}, \mathbf{y} \in W$, $\mathbf{x} + \mathbf{y} \in W$ (closure under addition).`,
          String.raw`3. For all $\mathbf{x} \in W$ and $\lambda \in \mathbb{R}$, $\lambda\mathbf{x} \in W$ (closure under scalar multiplication).`,
        ],
      },
      {
        type: 'diagram',
        diagramId: 'subspace-origin-plane',
        caption: String.raw`In $\mathbb{R}^2$, the line $y = mx$ passes through the origin and stays closed under addition and scaling; the shifted line $y = mx + 2$ misses the origin and fails immediately.`,
      },
      {
        type: 'heading',
        text: String.raw`All Possible Subspaces of $\mathbb{R}^2$ and $\mathbb{R}^3$`,
      },
      {
        type: 'list',
        items: [
          String.raw`Every vector space $V$ has at least two trivial subspaces: the zero subspace $\{\mathbf{0}\}$ and $V$ itself.`,
          String.raw`In $\mathbb{R}^2$, the only subspaces are $\{(0, 0)\}$, lines through the origin, and all of $\mathbb{R}^2$.`,
          String.raw`In $\mathbb{R}^3$, the only subspaces are $\{(0, 0, 0)\}$, lines through the origin, planes through the origin, and all of $\mathbb{R}^3$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'One-Line Combined Subspace Test',
        body: [
          String.raw`Steps 2 and 3 can be fused into one statement: $\mathbf{0} \in W$ and $\alpha\mathbf{u} + \beta\mathbf{v} \in W$ for all $\mathbf{u}, \mathbf{v} \in W$ and $\alpha, \beta \in \mathbb{R}$. Choosing $\alpha = \beta = 1$ recovers addition, and choosing $\beta = 0$ recovers scalar multiplication. Both versions are completely equivalent.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Classic Failure Patterns in $\mathbb{R}^n$, $P_n$, and $M_{n\times n}$`,
      },
      {
        type: 'table',
        headers: ['Space and Subset', 'Subspace?', 'Why / Quick Counterexample'],
        rows: [
          [String.raw`$\mathbb{R}^2$: $x + y = 1$`, 'No', String.raw`$(0, 0) \implies 0 \ne 1$ (misses origin)`],
          [String.raw`$\mathbb{R}^2$: $x^2 + y^2 = r^2$ ($r > 0$)`, 'No', String.raw`$(0, 0) \notin W$; $(r, 0) + (0, r) = (r, r)$ and $2(r, 0)$ leave the circle`],
          [String.raw`$\mathbb{R}^2$: $x \ge 0$ (half-plane)`, 'No', String.raw`$(1, 0) \in W$, but $(-1)(1, 0) = (-1, 0) \notin W$`],
          [String.raw`$\mathbb{R}^2$: $xy = 0$ (union of axes)`, 'No', String.raw`$(1, 0), (0, 1) \in W$, yet $(1, 1) \notin W$`],
          [String.raw`$P_2(\mathbb{R})$: polynomials of exact degree $2$`, 'No', String.raw`$0 \notin W$; also $(x^2 + x) + (-x^2) = x$ drops to degree $1$`],
          [String.raw`$M_{2\times 2}(\mathbb{R})$: invertible matrices`, 'No', String.raw`$0_{2\times 2} \notin W$; also $I_2 + (-I_2) = 0_{2\times 2}$`],
          [String.raw`$M_{2\times 2}(\mathbb{R})$: $\det(A) = 0$ (singular matrices)`, 'No', String.raw`$\begin{bmatrix}1&0\\0&0\end{bmatrix} + \begin{bmatrix}0&0\\0&1\end{bmatrix} = I_2$, $\det(I_2) = 1 \ne 0$`],
        ],
        caption: String.raw`Whenever a subset mentions a nonzero constant, inequality, square/product, exact degree, or determinant condition, test these counterexamples first.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Containing $\mathbf{0}$ Is Necessary, Not Sufficient',
        body: [
          String.raw`If $\mathbf{0} \notin W$, you can reject $W$ immediately without checking closure. The converse does not hold: curves like $y = x^2$ and unions like $xy = 0$ both contain the origin yet fail to be subspaces.`,
          String.raw`One more useful structural contrast: the intersection $W_1 \cap W_2$ of two subspaces is always a subspace, whereas their union $W_1 \cup W_2$ is usually not.`,
        ],
      },
      {
        type: 'heading',
        text: 'Step-by-Step Decision Workflow',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Check $\mathbf{0} \in W$ first; if it fails, stop and state the reason.`,
          String.raw`If you suspect the answer is no, construct one explicit counterexample (try a negative scalar, canceling leading terms, or adding two singular matrices).`,
          String.raw`If you suspect the answer is yes, never rely on specific numbers—take arbitrary $\mathbf{u}, \mathbf{v} \in W$ and arbitrary $\lambda \in \mathbb{R}$, and prove closure algebraically.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t2-ex-01',
        title: 'Subspace Test: A Plane Through the Origin in ℝ³',
        problem: String.raw`Determine whether $W = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 3z = 0\}$ is a subspace of $\mathbb{R}^3$.`,
        steps: [
          String.raw`Apply the 3-step test: (1) $\mathbf{0} \in W$, (2) closure under addition, (3) closure under scalar multiplication.`,
          String.raw`1. Zero vector: substitute $(0, 0, 0)$ into the equation to get $2(0) - 0 + 3(0) = 0$. Since the equation holds, $(0, 0, 0) \in W$.`,
          String.raw`2. Addition: take arbitrary $\mathbf{u} = (x_1, y_1, z_1) \in W$ and $\mathbf{v} = (x_2, y_2, z_2) \in W$, so $2x_1 - y_1 + 3z_1 = 0$ and $2x_2 - y_2 + 3z_2 = 0$. For $\mathbf{u} + \mathbf{v} = (x_1+x_2, y_1+y_2, z_1+z_2)$, regrouping gives $2(x_1+x_2) - (y_1+y_2) + 3(z_1+z_2) = (2x_1 - y_1 + 3z_1) + (2x_2 - y_2 + 3z_2) = 0 + 0 = 0$. Hence $\mathbf{u} + \mathbf{v} \in W$.`,
          String.raw`3. Scalar multiplication: for any $\lambda \in \mathbb{R}$, test $\lambda\mathbf{u} = (\lambda x_1, \lambda y_1, \lambda z_1)$ and factor out $\lambda$: $2(\lambda x_1) - (\lambda y_1) + 3(\lambda z_1) = \lambda(2x_1 - y_1 + 3z_1) = \lambda \cdot 0 = 0$. Hence $\lambda\mathbf{u} \in W$.`,
        ],
        finalAnswer: String.raw`Yes, $W$ is a subspace of $\mathbb{R}^3$ (a plane through the origin).`,
      },
      {
        id: 'ch4-t2-ex-02',
        title: 'Comparing Two Subsets of the Polynomial Space P₂(ℝ)',
        problem: String.raw`Inside $P_2(\mathbb{R})$, determine whether (a) $W_1 = \{p \in P_2(\mathbb{R}) \mid p(1) = 0\}$ and (b) $W_2 = \{p \in P_2(\mathbb{R}) \mid \deg(p) = 2\}$ are subspaces.`,
        steps: [
          String.raw`(a) Zero vector: the zero polynomial $z(x) = 0$ satisfies $z(1) = 0$, so $z \in W_1$.`,
          String.raw`Addition and scaling: for any $p, q \in W_1$ ($p(1) = 0$, $q(1) = 0$) and $\lambda \in \mathbb{R}$, we get $(p + q)(1) = p(1) + q(1) = 0 + 0 = 0$ and $(\lambda p)(1) = \lambda p(1) = \lambda \cdot 0 = 0$. Both remain in $W_1$, so $W_1$ is a subspace.`,
          String.raw`(b) For $W_2$, the zero polynomial does not have degree $2$, so $0 \notin W_2$ immediately disqualifies it.`,
          String.raw`Addition fails as well: $p(x) = x^2 + x$ and $q(x) = -x^2 + 3$ both lie in $W_2$, yet their sum $(p + q)(x) = x + 3$ has degree $1$ and falls outside $W_2$.`,
        ],
        finalAnswer: String.raw`(a) $W_1$ is a subspace; (b) $W_2$ is not a subspace.`,
      },
      {
        id: 'ch4-t2-ex-03',
        title: 'Symmetric Matrices as a Subspace of M₂ₓ₂(ℝ)',
        problem: String.raw`Show that $W = \{A \in M_{2\times 2}(\mathbb{R}) \mid A^T = A\}$ is a subspace of $M_{2\times 2}(\mathbb{R})$.`,
        steps: [
          String.raw`1. Zero vector: the transpose of $0_{2\times 2} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ is itself ($0_{2\times 2}^T = 0_{2\times 2}$), so $0_{2\times 2} \in W$.`,
          String.raw`2. Addition: take arbitrary $A, B \in W$, so $A^T = A$ and $B^T = B$. By linearity of transpose, $(A + B)^T = A^T + B^T = A + B$, so $A + B \in W$.`,
          String.raw`3. Scalar multiplication: for any $\lambda \in \mathbb{R}$, $(\lambda A)^T = \lambda A^T = \lambda A$, so $\lambda A \in W$.`,
          String.raw`In explicit form, every element looks like $\begin{bmatrix} a & b \\ b & c \end{bmatrix}$ ($a, b, c \in \mathbb{R}$); all three subspace criteria hold.`,
        ],
        finalAnswer: String.raw`Yes, symmetric $2 \times 2$ matrices form a subspace of $M_{2\times 2}(\mathbb{R})$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Is the first quadrant $S = \{(x, y) \in \mathbb{R}^2 \mid x \ge 0,\; y \ge 0\}$ a subspace of $\mathbb{R}^2$?`,
        hint: String.raw`The first two criteria hold; test a negative scalar.`,
        steps: [
          String.raw`$(0, 0) \in S$, and adding two pairs of nonnegative numbers gives another pair of nonnegative numbers, so addition is closed.`,
          String.raw`For scalar closure, pick $\mathbf{u} = (1, 2) \in S$ and $\lambda = -1 \in \mathbb{R}$.`,
          String.raw`Computing $(-1)(1, 2) = (-1, -2)$ yields negative entries, so $(-1, -2) \notin S$.`,
        ],
        answer: String.raw`No, it is not closed under scalar multiplication.`,
      },
      {
        id: 'ch4-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Is $W = \{A \in M_{n\times n}(\mathbb{R}) \mid \operatorname{tr}(A) = 0\}$ (trace-zero square matrices) a subspace of $M_{n\times n}(\mathbb{R})$?`,
        hint: String.raw`Use linearity of the trace: $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ and $\operatorname{tr}(\lambda A) = \lambda\operatorname{tr}(A)$.`,
        steps: [
          String.raw`1. All diagonal entries of $0_{n\times n}$ are $0$, so $\operatorname{tr}(0_{n\times n}) = 0$, giving $0_{n\times n} \in W$.`,
          String.raw`2. For arbitrary $A, B \in W$ ($\operatorname{tr}(A) = 0$, $\operatorname{tr}(B) = 0$), $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B) = 0 + 0 = 0$, so $A + B \in W$.`,
          String.raw`3. For any $\lambda \in \mathbb{R}$, $\operatorname{tr}(\lambda A) = \lambda\operatorname{tr}(A) = \lambda \cdot 0 = 0$, so $\lambda A \in W$.`,
        ],
        answer: String.raw`Yes, $W$ is a subspace.`,
      },
      {
        id: 'ch4-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Show that a circle centered at the origin with radius $r > 0$, $C = \{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 = r^2\}$, is not a subspace of $\mathbb{R}^2$. (Would the answer change if $r = 0$?)`,
        hint: String.raw`Test the origin and the points $(r, 0)$ and $(0, r)$ on the circle.`,
        steps: [
          String.raw`At $(0, 0)$, we get $0^2 + 0^2 = 0 \ne r^2$ (since $r > 0$), so $(0, 0) \notin C$; the subspace test fails immediately.`,
          String.raw`Closure also fails: $(r, 0), (0, r) \in C$, yet their sum $(r, r)$ gives $r^2 + r^2 = 2r^2 \ne r^2$, and the scalar multiple $2(r, 0) = (2r, 0)$ gives $4r^2 \ne r^2$.`,
          String.raw`Edge case: if $r = 0$, then $x^2 + y^2 = 0$ has only the solution $(0, 0)$, which is the zero subspace, so yes, it would be a subspace.`,
        ],
        answer: String.raw`For $r > 0$, it is not a subspace (misses the origin and fails both closures); for $r = 0$, $\{(0, 0)\}$ is the zero subspace.`,
      },
    ],
  },
  {
    id: 'ch4-t3',
    chapterId: 'ch4',
    number: '4.3',
    title: 'Linear Combinations and Span',
    shortSummary: 'Combining vectors linearly and describing the subspace spanned by a set.',
    pdfPages: 'PDF pp. 100–102',
    blocks: [
      {
        type: 'heading',
        text: 'Intuition: Mixing Directions and Every Reachable Destination',
      },
      {
        type: 'paragraph',
        text: String.raw`Picture a handful of allowed movement vectors starting at the origin. Scaling one forward, reversing another by half, and adding the results produces a linear combination. The collection of every destination you can reach as those weights run freely over all real numbers is the span of the set.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Combination and Span',
        body: [
          String.raw`Let $S = \{\mathbf{w}_1, \mathbf{w}_2, \dots, \mathbf{w}_k\} \subseteq V$ be a nonempty set. Any vector of the form $c_1\mathbf{w}_1 + c_2\mathbf{w}_2 + \cdots + c_k\mathbf{w}_k$ with real scalars $c_1, c_2, \dots, c_k \in \mathbb{R}$ is called a linear combination of the vectors in $S$, and the scalars $c_i$ are its coefficients.`,
          String.raw`The set of all possible linear combinations of $S$ is called the span of $S$, denoted $\operatorname{span}(S)$ or $\operatorname{span}\{\mathbf{w}_1, \dots, \mathbf{w}_k\}$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'The Span Is Always the Smallest Subspace Containing $S$',
        body: [
          String.raw`For any nonempty set $S = \{\mathbf{w}_1, \dots, \mathbf{w}_k\} \subseteq V$, $\operatorname{span}(S)$ is a subspace of $V$, and it is the smallest subspace of $V$ that contains $S$.`,
          String.raw`Short proof: setting every $c_i = 0$ puts $\mathbf{0} = 0\mathbf{w}_1 + \cdots + 0\mathbf{w}_k \in \operatorname{span}(S)$. Adding two combinations yields $\sum c_i\mathbf{w}_i + \sum d_i\mathbf{w}_i = \sum (c_i + d_i)\mathbf{w}_i$, and scaling yields $\lambda \sum c_i\mathbf{w}_i = \sum (\lambda c_i)\mathbf{w}_i$, both of which stay in $\operatorname{span}(S)$. Finally, any subspace $U$ containing $S$ must contain every linear combination of $S$ by closure, so $\operatorname{span}(S) \subseteq U$.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Standard Unit Vectors and Geometric Shapes of $\operatorname{span}(S)$`,
      },
      {
        type: 'paragraph',
        text: String.raw`The most familiar spanning sets are the standard unit vectors of $\mathbb{R}^n$: $\mathbf{e}_1 = (1, 0, \dots, 0)$, $\mathbf{e}_2 = (0, 1, \dots, 0)$, $\dots$, $\mathbf{e}_n = (0, 0, \dots, 1)$. Every $\mathbf{x} = (x_1, x_2, \dots, x_n) \in \mathbb{R}^n$ decomposes as $\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + \cdots + x_n\mathbf{e}_n$, so $\operatorname{span}\{\mathbf{e}_1, \dots, \mathbf{e}_n\} = \mathbb{R}^n$. In $\mathbb{R}^3$, these are written $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$, and $\mathbf{k} = (0, 0, 1)$.`,
      },
      {
        type: 'table',
        headers: ['Vectors in $S$', 'Ambient Space', String.raw`Geometric Picture of $\operatorname{span}(S)$`],
        rows: [
          [String.raw`$\{\mathbf{0}\}$`, 'Any space', String.raw`Just the origin`],
          [String.raw`$1$ nonzero vector`, String.raw`$\mathbb{R}^2$ or $\mathbb{R}^3$`, String.raw`A line through the origin`],
          [String.raw`$2$ collinear (parallel) vectors`, String.raw`$\mathbb{R}^2$ or $\mathbb{R}^3$`, String.raw`Still just that same line`],
          [String.raw`$2$ non-collinear vectors`, String.raw`$\mathbb{R}^2$`, String.raw`All of $\mathbb{R}^2$`],
          [String.raw`$2$ non-collinear vectors`, String.raw`$\mathbb{R}^3$`, String.raw`A plane through the origin`],
          [String.raw`$3$ coplanar vectors`, String.raw`$\mathbb{R}^3$`, String.raw`Still just that plane (or a line)`],
          [String.raw`$3$ non-coplanar vectors`, String.raw`$\mathbb{R}^3$`, String.raw`All of $\mathbb{R}^3$`],
        ],
        caption: String.raw`The size of the span depends on how many genuinely distinct directions $S$ provides, not merely how many vectors it contains.`,
      },
      {
        type: 'diagram',
        diagramId: 'span-vs-independence',
        caption: String.raw`When $\mathbf{v}_3$ lies inside $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$, adding it does not enlarge the plane; once $\mathbf{v}_3$ points out of the plane, the three vectors span all of $\mathbb{R}^3$.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'When Do Two Vectors Span a Plane?',
        body: [
          String.raw`On PDF p. 101, the textbook remarks that for two vectors $\mathbf{x}, \mathbf{y}$ based at the origin, $\operatorname{span}\{\mathbf{x}, \mathbf{y}\}$ is the plane containing them. That holds only when both vectors are nonzero and neither is a scalar multiple of the other. If $\mathbf{x} = (1, 2, 3)$ and $\mathbf{y} = (2, 4, 6)$, their span collapses to a single line.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Equivalent Spanning Sets',
        body: [
          String.raw`For nonempty subsets $S_1, S_2 \subseteq V$, we have $\operatorname{span}(S_1) = \operatorname{span}(S_2)$ if and only if every vector in $S_1$ is a linear combination of vectors in $S_2$ and every vector in $S_2$ is a linear combination of vectors in $S_1$.`,
          String.raw`Practically, inserting or deleting a redundant vector already obtainable from the others leaves the span unchanged.`,
        ],
      },
      {
        type: 'heading',
        text: 'Testing Span Algebraically With an Augmented Matrix',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Asking whether $\mathbf{v} \in \operatorname{span}\{\mathbf{w}_1, \dots, \mathbf{w}_k\}$ is equivalent to asking whether $c_1\mathbf{w}_1 + \cdots + c_k\mathbf{w}_k = \mathbf{v}$ has a solution.`,
          String.raw`In $\mathbb{R}^m$, place the vectors of $S$ as columns to build the augmented matrix $[\mathbf{w}_1\ \cdots\ \mathbf{w}_k \mid \mathbf{v}]$.`,
          String.raw`Row-reduce to echelon form: if the system is consistent (no row of the form $[0\ \cdots\ 0 \mid \text{nonzero}]$), then $\mathbf{v} \in \operatorname{span}(S)$, and the solution gives the required weights $c_i$.`,
          String.raw`To test whether $S$ spans all of $\mathbb{R}^m$, replace $\mathbf{v}$ by a general $(b_1, \dots, b_m)$; consistency for every $\mathbf{b}$ holds iff $A = [\mathbf{w}_1\ \cdots\ \mathbf{w}_k]$ has a pivot in every row ($\operatorname{rank}(A) = m$).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t3-ex-01',
        title: 'Expressing a Vector as a Linear Combination',
        problem: String.raw`Determine whether $\mathbf{v} = (5, 3)$ is a linear combination of $\mathbf{u}_1 = (1, 2)$ and $\mathbf{u}_2 = (2, -1)$.`,
        steps: [
          String.raw`By definition, look for scalars $c_1, c_2 \in \mathbb{R}$ satisfying $c_1(1, 2) + c_2(2, -1) = (5, 3)$.`,
          String.raw`Equate components to obtain the system: (1) $c_1 + 2c_2 = 5$ and (2) $2c_1 - c_2 = 3$.`,
          String.raw`Eliminate $c_2$: multiply (2) by $2$ ($4c_1 - 2c_2 = 6$) and add to (1) to get $5c_1 = 11$, so $c_1 = \frac{11}{5}$.`,
          String.raw`Substitute $c_1 = \frac{11}{5}$ into (2): $c_2 = 2\left(\frac{11}{5}\right) - 3 = \frac{22}{5} - \frac{15}{5} = \frac{7}{5}$.`,
          String.raw`Check: $\frac{11}{5}(1, 2) + \frac{7}{5}(2, -1) = \left(\frac{11 + 14}{5}, \frac{22 - 7}{5}\right) = \left(\frac{25}{5}, \frac{15}{5}\right) = (5, 3)$.`,
        ],
        finalAnswer: String.raw`Yes; $\mathbf{v} = \frac{11}{5}\mathbf{u}_1 + \frac{7}{5}\mathbf{u}_2$.`,
      },
      {
        id: 'ch4-t3-ex-02',
        title: 'Span Membership and Plane Condition via Augmented Matrix',
        problem: String.raw`Let $S = \{(1, 1, 2), (2, 3, 5), (0, 1, 1)\}$. (a) Find the condition on $(a, b, c) \in \mathbb{R}^3$ for $(a, b, c) \in \operatorname{span}(S)$. (b) Decide whether $\mathbf{v} = (3, 1, 5)$ and $\mathbf{v}' = (3, 1, 4)$ lie in $\operatorname{span}(S)$.`,
        steps: [
          String.raw`Form the augmented matrix with the vectors as columns: $\left[\begin{array}{ccc|c} 1 & 2 & 0 & a \\ 1 & 3 & 1 & b \\ 2 & 5 & 1 & c \end{array}\right]$.`,
          String.raw`Clear below pivot 1 ($R_2 \leftarrow R_2 - R_1$, $R_3 \leftarrow R_3 - 2R_1$): $\left[\begin{array}{ccc|c} 1 & 2 & 0 & a \\ 0 & 1 & 1 & b - a \\ 0 & 1 & 1 & c - 2a \end{array}\right]$.`,
          String.raw`Clear below pivot 2 ($R_3 \leftarrow R_3 - R_2$): $\left[\begin{array}{ccc|c} 1 & 2 & 0 & a \\ 0 & 1 & 1 & b - a \\ 0 & 0 & 0 & c - a - b \end{array}\right]$.`,
          String.raw`The system is consistent iff the right entry of row 3 vanishes: $c - a - b = 0$, i.e., $a + b - c = 0$, which is a plane through the origin.`,
          String.raw`(b) For $\mathbf{v} = (3, 1, 5)$, $c - a - b = 5 - 3 - 1 = 1 \ne 0$, so the system is inconsistent and $\mathbf{v} \notin \operatorname{span}(S)$.`,
          String.raw`For $\mathbf{v}' = (3, 1, 4)$, $c - a - b = 4 - 3 - 1 = 0$, so the system is consistent and $\mathbf{v}' \in \operatorname{span}(S)$. (Setting $c_3 = 0$ yields $c_2 = 1 - 3 = -2$ and $c_1 = 3 - 2(-2) = 7$; check: $7(1,1,2) - 2(2,3,5) = (3,1,4)$.)`,
        ],
        finalAnswer: String.raw`(a) $\operatorname{span}(S) = \{(a, b, c) \in \mathbb{R}^3 \mid a + b - c = 0\}$. (b) $\mathbf{v} \notin \operatorname{span}(S)$, while $\mathbf{v}' \in \operatorname{span}(S)$.`,
      },
      {
        id: 'ch4-t3-ex-03',
        title: 'Linear Combination in the Polynomial Space P₂(ℝ)',
        problem: String.raw`In $P_2(\mathbb{R})$, express $p(x) = 3x^2 - x + 5$ as a linear combination of $p_1(x) = x^2 + 1$, $p_2(x) = x^2 - x$, and $p_3(x) = x + 2$.`,
        steps: [
          String.raw`Expand $c_1(x^2 + 1) + c_2(x^2 - x) + c_3(x + 2) = 3x^2 - x + 5$ and group like powers: $(c_1 + c_2)x^2 + (-c_2 + c_3)x + (c_1 + 2c_3) = 3x^2 - x + 5$.`,
          String.raw`Match coefficients of $x^2, x, 1$ into an augmented matrix: $\left[\begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 0 & -1 & 1 & -1 \\ 1 & 0 & 2 & 5 \end{array}\right]$.`,
          String.raw`Row-reduce: $R_3 \leftarrow R_3 - R_1$ turns row 3 into $[0\ -1\ 2 \mid 2]$; then $R_3 \leftarrow R_3 - R_2$ gives $[0\ 0\ 1 \mid 3]$.`,
          String.raw`Back-substitute: row 3 gives $c_3 = 3$; row 2 gives $-c_2 + 3 = -1 \implies c_2 = 4$; row 1 gives $c_1 + 4 = 3 \implies c_1 = -1$.`,
          String.raw`Check: $(-1)(x^2 + 1) + 4(x^2 - x) + 3(x + 2) = (-x^2 - 1) + (4x^2 - 4x) + (3x + 6) = 3x^2 - x + 5$.`,
        ],
        finalAnswer: String.raw`$p(x) = -p_1(x) + 4p_2(x) + 3p_3(x)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Does $S = \{(1, 2), (2, 4)\}$ span $\mathbb{R}^2$? If not, describe $\operatorname{span}(S)$ geometrically.`,
        hint: String.raw`Notice that the second vector is a scalar multiple of the first.`,
        steps: [
          String.raw`Since $(2, 4) = 2(1, 2)$, any linear combination collapses to $c_1(1, 2) + c_2(2, 4) = (c_1 + 2c_2)(1, 2) = t(1, 2) = (t, 2t)$ ($t \in \mathbb{R}$).`,
          String.raw`Every reachable vector satisfies $y = 2x$. In particular, $(1, 0)$ fails $0 = 2(1)$, so $(1, 0) \notin \operatorname{span}(S)$.`,
          String.raw`Thus $S$ does not span all of $\mathbb{R}^2$; it spans only the line $y = 2x$ through the origin.`,
        ],
        answer: String.raw`No; $\operatorname{span}(S)$ is the line $y = 2x$ through the origin.`,
      },
      {
        id: 'ch4-t3-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find $k$ such that $\mathbf{v} = (1, 4, k)$ belongs to $\operatorname{span}\{(1, 2, -1), (0, 1, 2)\}$.`,
        hint: String.raw`Solve $c_1(1, 2, -1) + c_2(0, 1, 2) = (1, 4, k)$ from the first two components, then substitute into the third.`,
        steps: [
          String.raw`Equate components: (1) $c_1 = 1$, (2) $2c_1 + c_2 = 4$, (3) $-c_1 + 2c_2 = k$.`,
          String.raw`Substitute $c_1 = 1$ into (2): $2(1) + c_2 = 4 \implies c_2 = 2$.`,
          String.raw`Substitute both scalars into (3): $k = -1 + 2(2) = -1 + 4 = 3$.`,
          String.raw`Check: $1(1, 2, -1) + 2(0, 1, 2) = (1, 4, 3)$.`,
        ],
        answer: String.raw`$k = 3$.`,
      },
      {
        id: 'ch4-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Does $S = \{(1, 0, 1), (0, 1, 1), (1, 1, 0)\}$ span all of $\mathbb{R}^3$?`,
        hint: String.raw`Put the vectors as columns of $A$, row-reduce to echelon form, and check whether every row has a pivot.`,
        steps: [
          String.raw`Form the matrix $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}$.`,
          String.raw`Apply $R_3 \leftarrow R_3 - R_1$ to get $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 1 & -1 \end{bmatrix}$.`,
          String.raw`Apply $R_3 \leftarrow R_3 - R_2$ to reach echelon form $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -2 \end{bmatrix}$.`,
          String.raw`There is a pivot in every row ($\operatorname{rank}(A) = 3$), so $A\mathbf{x} = \mathbf{b}$ is consistent for every $\mathbf{b} \in \mathbb{R}^3$. Hence $S$ spans $\mathbb{R}^3$.`,
        ],
        answer: String.raw`Yes, $S$ spans all of $\mathbb{R}^3$.`,
      },
    ],
  },
];
