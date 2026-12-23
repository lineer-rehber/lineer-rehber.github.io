import type { ChapterMeta } from '../types/curriculum';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch1',
    number: 1,
    title: 'Matrisler ve Vektörler',
    shortTitle: 'Matrisler ve Vektörler',
    description:
      'Matris türleri, temel işlemler, transpoz, çarpım ve ters matris, blok matrisler ve n-boyutlu vektörlerin geometrisi.',
    pdfPages: 'PDF s. 1–33',
    topics: [
      {
        id: 'ch1-t1',
        chapterId: 'ch1',
        number: '1.1',
        title: 'Matrisler ve Temel Türleri',
        shortSummary: 'Mertebe, eşitlik, iz (trace) ve özel kare matris türlerinin tanımları.',
      },
      {
        id: 'ch1-t2',
        chapterId: 'ch1',
        number: '1.2',
        title: 'Toplama, Çıkarma ve Skaler Çarpım',
        shortSummary: 'Aynı mertebeden matrislerde eleman bazlı işlemler ve temel cebirsel özellikler.',
      },
      {
        id: 'ch1-t3',
        chapterId: 'ch1',
        number: '1.3',
        title: 'Matrisin Transpozu, Simetrik ve Ters Simetrik Matrisler',
        shortSummary: 'Satır ve sütunların yer değişimi, transpoz kuralları ve simetri sınıfları.',
      },
      {
        id: 'ch1-t4',
        chapterId: 'ch1',
        number: '1.4',
        title: 'Matris Çarpımı ve Ters Matris',
        shortSummary: 'Matris çarpım kuralı, komütatif olmama, sıfır bölenler ve terslenebilirlik.',
      },
      {
        id: 'ch1-t5',
        chapterId: 'ch1',
        number: '1.5',
        title: 'Parçalanmış (Blok) Matrisler',
        shortSummary: 'Büyük matrisleri alt bloklara bölerek toplama, skaler çarpım ve çarpma işlemleri.',
      },
      {
        id: 'ch1-t6',
        chapterId: 'ch1',
        number: '1.6',
        title: 'Vektörler, Norm ve Birim Vektörler',
        shortSummary: 'İki, üç ve n-boyutlu uzayda vektör işlemleri, uzunluk ve standart birim vektörler.',
      },
    ],
  },
  {
    id: 'ch2',
    number: 2,
    title: 'Lineer Cebirsel Denklem Sistemleri',
    shortTitle: 'Denklem Sistemleri',
    description:
      'Geometrik yorum, elementer satır işlemleri, Gauss ve Gauss-Jordan yöntemleri, homojen sistemler, ters matris ve LU ayrışımı.',
    pdfPages: 'PDF s. 34–74',
    topics: [
      {
        id: 'ch2-t1',
        chapterId: 'ch2',
        number: '2.1',
        title: 'Lineer Denklem Kavramı',
        shortSummary: 'Doğrusal ve doğrusal olmayan denklemleri ayırt etme, çözüm kümesi ve parametreler.',
      },
      {
        id: 'ch2-t2',
        chapterId: 'ch2',
        number: '2.2',
        title: 'Denklem Sistemleri ve Geometrik Yorum',
        shortSummary: 'Tutarlı/tutarsız sistemler; tek çözüm, sonsuz çözüm ve çözümsüzlük durumları.',
      },
      {
        id: 'ch2-t3',
        chapterId: 'ch2',
        number: '2.3',
        title: 'İlaveli Matrisler, Elementer Satır İşlemleri ve RREF',
        shortSummary: 'Matris temsili, üç temel satır işlemi, satırca denklik ve indirgenmiş eşolon form.',
      },
      {
        id: 'ch2-t4',
        chapterId: 'ch2',
        number: '2.4',
        title: 'Gauss Yok Etme ve Gauss-Jordan Yöntemi',
        shortSummary: 'Geriye yerine koyma ve tam indirgeme ile lineer sistemlerin sistematik çözümü.',
      },
      {
        id: 'ch2-t5',
        chapterId: 'ch2',
        number: '2.5',
        title: 'Homojen Lineer Sistemler',
        shortSummary: 'Aşikar ve aşikar olmayan çözümler; denklem sayısı bilinmeyenden az olduğunda garanti.',
      },
      {
        id: 'ch2-t6',
        chapterId: 'ch2',
        number: '2.6',
        title: 'Elementer Matrisler ve Ters Matris',
        shortSummary: 'Satır işlemlerini matris çarpımıyla yazma ve Gauss-Jordan ile ters matris bulma.',
      },
      {
        id: 'ch2-t7',
        chapterId: 'ch2',
        number: '2.7',
        title: 'Ters Matris ile Sistem Çözümü',
        shortSummary: 'Terslenebilir kare sistemlerde Ax = b denkleminin x = A⁻¹b ile çözülmesi.',
      },
      {
        id: 'ch2-t8',
        chapterId: 'ch2',
        number: '2.8',
        title: 'LU Ayrışım Yöntemi ve Sistem Çözümü',
        shortSummary: 'A = LU çarpanlarına ayırma, L ve U inşası ile iki aşamalı hızlı çözüm yöntemi.',
      },
    ],
  },
  {
    id: 'ch3',
    number: 3,
    title: 'Determinantlar',
    shortTitle: 'Determinantlar',
    description:
      'Sarrus kuralı, minör ve kofaktör açılımı, determinant özellikleri, ek (adjoint) matris ve Cramer yöntemi.',
    pdfPages: 'PDF s. 75–93',
    topics: [
      {
        id: 'ch3-t1',
        chapterId: 'ch3',
        number: '3.1',
        title: 'Determinant Hesabı: Sarrus, Minör ve Kofaktör',
        shortSummary: '1×1, 2×2, 3×3 determinantlar, Sarrus kuralı ve n×n için satır/sütun açılımı.',
      },
      {
        id: 'ch3-t2',
        chapterId: 'ch3',
        number: '3.2',
        title: 'Determinantın Özellikleri',
        shortSummary: 'Transpoz, satır/sütun işlemleri, üçgen matrisler ve det(AB) = det(A)det(B).',
      },
      {
        id: 'ch3-t3',
        chapterId: 'ch3',
        number: '3.3',
        title: 'Ek (Adjoint) Matris ve Ters Matris',
        shortSummary: 'Kofaktör matrisinin transpozu ile adj(A) hesabı ve ters matris formülü.',
      },
      {
        id: 'ch3-t4',
        chapterId: 'ch3',
        number: '3.4',
        title: 'Cramer Metodu',
        shortSummary: 'Determinant oranlarıyla kare lineer sistemlerin doğrudan çözümü.',
      },
    ],
  },
  {
    id: 'ch4',
    number: 4,
    title: 'Vektör Uzayları',
    shortTitle: 'Vektör Uzayları',
    description:
      'Vektör uzayı aksiyomları, alt uzaylar, germe (span), lineer bağımsızlık, rank, Wronskiyen, baz ve boyut.',
    pdfPages: 'PDF s. 94–113',
    topics: [
      {
        id: 'ch4-t1',
        chapterId: 'ch4',
        number: '4.1',
        title: 'Vektör Uzayı Tanımı ve 10 Aksiyom',
        shortSummary: 'Soyut vektör uzayı şartları ve ℝⁿ, polinom, matris ile fonksiyon uzayı örnekleri.',
      },
      {
        id: 'ch4-t2',
        chapterId: 'ch4',
        number: '4.2',
        title: 'Alt Vektör Uzayı',
        shortSummary: 'Alt uzay testi: boş olmama, toplama ve skaler çarpıma göre kapalılık.',
      },
      {
        id: 'ch4-t3',
        chapterId: 'ch4',
        number: '4.3',
        title: 'Lineer Kombinasyon ve Germe (Span)',
        shortSummary: 'Vektörlerin doğrusal bileşimi ve bir kümenin gerdiği alt uzayı belirleme.',
      },
      {
        id: 'ch4-t4',
        chapterId: 'ch4',
        number: '4.4',
        title: 'Lineer Bağımsızlık, Rank ve Wronskiyen',
        shortSummary: 'Bağımlılık/bağımsızlık testi, matris rankı ve fonksiyonlar için Wronskiyen determinantı.',
      },
      {
        id: 'ch4-t5',
        chapterId: 'ch4',
        number: '4.5',
        title: 'Bir Vektör Uzayının Bazı ve Koordinatlar',
        shortSummary: 'Germe + lineer bağımsızlık koşulları ve koordinat temsilinin tekliği.',
      },
      {
        id: 'ch4-t6',
        chapterId: 'ch4',
        number: '4.6',
        title: 'Boyut ve Çözüm Uzayı Boyutu',
        shortSummary: 'Sonlu boyutlu uzayların boyutu, alt uzay ilişkisi ve homojen sistem çözüm uzayı.',
      },
    ],
  },
  {
    id: 'ch5',
    number: 5,
    title: 'İç Çarpım Uzayları',
    shortTitle: 'İç Çarpım Uzayları',
    description:
      'İç çarpım aksiyomları, norm, uzaklık, Cauchy-Schwarz eşitsizliği, diklik, ortonormal bazlar ve Gram-Schmidt süreci.',
    pdfPages: 'PDF s. 114–132',
    topics: [
      {
        id: 'ch5-t1',
        chapterId: 'ch5',
        number: '5.1',
        title: 'İç Çarpım Aksiyomları ve Örnek Uzaylar',
        shortSummary: 'Genel iç çarpım tanımı ve ℝⁿ, Pₙ(ℝ) ile matris uzaylarında iç çarpım.',
      },
      {
        id: 'ch5-t2',
        chapterId: 'ch5',
        number: '5.2',
        title: 'Norm, Uzaklık, Cauchy-Schwarz ve Üçgen Eşitsizliği',
        shortSummary: 'Vektör uzunluğu, iki vektör arası uzaklık, açı ve temel eşitsizlikler.',
      },
      {
        id: 'ch5-t3',
        chapterId: 'ch5',
        number: '5.3',
        title: 'Ortogonallik, Pisagor Teoremi ve Ortonormal Baz',
        shortSummary: 'Dik vektörler, ortogonal/ortonormal kümeler, bağımsızlık ve koordinat kolaylığı.',
      },
      {
        id: 'ch5-t4',
        chapterId: 'ch5',
        number: '5.4',
        title: 'Gram-Schmidt Süreci',
        shortSummary: 'Herhangi bir tabandan sistematik olarak ortogonal ve ortonormal taban üretme.',
      },
    ],
  },
  {
    id: 'ch6',
    number: 6,
    title: 'Lineer Dönüşümler ve Matris Gösterimi',
    shortTitle: 'Lineer Dönüşümler',
    description:
      'Doğrusal dönüşümler, çekirdek ve görüntü uzayı, Rank-Nullity teoremi, dönüşüm matrisi, taban değişimi ve benzerlik.',
    pdfPages: 'PDF s. 133–190',
    topics: [
      {
        id: 'ch6-t1',
        chapterId: 'ch6',
        number: '6.1',
        title: 'Lineer Dönüşümler ve Temel Özellikleri',
        shortSummary: 'Toplama/skaler çarpımı koruma, T(0)=0 ve taban görüntüleriyle belirleme.',
      },
      {
        id: 'ch6-t2',
        chapterId: 'ch6',
        number: '6.2',
        title: 'Çekirdek, Görüntü Uzayı ve Boyut Teoremi',
        shortSummary: 'Çek(T), Gör(T), bire-birlik ölçütü, türev dönüşümü ve Rank-Nullity teoremi.',
      },
      {
        id: 'ch6-t3',
        chapterId: 'ch6',
        number: '6.3',
        title: 'Lineer Dönüşümlerle İşlemler ve Bileşke',
        shortSummary: 'Dönüşümlerin toplamı, farkı, skalerle çarpımı ve S∘T bileşkesi.',
      },
      {
        id: 'ch6-t4',
        chapterId: 'ch6',
        number: '6.4',
        title: 'Bir Lineer Dönüşümün Matrisi',
        shortSummary: 'Genel ve standart tabanlara göre dönüşüm matrisi oluşturma ve T(x)=Ax kullanımı.',
      },
      {
        id: 'ch6-t5',
        chapterId: 'ch6',
        number: '6.5',
        title: 'Taban Değişimi Matrisi ve Benzerlik',
        shortSummary: 'Geçiş matrisi P, A = QBP⁻¹ ve B = P⁻¹AP benzerlik ilişkisi, bileşke matrisi.',
      },
    ],
  },
  {
    id: 'ch7',
    number: 7,
    title: 'Özdeğerler, Özvektörler ve Köşegenleştirme',
    shortTitle: 'Özdeğer ve Köşegenleştirme',
    description:
      'Özdeğer/özvektör, özuzay, karakteristik polinom, katlı kökler, matris köşegenleştirme ve simetrik matrisler.',
    pdfPages: 'PDF s. 191–239',
    topics: [
      {
        id: 'ch7-t1',
        chapterId: 'ch7',
        number: '7.1',
        title: 'Özdeğer, Özvektör ve Özuzay',
        shortSummary: 'T(x) = λx denklemi, özuzay alt uzayı ve köşegenleştirme gerek-yeter koşulu.',
      },
      {
        id: 'ch7-t2',
        chapterId: 'ch7',
        number: '7.2',
        title: 'Karakteristik Polinom ve Katlı Kökler',
        shortSummary: '|A − λI| = 0 çözümü, benzerlikte değişmezlik, kübik kök bulma ve bağımsızlık.',
      },
      {
        id: 'ch7-t3',
        chapterId: 'ch7',
        number: '7.3',
        title: 'Bir Matrisin Köşegenleştirilmesi',
        shortSummary: '5 adımlı algoritma, P⁻¹AP = D hesabı ve köşegenleştirilemeyen matris örnekleri.',
      },
      {
        id: 'ch7-t4',
        chapterId: 'ch7',
        number: '7.4',
        title: 'Simetrik Matrisler ve Özdeğer Özellikleri',
        shortSummary: 'Simetrik matris teoremi (reel kök, dik özvektörler) ve temel özdeğer özellikleri.',
      },
    ],
  },
];

export const ALL_TOPICS = CHAPTERS.flatMap((chapter) => chapter.topics);

export function getTopicMeta(topicId: string) {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getChapterMeta(chapterId: string) {
  return CHAPTERS.find((c) => c.id === chapterId);
}
