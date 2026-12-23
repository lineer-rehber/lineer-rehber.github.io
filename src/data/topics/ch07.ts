import type { TopicContent } from '../../types/curriculum';

export const CH07_TOPICS: TopicContent[] = [
  {
    id: 'ch7-t1',
    chapterId: 'ch7',
    number: '7.1',
    title: 'Özdeğer, Özvektör ve Özuzay',
    shortSummary: 'T(x) = λx denklemi, özuzay alt uzayı ve köşegenleştirme gerek-yeter koşulu.',
    pdfPages: 'PDF s. 191–195',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Özdeğer (Karakteristik Değer) ve Özvektör (Karakteristik Vektör)',
        body: [
          '$T : V \\to V$ bir lineer dönüşüm olsun. $V$’deki **sıfırdan farklı** bir $\\mathbf{x} \\ne \\mathbf{0}$ vektörü için aşağıdaki eşitliği sağlayan $\\lambda$ sayısına $T$’nin bir **özdeğeri**, $\\mathbf{x}$ vektörüne ise $\\lambda$’ya karşılık gelen bir **özvektörü** denir.',
          'Bir $A$ kare matrisi için aynı koşul: $A\\mathbf{x} = \\lambda\\mathbf{x}$ ($\\mathbf{x} \\ne \\mathbf{0}$).',
        ],
        latex: String.raw`T(\mathbf{x}) = \lambda\mathbf{x} \quad (\mathbf{x} \ne \mathbf{0}), \qquad A\mathbf{x} = \lambda\mathbf{x} \quad (\mathbf{x} \ne \mathbf{0})`,
      },
      {
        type: 'paragraph',
        text: 'Bir $\\lambda$ özdeğerine ait tüm özvektörler ile sıfır vektörünün birleşimi $V$’nin bir alt uzayıdır ve **$\\lambda$ özdeğerinin özuzayı** ($E_\\lambda = \\operatorname{Çek}(A - \\lambda I_n)$) olarak adlandırılır. **Uyarı:** Sıfır vektörü özuzaya dahildir ancak tanım gereği **özvektör değildir**.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Köşegenleştirilebilirlik için Temel Kriter',
        body: [
          '$V$ sonlu boyutlu bir vektör uzayı ve $T : V \\to V$ bir lineer dönüşüm olsun. $T$’nin dönüşüm matrisinin bir **köşegen matris** olması için gerek ve yeter koşul, **$T$’nin özdeğerlerine karşılık gelen özvektörlerin $V$ için bir taban oluşturmasıdır**.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Klasik Örnekler',
        body: [
          '- Birim dönüşüm $I(\\mathbf{x}) = \\mathbf{x}$ için tek özdeğer $\\lambda = 1$’dir; sıfırdan farklı her vektör özvektördür.',
          '- Türev operatörü $D(f) = f\'$ için $D(e^{3x}) = 3e^{3x}$ olduğundan $\\lambda = 3$ bir özdeğer ve $e^{3x}$ ona karşılık gelen bir özvektördür.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t1-ex-01',
        title: 'Verilen Vektörün Özvektör Olup Olmadığını Kontrol Etme',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$$ matrisi için $\mathbf{v}_1 = (1, 1)$ ve $\mathbf{v}_2 = (1, 0)$ vektörlerinin özvektör olup olmadığını belirleyiniz.`,
        steps: [
          '$A\\mathbf{v}_1 = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 5 \\end{bmatrix} = 5\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = 5\\mathbf{v}_1$. Özdeğer $\\lambda = 5$ olarak elde edildiği için $\\mathbf{v}_1$ bir özvektördür.',
          '$A\\mathbf{v}_2 = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}$. Bu vektör $(1, 0)$’ın hiçbir skaler katı olmadığından $\\mathbf{v}_2$ özvektör değildir.',
        ],
        finalAnswer: String.raw`$\mathbf{v}_1 = (1, 1)$ özvektördür ($\lambda = 5$); $\mathbf{v}_2 = (1, 0)$ özvektör değildir.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$B = \begin{bmatrix} 2 & -3 \\ 1 & -2 \end{bmatrix}$$ matrisi için $\lambda = 1$ özdeğerine karşılık gelen özuzayı ($E_1$) bulunuz.`,
        steps: [
          '$(B - 1\\cdot I_2)\\mathbf{x} = \\mathbf{0} \\implies \\begin{bmatrix} 1 & -3 \\\\ 1 & -3 \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}$.',
          'Tek bağımsız denklem $x_1 - 3x_2 = 0 \\Rightarrow x_1 = 3x_2$.',
          '$x_2 = t \\in \\mathbb{R}$ alınırsa $\\mathbf{x} = t(3, 1)$.',
        ],
        answer: String.raw`$E_1 = \{t(3, 1) \mid t \in \mathbb{R}\}$; özuzay bazı $\{(3, 1)\}$.`,
      },
    ],
  },
  {
    id: 'ch7-t2',
    chapterId: 'ch7',
    number: '7.2',
    title: 'Karakteristik Polinom ve Katlı Kökler',
    shortSummary: '|A − λI| = 0 çözümü, benzerlikte değişmezlik, kübik kök bulma ve bağımsızlık.',
    pdfPages: 'PDF s. 196–210',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Karakteristik Matris, Polinom ve Denklem',
        body: [
          '$A$, $n \\times n$ kare matris olsun. $A - \\lambda I_n$ matrisine **karakteristik matris**, determinantına **karakteristik polinom** ve sıfıra eşitlenmesine **karakteristik denklem** denir:',
        ],
        latex: String.raw`p(\lambda) = \det(A - \lambda I_n) = 0`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Önemli Teoremler (Benzerlik ve Lineer Bağımsızlık)',
        body: [
          '1. **Özdeğerler:** $A$ matrisinin özdeğerleri karakteristik polinomun (reel uzayda reel) kökleridir.',
          '2. **Tabandan Bağımsızlık:** Benzer matrisler ($B = P^{-1}AP$) **aynı karakteristik polinoma** ve dolayısıyla aynı özdeğerlere sahiptir: $|A - \\lambda I| = |PBP^{-1} - \\lambda PP^{-1}| = |B - \\lambda I|$.',
          '3. **Bağımsızlık:** Bir $T : V_n \\to V_n$ dönüşümünün **birbirinden farklı** $\\lambda_1, \\lambda_2, \\dots, \\lambda_k$ özdeğerlerine karşılık gelen $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k$ özvektörleri **lineer bağımsızdır**.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Kübik Karakteristik Polinomlarda Kök Bulma (PDF s. 206–210)',
        body: [
          '$3 \\times 3$ matrislerde elde edilen 3. derece polinomun köklerini ararken önce **sabit terimin tam sayı bölenleri** ($\\pm 1, \\pm 2, \\dots$) yerine yazılarak bir kök ($\\lambda_1$) bulunur. Ardından polinom $(\\lambda - \\lambda_1)$ çarpanına bölünerek 2. derece denkleme indirgenir. Bir kök $1$ kez çıkarsa **basit**, $2$ kez çıkarsa **çift katlı**, $3$ kez çıkarsa **üç katlı özdeğer** denir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t2-ex-01',
        title: '3×3 Matriste Kübik Polinom ve Katlı Özdeğer Bulma',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{bmatrix}$$ matrisinin karakteristik polinomunu, özdeğerlerini ve katlılıklarını bulunuz.`,
        steps: [
          '$A - \\lambda I_3 = \\begin{bmatrix} 2 - \\lambda & 1 & 0 \\\\ 0 & 2 - \\lambda & 0 \\\\ 0 & 0 & -1 - \\lambda \\end{bmatrix}$ bir üst üçgen matristir.',
          'Determinant köşegen çarpımıdır: $p(\\lambda) = (2 - \\lambda)^2 (-1 - \\lambda) = 0$.',
          'Kökler: $\\lambda_1 = \\lambda_2 = 2$ (çift katlı) ve $\\lambda_3 = -1$ (basit).',
        ],
        finalAnswer: '$p(\\lambda) = (2-\\lambda)^2(-1-\\lambda)$; $\\lambda = 2$ (çift katlı), $\\lambda = -1$ (basit).',
      },
    ],
    tryIt: [
      {
        id: 'ch7-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$C = \begin{bmatrix} 3 & 2 \\ 1 & 4 \end{bmatrix}$$ matrisinin karakteristik polinomunu ve özdeğerlerini bulunuz. (Kontrol: $\lambda_1 + \lambda_2 = \operatorname{iz}(C)$ ve $\lambda_1\lambda_2 = \det(C)$.)`,
        steps: [
          '$|C - \\lambda I_2| = (3 - \\lambda)(4 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = 0$.',
          'Çarpanlara ayırma: $(\\lambda - 5)(\\lambda - 2) = 0 \\implies \\lambda_1 = 5$, $\\lambda_2 = 2$.',
          'Sağlama: $5 + 2 = 7 = \\operatorname{iz}(C)$ ve $5 \\cdot 2 = 10 = 12 - 2 = \\det(C)$.',
        ],
        answer: '$p(\\lambda) = \\lambda^2 - 7\\lambda + 10$; özdeğerler $\\lambda_1 = 5$, $\\lambda_2 = 2$.',
      },
    ],
  },
  {
    id: 'ch7-t3',
    chapterId: 'ch7',
    number: '7.3',
    title: 'Bir Matrisin Köşegenleştirilmesi',
    shortSummary: '5 adımlı algoritma, P⁻¹AP = D hesabı ve köşegenleştirilemeyen matris örnekleri.',
    pdfPages: 'PDF s. 211–233',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Köşegenleştirilebilir Matris',
        body: [
          '$n \\times n$ bir $A$ kare matrisi için $D = P^{-1}AP$ ifadesi bir **köşegen matris** olacak şekilde terslenebilir bir $P$ matrisi varsa $A$’ya **köşegenleştirilebilir** denir. $P$’nin sütunları lineer bağımsız özvektörler, $D$’nin esas köşegen elemanları ise **aynı sırayla** bu özvektörlere ait özdeğerlerdir.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: '5 Adımlı Köşegenleştirme Algoritması',
        body: [
          '1. Karakteristik polinom $p(\\lambda) = |A - \\lambda I_n|$’i yaz.',
          '2. $p(\\lambda) = 0$ denkleminin köklerini (özdeğerleri) bul. (Reel kökler toplamda $n$ tane değilse reel olarak köşegenleştirilemez.)',
          '3. Her $\\lambda$ için $(A - \\lambda I_n)\\mathbf{x} = \\mathbf{0}$ sistemini çözüp özvektörleri bul.',
          '4. Toplamda **$n$ adet lineer bağımsız özvektör** elde ediliyorsa $A$ köşegenleştirilebilir; edilmiyorsa **köşegenleştirilemez**.',
          '5. Özvektörleri sütun yaparak $P$ matrisini oluştur: $D = P^{-1}AP$ köşegen matrisi elde edilir.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Farklı Reel Özdeğerler Teoremi',
        body: [
          '$n \\times n$ bir $A$ matrisinin karakteristik polinomunun **$n$ adet birbirinden farklı reel kökü** varsa $A$ **kesinlikle köşegenleştirilebilir**.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Hızlı Kontrol: Katlı Özdeğerlerde Dikkat',
        body: [
          'Bir $\\lambda$ kökü $k$ katlıysa o özdeğere ait özuzayın boyutu $k$ olmalıdır ($\\dim E_\\lambda = k$). Eğer $\\dim E_\\lambda < k$ ise (ör. $\\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$ matrisinde $\\lambda = 2$ çift katlı ama yalnız 1 bağımsız özvektör var) matris **köşegenleştirilemez**.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t3-ex-01',
        title: '2×2 Matrisi Köşegenleştirme',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$$ matrisini köşegenleştirip $P$ ve $D = P^{-1}AP$ matrislerini bulunuz.`,
        steps: [
          'Karakteristik denklem: $(1 - \\lambda)(3 - \\lambda) - 8 = \\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1) = 0$. Özdeğerler $\\lambda_1 = 5$, $\\lambda_2 = -1$.',
          '$\\lambda_1 = 5$: $(A - 5I)\\mathbf{x} = \\begin{bmatrix} -4 & 4 \\\\ 2 & -2 \\end{bmatrix}\\mathbf{x} = \\mathbf{0} \\implies x_1 = x_2 \\implies \\mathbf{v}_1 = (1, 1)$.',
          '$\\lambda_2 = -1$: $(A + I)\\mathbf{x} = \\begin{bmatrix} 2 & 4 \\\\ 2 & 4 \\end{bmatrix}\\mathbf{x} = \\mathbf{0} \\implies x_1 = -2x_2 \\implies \\mathbf{v}_2 = (-2, 1)$.',
          '$P = \\begin{bmatrix} 1 & -2 \\\\ 1 & 1 \\end{bmatrix}$, $\\det(P) = 3 \\implies P^{-1} = \\frac{1}{3}\\begin{bmatrix} 1 & 2 \\\\ -1 & 1 \\end{bmatrix}$.',
          '$D = P^{-1}AP = \\frac{1}{3}\\begin{bmatrix} 1 & 2 \\\\ -1 & 1 \\end{bmatrix}\\begin{bmatrix} 5 & 2 \\\\ 5 & -1 \\end{bmatrix} = \\begin{bmatrix} 5 & 0 \\\\ 0 & -1 \\end{bmatrix}$.',
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$N = \begin{bmatrix} 4 & 3 \\ 0 & 4 \end{bmatrix}$$ matrisi köşegenleştirilebilir mi? Gerekçesini gösteriniz.`,
        steps: [
          'Üst üçgen olduğundan $\\lambda_1 = \\lambda_2 = 4$ (çift katlı özdeğer).',
          '$(N - 4I)\\mathbf{x} = \\begin{bmatrix} 0 & 3 \\\\ 0 & 0 \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\mathbf{0} \\implies x_2 = 0$.',
          'Özuzay $E_4 = \\{t(1, 0) \\mid t \\in \\mathbb{R}\\}$ yalnızca **1 boyutludur**.',
          '$\\mathbb{R}^2$ için $2$ bağımsız özvektör bulunamadığından köşegenleştirilemez.',
        ],
        answer: 'Hayır, köşegenleştirilemez ($\\dim E_4 = 1 < 2$).',
      },
    ],
  },
  {
    id: 'ch7-t4',
    chapterId: 'ch7',
    number: '7.4',
    title: 'Simetrik Matrisler ve Özdeğer Özellikleri',
    shortSummary: 'Simetrik matris teoremi (reel kök, dik özvektörler) ve temel özdeğer özellikleri.',
    pdfPages: 'PDF s. 234–239',
    blocks: [
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Simetrik Matrislerin Köşegenleştirilmesi',
        body: [
          '$A = [a_{ij}]_{n\\times n}$ bir reel **simetrik matris** ($A^T = A$) ise her zaman köşegenleştirilebilir ve şu güçlü özellikler sağlanır:',
          '1. Karakteristik polinomunun **bütün kökleri reeldir**.',
          '2. Farklı özdeğerlere karşılık gelen özvektörleri birbirine **ortogonaldir (diktir)**.',
          '3. Her **$k$ katlı** özdeğerin tam olarak **$k$ adet lineer bağımsız özvektörü** vardır ($\\dim E_\\lambda = k$; geometrik katlılık = cebirsel katlılık).',
          '4. $P^{-1}AP$ matrisi köşegen olup köşegen elemanları $A$’nın özdeğerleridir (hatta özvektörler ortonormal seçildiğinde $P^{-1} = P^T$ olur).',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Özdeğer ve Özvektörlerin Altın Kuralları (PDF s. 239)',
        body: [
          '1. Bir üst üçgen veya alt üçgen matrisin özdeğerleri **esas köşegen elemanlarıdır**.',
          '2. $A$ ve $A^T$ matrisleri **aynı özdeğerlere** sahiptir.',
          '3. Bir $A$ kare matrisi için $A^q = 0$ olacak şekilde bir $q$ pozitif tam sayısı varsa $A$’ya **nilpotent matris** denir; nilpotent matrisin **tek özdeğeri $\\lambda = 0$**’dır.',
          '4. **$\\det(A)$**, $\\mathbb{C}$ üzerinde karakteristik polinomun tüm köklerinin (katlılıklarıyla birlikte) **çarpımına** eşittir; **$\\operatorname{iz}(A)$** ise bu köklerin **toplamına** eşittir.',
          '5. $A$ matrisinin **regüler olmaması (singüler olması)** için gerek ve yeter koşul **$\\lambda = 0$’ın bir özdeğer olmasıdır**.',
          '6. $A$ köşegenleştirilebilirse **$A^T$** ve **$A^n$ ($n \\in \\mathbb{N}$)** matrisleri de köşegenleştirilebilir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t4-ex-01',
        title: 'Simetrik Matrisin Ortogonal Özvektörleri',
        problem: String.raw`$$S = \begin{bmatrix} 2 & 2 \\ 2 & 5 \end{bmatrix}$$ simetrik matrisinin özdeğerlerini ve özvektörlerini bulup özvektörlerin birbirine dik olduğunu doğrulayınız.`,
        steps: [
          '$|S - \\lambda I_2| = (2 - \\lambda)(5 - \\lambda) - 4 = \\lambda^2 - 7\\lambda + 6 = (\\lambda - 6)(\\lambda - 1) = 0$.',
          'Özdeğerler: $\\lambda_1 = 6$, $\\lambda_2 = 1$ (ikisi de reeldir).',
          '$\\lambda_1 = 6$: $(S - 6I)\\mathbf{x} = \\begin{bmatrix} -4 & 2 \\\\ 2 & -1 \\end{bmatrix}\\mathbf{x} = \\mathbf{0} \\implies \\mathbf{v}_1 = (1, 2)$.',
          '$\\lambda_2 = 1$: $(S - I)\\mathbf{x} = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}\\mathbf{x} = \\mathbf{0} \\implies \\mathbf{v}_2 = (-2, 1)$.',
          'Diklik kontrolü: $\\langle \\mathbf{v}_1, \\mathbf{v}_2 \\rangle = 1(-2) + 2(1) = 0 \\implies \\mathbf{v}_1 \\perp \\mathbf{v}_2$.',
        ],
        finalAnswer: String.raw`$\lambda_1 = 6 \to (1, 2)$, $\lambda_2 = 1 \to (-2, 1)$; $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = 0$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Bir $3 \times 3$ matrisin özdeğerleri $\lambda_1 = 2$, $\lambda_2 = -3$, $\lambda_3 = 5$ ise $\det(A)$, $\operatorname{iz}(A)$ ve $A$’nın terslenebilir olup olmadığını bulunuz.`,
        steps: [
          '$\\det(A) = 2 \\cdot (-3) \\cdot 5 = -30$.',
          '$\\operatorname{iz}(A) = 2 + (-3) + 5 = 4$.',
          '$\\lambda = 0$ bir özdeğer olmadığı (yani $\\det(A) = -30 \\ne 0$) için $A$ **terslenebilirdir (regülerdir)**.',
        ],
        answer: '$\\det(A) = -30$, $\\operatorname{iz}(A) = 4$; terslenebilirdir.',
      },
    ],
  },
];
