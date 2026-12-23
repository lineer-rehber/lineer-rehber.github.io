import type { Language, VideoResource } from '../types/curriculum';

/**
 * MERKEZİ VİDEO KAYNAKLARI DOSYASI (src/data/videos.ts)
 * ---------------------------------------------------------------------------
 * Dovlet için hızlı düzenleme rehberi / Quick editing guide:
 * 1. Yeni bir video eklemek için VIDEO_CATALOG nesnesine benzersiz anahtar ekle.
 * 2. Türkçe mod için TOPIC_VIDEO_KEYS_TR, İngilizce mod için TOPIC_VIDEO_KEYS_EN
 *    dizisine o anahtarı ekle veya çıkar.
 *
 * Tüm bağlantılar YouTube oEmbed üzerinden doğrulanmıştır.
 * All links have been verified via YouTube oEmbed.
 */

export const VIDEO_CATALOG: Record<string, VideoResource> = {
  // --- BUders (Kemal Duran, Türkçe) ---
  budersMatrisCesit: {
    id: 'buders-matris-cesit',
    title: 'Lineer Cebir: Matris Çeşitleri',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=OBng_BSid4Y',
    language: 'TR',
  },
  budersMatrisIslem: {
    id: 'buders-matris-islem',
    title: 'Lineer Cebir: Matrislerde Toplama, Çıkarma ve Çarpma',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=p0wu5mU4JDQ',
    language: 'TR',
  },
  budersTranspoz: {
    id: 'buders-transpoz',
    title: 'Lineer Cebir: Bir Matrisin Devriği (Transpose)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=7Y_nm91IRJU',
    language: 'TR',
  },
  budersLineerSistem: {
    id: 'buders-lineer-sistem',
    title: 'Lineer Cebir: Lineer Denklem Sistemleri ve Matrisler ile Gösterimi',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=DJ7DoGoU9E0',
    language: 'TR',
  },
  budersCozumDurumlari: {
    id: 'buders-cozum-durumlari',
    title: 'Lineer Cebir: Lineer Denklem Sistemlerinin Çözüm Durumları',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=NZIoSgAPLKE',
    language: 'TR',
  },
  budersElementerSatir: {
    id: 'buders-elementer-satir',
    title: 'Lineer Cebir: Elementer (Temel) Satır İşlemleri',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=HPANC4V4FkA',
    language: 'TR',
  },
  budersGauss: {
    id: 'buders-gauss',
    title: 'Lineer Cebir: Gauss Yok Etme Metodu',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=APaxPQTy8HY',
    language: 'TR',
  },
  budersGaussJordan: {
    id: 'buders-gauss-jordan',
    title: 'Lineer Cebir: Gauss-Jordan Yok Etme Metodu',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=SV682ScLkHQ',
    language: 'TR',
  },
  budersHomojen: {
    id: 'buders-homojen',
    title: 'Lineer Cebir: Homojen Lineer Denklem Sistemleri',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=m2z7Y7Q7qMw',
    language: 'TR',
  },
  budersTersSistem: {
    id: 'buders-ters-sistem',
    title: 'Lineer Cebir: Ters Matris Yardımıyla Denklem Sistemlerini Çözme',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=TvzkTc3x19Y',
    language: 'TR',
  },
  budersLU: {
    id: 'buders-lu',
    title: 'Lineer Cebir: LU Ayrışımı ile Denklem Sistemlerini Çözme (Örnek-1)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=p92xtf4RLKE',
    language: 'TR',
  },
  budersDetHesap: {
    id: 'buders-det-hesap',
    title: 'Lineer Cebir: Determinant Hesaplama',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=ndtNgoYqZtU',
    language: 'TR',
  },
  budersDetOzellik: {
    id: 'buders-det-ozellik',
    title: 'Lineer Cebir: Determinant Özellikleri',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=DlwYWA0P7lY',
    language: 'TR',
  },
  budersEkTers: {
    id: 'buders-ek-ters',
    title: 'Lineer Cebir: Ek Matris Yardımıyla Ters Matris Bulma',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=EWqj9telgQ8',
    language: 'TR',
  },
  budersCramer: {
    id: 'buders-cramer',
    title: 'Lineer Cebir: Cramer Metodu',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=Td0jkOhlLkQ',
    language: 'TR',
  },
  budersVektorUzayi: {
    id: 'buders-vektor-uzayi',
    title: 'Lineer Cebir: Vektör Uzayı (Vector Space)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=-z3hEh5HwRg',
    language: 'TR',
  },
  budersAltUzay: {
    id: 'buders-alt-uzay',
    title: 'Lineer Cebir: Alt Uzay (Subspace)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=Fs_XgJQSnJ4',
    language: 'TR',
  },
  budersLineerBirlesim: {
    id: 'buders-lineer-birlesim',
    title: 'Lineer Cebir: Lineer Birleşim',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=n_y-c671Yjk',
    language: 'TR',
  },
  budersSpan: {
    id: 'buders-span',
    title: 'Lineer Cebir: Uzayı Germe (Span)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=-IxyoTxze3E',
    language: 'TR',
  },
  budersBagimsizlik: {
    id: 'buders-bagimsizlik',
    title: 'Lineer Cebir: Lineer Bağımlılık ve Lineer Bağımsızlık',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=Vil1SIL95CQ',
    language: 'TR',
  },
  budersRank: {
    id: 'buders-rank',
    title: 'Lineer Cebir: Bir Matrisin Rankını Bulma ve Yorumlama',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=ULVz61wZ-Lo',
    language: 'TR',
  },
  budersBaz: {
    id: 'buders-baz',
    title: 'Lineer Cebir: Baz (Basis)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=Dyf1kVI1pY4',
    language: 'TR',
  },
  budersIcCarpim: {
    id: 'buders-ic-carpim',
    title: 'Lineer Cebir: İç Çarpım Uzayları (Inner Product Spaces)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=99G79Qqvjt8',
    language: 'TR',
  },
  budersNormBirim: {
    id: 'buders-norm-birim',
    title: 'Lineer Cebir: İç Çarpım Uzaylarında Uzunluk ve Birim Vektör',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=vyIQa7N7KtU',
    language: 'TR',
  },
  budersDiklik: {
    id: 'buders-diklik',
    title: 'Lineer Cebir: İç Çarpım Uzaylarında Diklik (Orthogonality)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=Z7aCN5dl1Ag',
    language: 'TR',
  },
  budersGramSchmidt: {
    id: 'buders-gram-schmidt',
    title: 'Lineer Cebir: Gram-Schmidt Metodu',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=tZpr56ZlsPo',
    language: 'TR',
  },
  budersBirebirDonusum: {
    id: 'buders-birebir-donusum',
    title: 'Lineer Cebir: Doğrusal Dönüşümlerin Birebir Olma Şartları',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=DJiH-u86eBc',
    language: 'TR',
  },
  budersCekirdek: {
    id: 'buders-cekirdek',
    title: 'Lineer Cebir: Doğrusal Dönüşümün Çekirdeği (Kernel)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=mHxPk_2NZOQ',
    language: 'TR',
  },
  budersGoruntu: {
    id: 'buders-goruntu',
    title: 'Lineer Cebir: Doğrusal Dönüşümün Görüntüsü (Range)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=jn9Uo_2kRs0',
    language: 'TR',
  },
  budersNullityRank: {
    id: 'buders-nullity-rank',
    title: 'Lineer Cebir: Doğrusal Dönüşümün Boşluğu ve Rankı (Nullity and Rank)',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=oyEid2PIsEk',
    language: 'TR',
  },
  budersDonusumMatrisi: {
    id: 'buders-donusum-matrisi',
    title: 'Lineer Cebir: Doğrusal Dönüşüm Matrisi',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=AoTGp_jimhA',
    language: 'TR',
  },
  budersTabanDegistirme: {
    id: 'buders-taban-degistirme',
    title: 'Lineer Cebir: Baz (Taban) Değiştirme',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=QD9o5co0nGY',
    language: 'TR',
  },
  budersOzdeger: {
    id: 'buders-ozdeger',
    title: 'Lineer Cebir: Özdeğerler ve Özvektörler',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=M7_Uj42CDq4',
    language: 'TR',
  },
  budersOzdeger2x2: {
    id: 'buders-ozdeger-2x2',
    title: 'Lineer Cebir: 2×2 Matrislerde Özdeğer ve Özvektör Bulma',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=0b8QoN_26jk',
    language: 'TR',
  },
  budersKosegenlestirme: {
    id: 'buders-kosegenlestirme',
    title: 'Lineer Cebir: Köşegenleştirme Örnek Soru-3',
    channel: 'BUders Boğaziçiliden Özel Ders',
    url: 'https://www.youtube.com/watch?v=tce77OF-bkI',
    language: 'TR',
  },

  // --- Diğer Türkçe Kanallar ---
  platonWronskiyen: {
    id: 'platon-wronskiyen',
    title: 'Lineer Bağımsızlık — Wronski (Wronskian) Determinantı',
    channel: 'Platon Academy',
    url: 'https://www.youtube.com/watch?v=47I2jQRWfKw',
    language: 'TR',
  },
  kelebekGramSchmidt: {
    id: 'kelebek-gram-schmidt',
    title: 'Lineer Cebir: Gram-Schmidt Yöntemi',
    channel: 'Gökhan Kelebek Matematik',
    url: 'https://www.youtube.com/watch?v=wN_M3t8GAGg',
    language: 'TR',
  },
  kelebekKosegenlestirme: {
    id: 'kelebek-kosegenlestirme',
    title: 'Lineer Cebir: Köşegenleştirme (Diagonalization)',
    channel: 'Gökhan Kelebek Matematik',
    url: 'https://www.youtube.com/watch?v=-F7odwYPp9w',
    language: 'TR',
  },
  kirkyediBlok: {
    id: 'kirkyedi-blok',
    title: 'Blok Matrisler - Alt Matris (Lineer Cebir #28)',
    channel: 'Kırk Yedi',
    url: 'https://www.youtube.com/watch?v=0Dstf4dWO0U',
    language: 'TR',
  },
  starlangParcali: {
    id: 'starlang-parcali',
    title: 'Özel Matrisler, Ters Matris, Parçalı Matrisler',
    channel: 'Starlang Yazılım',
    url: 'https://www.youtube.com/watch?v=mg07kRWKiKE',
    language: 'TR',
  },

  // --- 3Blue1Brown (Essence of Linear Algebra, EN / TR Altyazılı) ---
  tb3b1Vectors: {
    id: '3b1b-ch01',
    title: 'Vectors | Chapter 1, Essence of linear algebra',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=fNk_zzaMoSs',
    language: 'EN (TR Altyazı)',
    note: 'Vektörlerin geometrik sezgisi için ideal başlangıç.',
    noteEn: 'Ideal starting point for geometric intuition of vectors.',
  },
  tb3b2Span: {
    id: '3b1b-ch02',
    title: 'Linear combinations, span, and basis vectors | Chapter 2',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=k7RM-ot2NWY',
    language: 'EN (TR Altyazı)',
    note: 'Germe, lineer bağımsızlık ve baz kavramlarının görselleştirilmesi.',
    noteEn: 'Visual intuition for span, linear independence, and basis.',
  },
  tb3b3LinearTransforms: {
    id: '3b1b-ch03',
    title: 'Linear transformations and matrices | Chapter 3',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=kYB8IZa5AuE',
    language: 'EN (TR Altyazı)',
    note: 'Matrisleri uzay dönüşümleri olarak görmek için.',
    noteEn: 'Helps you see matrices as transformations of space.',
  },
  tb3b4MatrixMult: {
    id: '3b1b-ch04',
    title: 'Matrix multiplication as composition | Chapter 4',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=XkY2DOUCWMU',
    language: 'EN (TR Altyazı)',
    note: 'Matris çarpımının neden bileşke gibi çalıştığını anlatır.',
    noteEn: 'Explains why matrix multiplication behaves like composition.',
  },
  tb3b6Determinant: {
    id: '3b1b-ch06',
    title: 'The determinant | Chapter 6, Essence of linear algebra',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=Ip3X9LOh2dk',
    language: 'EN (TR Altyazı)',
    note: 'Determinantın alan ve hacim ölçeği anlamı.',
    noteEn: 'Geometric meaning of determinants as area/volume scaling.',
  },
  tb3b7Inverse: {
    id: '3b1b-ch07',
    title: 'Inverse matrices, column space and null space | Chapter 7',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=uQhTuRlWMxw',
    language: 'EN (TR Altyazı)',
    note: 'Ters matris, rank ve çekirdek/boş uzay bağlantısı.',
    noteEn: 'Connects inverses, rank, column space, and null space.',
  },
  tb3b8Nonsquare: {
    id: '3b1b-ch08',
    title: 'Nonsquare matrices as transformations between dimensions | Chapter 8',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=v8VSDg_WQlA',
    language: 'EN (TR Altyazı)',
  },
  tb3b9DotProducts: {
    id: '3b1b-ch09',
    title: 'Dot products and duality | Chapter 9, Essence of linear algebra',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=LyGKycYT2v0',
    language: 'EN (TR Altyazı)',
  },
  tb3b12Cramer: {
    id: '3b1b-ch12',
    title: "Cramer's rule, explained geometrically | Chapter 12",
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=jBsC34PxzoM',
    language: 'EN (TR Altyazı)',
  },
  tb3b13ChangeOfBasis: {
    id: '3b1b-ch13',
    title: 'Change of basis | Chapter 13, Essence of linear algebra',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=P2LTAUO1TdA',
    language: 'EN (TR Altyazı)',
  },
  tb3b14Eigen: {
    id: '3b1b-ch14',
    title: 'Eigenvectors and eigenvalues | Chapter 14',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=PFDu9oVAE-g',
    language: 'EN (TR Altyazı)',
  },
  tb3b16AbstractVS: {
    id: '3b1b-ch16',
    title: 'Abstract vector spaces | Chapter 16',
    channel: '3Blue1Brown',
    url: 'https://www.youtube.com/watch?v=TgKwz5Ikpc8',
    language: 'EN (TR Altyazı)',
  },

  // --- Verified English Lectures (MIT OCW, Khan Academy, Organic Chemistry Tutor, Dr. Trefor Bazett, AfterMath) ---
  mitLU: {
    id: 'mit-1806-lu',
    title: '4. Factorization into A = LU',
    channel: 'MIT OpenCourseWare',
    url: 'https://www.youtube.com/watch?v=MsIvs_6vC38',
    language: 'EN',
  },
  mitColNull: {
    id: 'mit-1806-col-null',
    title: '6. Column Space and Nullspace',
    channel: 'MIT OpenCourseWare',
    url: 'https://www.youtube.com/watch?v=8o5Cmfpeo6g',
    language: 'EN',
  },
  mitEigen: {
    id: 'mit-eigen',
    title: '4. Eigenvalues and Eigenvectors',
    channel: 'MIT OpenCourseWare',
    url: 'https://www.youtube.com/watch?v=k095NdrHxY4',
    language: 'EN',
  },
  octInv2x2: {
    id: 'oct-inv-2x2',
    title: 'Inverse of a 2x2 Matrix',
    channel: 'The Organic Chemistry Tutor',
    url: 'https://www.youtube.com/watch?v=aiBgjz5xbyg',
    language: 'EN',
  },
  octGaussJordan: {
    id: 'oct-gauss-jordan',
    title: 'Gauss Jordan Elimination & Reduced Row Echelon Form',
    channel: 'The Organic Chemistry Tutor',
    url: 'https://www.youtube.com/watch?v=eYSASx8_nyg',
    language: 'EN',
  },
  octCramer2x2: {
    id: 'oct-cramer-2x2',
    title: "Cramer's Rule - 2x2 Linear System",
    channel: 'The Organic Chemistry Tutor',
    url: 'https://www.youtube.com/watch?v=vXqlIOX2itM',
    language: 'EN',
  },
  octCramer3x3: {
    id: 'oct-cramer-3x3',
    title: "Cramer's Rule - 3x3 Linear System",
    channel: 'The Organic Chemistry Tutor',
    url: 'https://www.youtube.com/watch?v=Ot87qLTODdQ',
    language: 'EN',
  },
  kaSubspaces: {
    id: 'ka-subspaces',
    title: 'Linear subspaces',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=pMFv6liWK4M',
    language: 'EN',
  },
  kaLinInd: {
    id: 'ka-lin-ind',
    title: 'Introduction to linear independence',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=CrV1xCWdY-g',
    language: 'EN',
  },
  kaBasis: {
    id: 'ka-basis',
    title: 'Basis of a subspace',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=zntNi3-ybfQ',
    language: 'EN',
  },
  kaNullCol: {
    id: 'ka-null-col',
    title: 'Null space and column space basis',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=_uTAdf_AsfQ',
    language: 'EN',
  },
  kaNullInd: {
    id: 'ka-null-ind',
    title: 'Relation of null space to linear independence of columns',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=-fKh6SNEPr4',
    language: 'EN',
  },
  kaOrthComp: {
    id: 'ka-orth-comp',
    title: 'Orthogonal complement of the orthogonal complement',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=zlI8mx8Hc8o',
    language: 'EN',
  },
  aftermathWronskian: {
    id: 'aftermath-wronskian',
    title: 'The WRONSKIAN and linear independence',
    channel: 'AfterMath',
    url: 'https://www.youtube.com/watch?v=ngGtS1uSqx8',
    language: 'EN',
  },
  bazettGramSchmidt: {
    id: 'bazett-gram-schmidt',
    title: 'Full example: using Gram-Schmidt',
    channel: 'Dr. Trefor Bazett',
    url: 'https://www.youtube.com/watch?v=zti01DiImiQ',
    language: 'EN',
  },
  bazettDiag: {
    id: 'bazett-diag',
    title: 'How the Diagonalization Process Works',
    channel: 'Dr. Trefor Bazett',
    url: 'https://www.youtube.com/watch?v=nNwZA1X-C3c',
    language: 'EN',
  },
  bazettMatrixOps: {
    id: 'bazett-matrix-ops',
    title: 'Algebraic operations on Matrices - scalar multiplication, matrix addition, and transposition',
    channel: 'Dr. Trefor Bazett',
    url: 'https://www.youtube.com/watch?v=HlaZrTcgmWw',
    language: 'EN',
  },
  bazettOrthBases: {
    id: 'bazett-orth-bases',
    title: 'Orthogonal bases are easy to work with!',
    channel: 'Dr. Trefor Bazett',
    url: 'https://www.youtube.com/watch?v=FdmppxbMf3g',
    language: 'EN',
  },
  bazettGramSchmidt2: {
    id: 'bazett-gram-schmidt-2',
    title: 'Using Gram-Schmidt to orthogonalize a basis',
    channel: 'Dr. Trefor Bazett',
    url: 'https://www.youtube.com/watch?v=LXE9NeaLQsc',
    language: 'EN',
  },
  octAddSub: {
    id: 'oct-add-sub',
    title: 'Adding and Subtracting Matrices',
    channel: 'The Organic Chemistry Tutor',
    url: 'https://www.youtube.com/watch?v=QXUbFzEd3Ww',
    language: 'EN',
  },
  octInv3x3: {
    id: 'oct-inv-3x3',
    title: 'Inverse of a 3x3 Matrix',
    channel: 'The Organic Chemistry Tutor',
    url: 'https://www.youtube.com/watch?v=Fg7_mv3izR0',
    language: 'EN',
  },
  ziturBlock: {
    id: 'zitur-block',
    title: 'LA 2.4 Partitioned Matrices',
    channel: 'Tim Zitur',
    url: 'https://www.youtube.com/watch?v=215tIZARVnc',
    language: 'EN',
  },
  kaLinearEq: {
    id: 'ka-linear-eq',
    title: 'Reasoning with linear equations',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=mmg6wFPMdH8',
    language: 'EN',
  },
  kaCauchySchwarz: {
    id: 'ka-cauchy-schwarz',
    title: 'Proof of the Cauchy-Schwarz inequality',
    channel: 'Khan Academy',
    url: 'https://www.youtube.com/watch?v=r2PogGDl8_U',
    language: 'EN',
  },
  drofengAdjoint: {
    id: 'drofeng-adjoint',
    title: 'Inverse of a Matrix Using the Adjoint Matrix (Adjugate Formula)',
    channel: 'DrOfEng',
    url: 'https://www.youtube.com/watch?v=cGimvrcr_kY',
    language: 'EN',
  },
  kkdAdjugate: {
    id: 'kkd-adjugate',
    title: 'How to Find the Inverse of a 3x3 Matrix | Determinant, Cofactors & Adjugate',
    channel: 'KKDexplains',
    url: 'https://www.youtube.com/watch?v=vTpyUGT6gmo',
    language: 'EN',
  },
};

