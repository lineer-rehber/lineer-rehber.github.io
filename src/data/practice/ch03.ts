import type { PracticeQuestion } from '../../types/curriculum';

export const CH03_PRACTICE: PracticeQuestion[] = [
  {
    id: 'ch3-pr-01',
    chapterId: 'ch3',
    topicRef: '3.1 Determinant Hesabı',
    difficulty: 'Temel',
    prompt: String.raw`$$\begin{vmatrix} x - 1 & 2 \\ 3 & x + 4 \end{vmatrix} = 0$$ denklemini sağlayan $x$ değerlerini bulunuz.`,
    steps: [
      'Determinant açılımı: $(x - 1)(x + 4) - 6 = 0$.',
      'Düzenlersek: $x^2 + 3x - 4 - 6 = 0 \\Rightarrow x^2 + 3x - 10 = 0$.',
      'Çarpanlara ayırma: $(x + 5)(x - 2) = 0$.',
    ],
    answer: '$x = -5$ veya $x = 2$.',
  },
  {
    id: 'ch3-pr-02',
    chapterId: 'ch3',
    topicRef: '3.1 Kofaktör Açılımı',
    difficulty: 'Orta',
    prompt: String.raw`$$A = \begin{bmatrix} 2 & 0 & -1 & 3 \\ 0 & 3 & 0 & 0 \\ 1 & 2 & 4 & 0 \\ -1 & 5 & 2 & 0 \end{bmatrix}$$ matrisinin determinantını uygun satır/sütun açılımıyla hesaplayınız.`,
    steps: [
      'Önce 2. satıra göre açalım: $\\det(A) = 3(-1)^{2+2}\\begin{vmatrix} 2 & -1 & 3 \\\\ 1 & 4 & 0 \\\\ -1 & 2 & 0 \\end{vmatrix}$.',
      'Kalan $3\\times 3$ determinantı 3. sütuna göre açalım: $3 \\cdot 3(-1)^{1+3}\\begin{vmatrix} 1 & 4 \\\\ -1 & 2 \\end{vmatrix}$.',
      'Sonuç: $9 \\cdot (2 - (-4)) = 9 \\cdot 6 = 54$.',
    ],
    answer: '$\\det(A) = 54$.',
  },
  {
    id: 'ch3-pr-03',
    chapterId: 'ch3',
    topicRef: '3.2 Determinant Özellikleri',
    difficulty: 'Orta',
    prompt: String.raw`$A$ ve $B$, $4 \times 4$ kare matrisler ve $\det(A) = -2$, $\det(B) = 3$ olduğuna göre $\det(3 A^{-1} B^T A^2)$ değerini hesaplayınız.`,
    steps: [
      'Skaleri dışarı çıkaralım ($n=4$): $3^4 \\det(A^{-1} B^T A^2) = 81 \\det(A^{-1}) \\det(B^T) (\\det A)^2$.',
      'Sadeleştirme: $81 \\cdot \\frac{1}{\\det A} \\cdot \\det(B) \\cdot (\\det A)^2 = 81 \\cdot \\det(A) \\cdot \\det(B)$.',
      'Sayısal değer: $81 \\cdot (-2) \\cdot 3 = -486$.',
    ],
    answer: '$-486$.',
  },
  {
    id: 'ch3-pr-04',
    chapterId: 'ch3',
    topicRef: '3.2 Özellikler',
    difficulty: 'Temel',
    prompt: String.raw`$$K = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$$ matrisinin determinantının $0$ olduğunu uzun açılım yapmadan satır işlemleriyle gösteriniz.`,
    steps: [
      '$-R_1 + R_2 \\to R_2$ ve $-R_1 + R_3 \\to R_3$ işlemlerini uygularız.',
      'Yeni matris: $\\begin{bmatrix} 1 & 2 & 3 \\\\ 3 & 3 & 3 \\\\ 6 & 6 & 6 \\end{bmatrix}$.',
      '3. satır, 2. satırın tam $2$ katı (orantılı) olduğundan Özellik 6 gereği $\\det(K) = 0$.',
    ],
    answer: '$\\det(K) = 0$ (satırlar orantılıdır).',
  },
  {
    id: 'ch3-pr-05',
    chapterId: 'ch3',
    topicRef: '3.3 Ek Matris',
    difficulty: 'Orta',
    prompt: String.raw`$$M = \begin{bmatrix} 2 & -1 & 1 \\ 0 & 3 & -2 \\ 1 & 0 & 1 \end{bmatrix}$$ için önce tüm kofaktörleri hesaplayarak $\operatorname{adj}(M)$ ek matrisini yazınız, ardından $M \cdot \operatorname{adj}(M) = \det(M) I_3$ yardımıyla $M^{-1}$ matrisini elde ediniz.`,
    steps: [
      '$\\det(M)$ (1. sütun): $2(3-0) + 1(2-3) = 6 - 1 = 5$.',
      'Kofaktörler: $A_{11}=3, A_{12}=-2, A_{13}=-3$; $A_{21}=1, A_{22}=1, A_{23}=-1$; $A_{31}=-1, A_{32}=4, A_{33}=6$.',
      'Transpoz alarak: $\\operatorname{adj}(M) = \\begin{bmatrix} 3 & 1 & -1 \\\\ -2 & 1 & 4 \\\\ -3 & -1 & 6 \\end{bmatrix}$.',
      '$M^{-1} = \\frac{1}{5}\\operatorname{adj}(M)$.',
    ],
    answer: String.raw`$\operatorname{adj}(M) = \begin{bmatrix} 3 & 1 & -1 \\ -2 & 1 & 4 \\ -3 & -1 & 6 \end{bmatrix}$, $M^{-1} = \frac{1}{5}\operatorname{adj}(M)$.`,
  },
  {
    id: 'ch3-pr-06',
    chapterId: 'ch3',
    topicRef: '3.4 Cramer Metodu',
    difficulty: 'İleri',
    prompt: String.raw`$$\begin{cases} 2x - y + z = 5 \\ x + 3y - z = 2 \\ 3x + y + 2z = 11 \end{cases}$$ sistemini Cramer yöntemiyle çözünüz.`,
    steps: [
      '$D = \\begin{vmatrix} 2 & -1 & 1 \\\\ 1 & 3 & -1 \\\\ 3 & 1 & 2 \\end{vmatrix} = (12 + 3 + 1) - (9 - 2 - 2) = 16 - 5 = 11$.',
      '$D_x = \\begin{vmatrix} 5 & -1 & 1 \\\\ 2 & 3 & -1 \\\\ 11 & 1 & 2 \\end{vmatrix} = (30 + 11 + 2) - (33 - 5 - 4) = 43 - 24 = 19 \\Rightarrow x = \\frac{19}{11}$.',
      '$D_y = \\begin{vmatrix} 2 & 5 & 1 \\\\ 1 & 2 & -1 \\\\ 3 & 11 & 2 \\end{vmatrix} = (8 - 15 + 11) - (6 - 22 + 10) = 4 - (-6) = 10 \\Rightarrow y = \\frac{10}{11}$.',
      '$D_z = \\begin{vmatrix} 2 & -1 & 5 \\\\ 1 & 3 & 2 \\\\ 3 & 1 & 11 \\end{vmatrix} = (66 - 6 + 5) - (45 + 4 - 11) = 65 - 38 = 27 \\Rightarrow z = \\frac{27}{11}$.',
    ],
    answer: String.raw`$(x, y, z) = \left(\frac{19}{11},\; \frac{10}{11},\; \frac{27}{11}\right)$.`,
  },
];