type VideoKey = keyof typeof VIDEO_CATALOG;

const TOPIC_VIDEO_KEYS_TR: Record<string, VideoKey[]> = {
  // Bölüm 1
  'ch1-t1': ['budersMatrisCesit'],
  'ch1-t2': ['budersMatrisIslem'],
  'ch1-t3': ['budersTranspoz', 'budersMatrisCesit'],
  'ch1-t4': ['budersMatrisIslem', 'tb3b4MatrixMult', 'tb3b7Inverse'],
  'ch1-t5': ['kirkyediBlok', 'starlangParcali'],
  'ch1-t6': ['tb3b1Vectors', 'budersNormBirim'],

  // Bölüm 2
  'ch2-t1': ['budersLineerSistem'],
  'ch2-t2': ['budersCozumDurumlari', 'budersGauss'],
  'ch2-t3': ['budersElementerSatir'],
  'ch2-t4': ['budersGauss', 'budersGaussJordan'],
  'ch2-t5': ['budersHomojen'],
  'ch2-t6': ['budersElementerSatir', 'tb3b7Inverse'],
  'ch2-t7': ['budersTersSistem'],
  'ch2-t8': ['budersLU'],

  // Bölüm 3
  'ch3-t1': ['budersDetHesap', 'tb3b6Determinant'],
  'ch3-t2': ['budersDetOzellik', 'tb3b6Determinant'],
  'ch3-t3': ['budersEkTers'],
  'ch3-t4': ['budersCramer', 'tb3b12Cramer'],

  // Bölüm 4
  'ch4-t1': ['budersVektorUzayi', 'tb3b16AbstractVS'],
  'ch4-t2': ['budersAltUzay'],
  'ch4-t3': ['budersLineerBirlesim', 'budersSpan', 'tb3b2Span'],
  'ch4-t4': ['budersBagimsizlik', 'budersRank', 'platonWronskiyen'],
  'ch4-t5': ['budersBaz', 'tb3b2Span'],
  'ch4-t6': ['budersBaz', 'budersRank'],

  // Bölüm 5
  'ch5-t1': ['budersIcCarpim', 'tb3b9DotProducts'],
  'ch5-t2': ['budersNormBirim', 'tb3b9DotProducts'],
  'ch5-t3': ['budersDiklik'],
  'ch5-t4': ['budersGramSchmidt', 'kelebekGramSchmidt'],

  // Bölüm 6
  'ch6-t1': ['tb3b3LinearTransforms', 'budersBirebirDonusum'],
  'ch6-t2': ['budersCekirdek', 'budersGoruntu', 'budersNullityRank'],
  'ch6-t3': ['tb3b4MatrixMult', 'tb3b3LinearTransforms'],
  'ch6-t4': ['budersDonusumMatrisi', 'tb3b8Nonsquare'],
  'ch6-t5': ['budersTabanDegistirme', 'tb3b13ChangeOfBasis'],

  // Bölüm 7
  'ch7-t1': ['budersOzdeger', 'tb3b14Eigen'],
  'ch7-t2': ['budersOzdeger2x2', 'tb3b14Eigen'],
  'ch7-t3': ['kelebekKosegenlestirme', 'budersKosegenlestirme'],
  'ch7-t4': ['budersOzdeger', 'kelebekKosegenlestirme'],
};

const TOPIC_VIDEO_KEYS_EN: Record<string, VideoKey[]> = {
  // Chapter 1
  'ch1-t1': ['bazettMatrixOps', 'octAddSub'],
  'ch1-t2': ['octAddSub', 'bazettMatrixOps'],
  'ch1-t3': ['bazettMatrixOps'],
  'ch1-t4': ['tb3b4MatrixMult', 'octInv2x2', 'tb3b7Inverse'],
  'ch1-t5': ['ziturBlock'],
  'ch1-t6': ['tb3b1Vectors'],

  // Chapter 2
  'ch2-t1': ['kaLinearEq', 'octGaussJordan'],
  'ch2-t2': ['octGaussJordan', 'tb3b7Inverse'],
  'ch2-t3': ['octGaussJordan'],
  'ch2-t4': ['octGaussJordan'],
  'ch2-t5': ['mitColNull', 'kaNullInd'],
  'ch2-t6': ['octInv3x3', 'octInv2x2', 'tb3b7Inverse'],
  'ch2-t7': ['octInv2x2', 'tb3b7Inverse'],
  'ch2-t8': ['mitLU'],

  // Chapter 3
  'ch3-t1': ['tb3b6Determinant'],
  'ch3-t2': ['tb3b6Determinant'],
  'ch3-t3': ['drofengAdjoint', 'kkdAdjugate'],
  'ch3-t4': ['octCramer2x2', 'octCramer3x3', 'tb3b12Cramer'],

  // Chapter 4
  'ch4-t1': ['tb3b16AbstractVS'],
  'ch4-t2': ['kaSubspaces', 'mitColNull'],
  'ch4-t3': ['tb3b2Span'],
  'ch4-t4': ['kaLinInd', 'kaNullInd', 'aftermathWronskian'],
  'ch4-t5': ['kaBasis', 'tb3b2Span'],
  'ch4-t6': ['kaNullCol', 'kaBasis'],

  // Chapter 5
  'ch5-t1': ['tb3b9DotProducts'],
  'ch5-t2': ['kaCauchySchwarz', 'tb3b9DotProducts'],
  'ch5-t3': ['bazettOrthBases'],
  'ch5-t4': ['bazettGramSchmidt', 'bazettGramSchmidt2'],

  // Chapter 6
  'ch6-t1': ['tb3b3LinearTransforms'],
  'ch6-t2': ['mitColNull', 'kaNullCol', 'tb3b7Inverse'],
  'ch6-t3': ['tb3b4MatrixMult', 'tb3b3LinearTransforms'],
  'ch6-t4': ['tb3b3LinearTransforms', 'tb3b8Nonsquare'],
  'ch6-t5': ['tb3b13ChangeOfBasis'],

  // Chapter 7
  'ch7-t1': ['tb3b14Eigen', 'mitEigen'],
  'ch7-t2': ['mitEigen', 'tb3b14Eigen'],
  'ch7-t3': ['bazettDiag', 'tb3b14Eigen'],
  'ch7-t4': ['mitEigen', 'bazettDiag'],
};

export function getVideosForTopic(topicId: string, lang: Language = 'tr'): VideoResource[] {
  const map = lang === 'en' ? TOPIC_VIDEO_KEYS_EN : TOPIC_VIDEO_KEYS_TR;
  const keys = map[topicId] ?? [];
  return keys.map((key) => VIDEO_CATALOG[key]).filter(Boolean);
}

export function getAllTopicVideoMappings(lang: Language = 'tr'): Record<string, VideoResource[]> {
  const map = lang === 'en' ? TOPIC_VIDEO_KEYS_EN : TOPIC_VIDEO_KEYS_TR;
  const result: Record<string, VideoResource[]> = {};
  for (const [topicId, keys] of Object.entries(map)) {
    result[topicId] = keys.map((key) => VIDEO_CATALOG[key]).filter(Boolean);
  }
  return result;
}
