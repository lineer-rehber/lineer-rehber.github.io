import type { TopicContent } from '../../types/curriculum';

export const CH01B_TOPICS: TopicContent[] = [
  {
    id: 'ch1-t4',
    chapterId: 'ch1',
    number: '1.4',
    title: 'Matris Çarpımı ve Ters Matris',
    shortSummary: 'Matris çarpım kuralı, komütatif olmama, sıfır bölenler ve terslenebilirlik.',
    pdfPages: 'PDF s. 9–16',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Toplama ve çıkarmada aynı konumdaki sayıları doğrudan eşleştirdik; çarpma için de aynı yolu izlemek ilk bakışta doğal görünür. Ancak matrisler gerçekte birer sayı tablosu olmaktan öte, bir denklem sisteminin katsayılarını ya da bir uzay dönüşümünü taşır. İki dönüşümü arka arkaya uyguladığınızda her çıktı bileşeni, önceki aşamanın tek bir sayısına değil tüm girdi bileşenlerinin ağırlıklı toplamına bağlıdır. İşte matris çarpımının "satır ile sütunun iç çarpımı" biçiminde tanımlanmasının sebebi budur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matris Çarpımı ve Boyut Uyumu',
        body: [
          String.raw`$A = [a_{ij}]$ matrisi $n \times m$, $B = [b_{ij}]$ matrisi $m \times k$ mertebesinde olsun. $AB$ çarpımının tanımlı olması için soldaki matrisin sütun sayısı ($m$), sağdaki matrisin satır sayısına ($m$) eşit olmalıdır. Aksi hâlde satırdaki ve sütundaki elemanlar bire bir eşleşemez.`,
          String.raw`Boyutları yan yana $(n \times m)(m \times k) \to (n \times k)$ biçiminde yazdığınızda içteki iki sayı eşitliği doğrular, dıştaki iki sayı ise sonuç matrisi $C = AB$'nin mertebesini verir.`,
        ],
        latex: String.raw`c_{ij} = \sum_{r=1}^{m} a_{ir} b_{rj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}`,
      },
      {
        type: 'diagram',
        diagramId: 'matrix-mul-row-col',
        caption: String.raw`$C = AB$ çarpımında $c_{ij}$ elemanı, $A$'nın $i$. satırı ile $B$'nin $j$. sütununun karşılıklı çarpılıp toplanmasıyla oluşur.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\begin{bmatrix} 1 & 2 & 0 \\ 0 & 2 & -1 \end{bmatrix}_{2\times 3}
\begin{bmatrix} 1 & 0 & 1 & -2 \\ 2 & 1 & 3 & 0 \\ 0 & 4 & 3 & 2 \end{bmatrix}_{3\times 4}
&= \begin{bmatrix} 1(1)+2(2)+0(0) & 1(0)+2(1)+0(4) & 1(1)+2(3)+0(3) & 1(-2)+2(0)+0(2) \\ 0(1)+2(2)+(-1)(0) & 0(0)+2(1)+(-1)(4) & 0(1)+2(3)+(-1)(3) & 0(-2)+2(0)+(-1)(2) \end{bmatrix} \\
&= \begin{bmatrix} 5 & 2 & 7 & -2 \\ 4 & -2 & 3 & -2 \end{bmatrix}_{2\times 4}
\end{aligned}`,
        caption: String.raw`İç boyutlar eşit ($3 = 3$) olduğundan çarpım tanımlıdır ve sonuç dış boyutlardan $2 \times 4$ çıkar (PDF s. 10). Burada $BA$ çarpımı $(3\times 4)(2\times 3)$ olacağı için hiç tanımlı değildir.`,
      },
      {
        type: 'heading',
        text: 'Değişme Özelliğinin Kaybı ve Bozulmuş Cebir Kuralları',
      },
      {
        type: 'paragraph',
        text: String.raw`Reel sayılarda $3 \cdot 5 = 5 \cdot 3$ olduğu için sırayı önemsemeyiz. Matrislerde ise çarpım iki işlemin sırayla uygulanması anlamına geldiğinden işlem sırası sonucu değiştirir: gündelik hayatta önce çorabınızı sonra ayakkabınızı giymekle, tersini yapmak aynı sonucu vermez. Ayrıca $AB$ tanımlı olduğu hâlde $BA$ hiç tanımlı olmayabilir; ikisi de kare ve aynı boyutta olsa bile genellikle $AB \ne BA$ çıkar.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
AB &= \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \\
BA &= \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix} \qquad (AB \ne BA)
\end{aligned}`,
        caption: String.raw`Aynı iki $2 \times 2$ matrisi ters sırada çarptığımızda köşegen elemanlar tamamen değişti.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Geçerli Çarpım Özellikleri, Komütatif Matrisler ve Kuvvetler',
        body: [
          String.raw`Toplama ve çarpma için boyutları uyumlu olan $A, B, C$ matrislerinde aşağıdaki kurallar güvenle kullanılır:`,
          String.raw`- Birleşme özelliği: $A(BC) = (AB)C$. Çarpım sırası değişmez ama parantezler kaydırılabilir.`,
          String.raw`- Dağılma özellikleri: $A(B + C) = AB + AC$ ve $(A + B)C = AC + BC$. Sol ve sağ çarpımı birbirine karıştırmadan dağıtmak gerekir.`,
          String.raw`- Birim matris: $A$ ($n \times m$) için $I_n A = A$ ve $A I_m = A$. Birim matrisin her satırındaki tek $1$ değeri, satır-sütun eşleşmesinde ilgili elemanı değiştirmeden kopyalar.`,
          String.raw`- Komütatif (değişmeli) matrisler: Genel olarak $AB \ne BA$ olsa da özel olarak $AB = BA$ sağlayan aynı mertebeden kare matrisler komütatif kabul edilir.`,
          String.raw`- Matris kuvvetleri: $A$ bir $n \times n$ kare matris ve $p, q \ge 0$ tam sayılar için $A^0 = I_n$, $A^1 = A$ ve $A^p = A \cdots A$ ($p$ kez) tanımlanır. Tek bir matris kendisiyle her zaman komütatif olduğundan $A^p A^q = A^{p+q}$ ve $(A^p)^q = A^{pq}$ üs kuralları geçerlidir.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
A &= \begin{bmatrix} 1 & 3 \\ 3 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & -2 \\ -2 & 1 \end{bmatrix} \\
AB &= \begin{bmatrix} 1(1)+3(-2) & 1(-2)+3(1) \\ 3(1)+1(-2) & 3(-2)+1(1) \end{bmatrix} = \begin{bmatrix} -5 & 1 \\ 1 & -5 \end{bmatrix} = BA
\end{aligned}`,
        caption: String.raw`Özel bir çift örneği (PDF s. 13): bu iki matris aynı sonucu verdiği için komütatiftir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sıfır Bölenler ve Sadeleştirmenin Çöküşü',
        body: [
          String.raw`Reel sayılarda $ab = 0$ ise çarpanlardan en az biri sıfırdır; $ab = ac$ ve $a \ne 0$ ise $b = c$ olur. Matrislerde bu iki kural da geçersizdir, çünkü bir matris sıfır olmadığı hâlde bir satırı ya da bir yönü tamamen silip bilgi kaybına yol açabilir.`,
          String.raw`Sıfır bölen örneği: $M = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \ne 0$ ve $N = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \ne 0$ olduğu hâlde $MN = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ çıkar.`,
          String.raw`Sadeleştirme hatası: Aynı $M$ için $P = \begin{bmatrix} 2 & 3 \\ 1 & 5 \end{bmatrix}$ ve $Q = \begin{bmatrix} 2 & 3 \\ 9 & 7 \end{bmatrix}$ alalım. $M$ ikinci satırı tamamen sıfırladığından $MP = MQ = \begin{bmatrix} 2 & 3 \\ 0 & 0 \end{bmatrix}$ olur, oysa $P \ne Q$. Bu yüzden $M$ matrisini iki taraftan silemezsiniz.`,
        ],
      },
      {
        type: 'heading',
        text: 'Ters Matris ve Geri Alınabilirlik',
      },
      {
        type: 'paragraph',
        text: String.raw`Az önceki $M$ matrisi ikinci satırdaki sayıları sonsuza dek sildiği için sonucuna bakıp girdi matrisini geri kurmamız imkânsızdır. Buna karşılık bir $A$ kare matrisinin etkisini hiçbir bilgi kaybetmeden tamamen geri alabilen bir matris varsa, reel sayılardaki $a \cdot a^{-1} = 1$ ilişkisinin matris karşılığı ortaya çıkar. Dikdörtgen matrislerde bu simetrik $AB = BA = I$ eşitliği boyut nedeniyle kurulamaz; dolayısıyla ters matris yalnızca kare matrisler için tanımlanır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ters Matris (Regüler ve Singüler Matris)',
        body: [
          String.raw`$A$, $n$. mertebeden bir kare matris olsun. Eğer $AB = BA = I_n$ eşitliğini sağlayan bir $B$ matrisi varsa $B$'ye $A$'nın tersi denir ve $A^{-1}$ ile gösterilir.`,
          String.raw`Tersi bulunan matrislere terslenebilir (regüler veya singüler olmayan) matris, tersi bulunmayan matrislere ise singüler matris denir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ters Matrisin Tekliği',
        body: [
          String.raw`Bir $A$ kare matrisinin tersi varsa tektir. Kanıtı iki satırlık kısa bir birleşme oyunuyla görülür: $AB = I_n$ ve $CA = I_n$ koşullarını sağlayan iki aday $B, C$ olsun. O hâlde:`,
        ],
        latex: String.raw`B = I_n B = (CA)B = C(AB) = C I_n = C`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '2×2 Matrisin Tersi ve Çıkarımı',
        body: [
          String.raw`$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ matrisinin esas köşegenini yer değiştirip yan köşegenin işaretini değiştirerek $A^{\#} = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ matrisini kuralım. Doğrudan çarparsak köşegen dışı terimler birbirini götürür:`,
          String.raw`$AA^{\#} = \begin{bmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + ad \end{bmatrix} = (ad - bc)I_2$. Aynı sonuç $A^{\#}A$ için de geçerlidir. Eğer $ad - bc \ne 0$ ise her iki tarafı bu sayıya bölerek ters matrisi elde ederiz; $ad - bc = 0$ olduğunda ise bölme yapılamaz ve matris singülerdir.`,
        ],
        latex: String.raw`A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \qquad (ad - bc \ne 0)`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Terslenebilir Matrislerin Temel Kuralları',
        body: [
          String.raw`$A$ ve $B$ terslenebilir $n \times n$ matrisler, $n$ negatif olmayan bir tam sayı ve $c \ne 0$ bir skaler olsun:`,
          String.raw`- $(A^{-1})^{-1} = A$. Bir işlemi geri almayı geri almak başlangıç işlemine döndürür.`,
          String.raw`- $(AB)^{-1} = B^{-1}A^{-1}$. Önce $A$ sonra $B$ uygulandıysa, geri sararken önce $B^{-1}$ sonra $A^{-1}$ uygulanmalıdır; tıpkı çorap ve ayakkabıyı çıkarırken ters sırayı izlemek gibi. Doğrulama: $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = A I_n A^{-1} = I_n$.`,
          String.raw`- $(A^n)^{-1} = (A^{-1})^n = A^{-n}$. Aynı işlemi $n$ kez uygulamanın tersi, ters işlemi $n$ kez uygulamaktır.`,
          String.raw`- $(cA)^{-1} = c^{-1}A^{-1}$ ($c \ne 0$). Matrisi $c$ kat büyütmeyi geri almak için $1/c$ ile ölçekleyip ters matrisi uygularız.`,
          String.raw`- $(A^T)^{-1} = (A^{-1})^T$. $(AB)^T = B^T A^T$ kuralından $A^T (A^{-1})^T = (A^{-1}A)^T = I_n^T = I_n$ elde edilir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Kaynak PDF Düzeltme Notu (s. 16)',
        body: [
          String.raw`Kaynak ders notunun 16. sayfasındaki teoremin iii. maddesinde ters üssü eksik ve $c \ne 0$ koşulu atlanmış olarak $(c \cdot A) = c^{-1}A^{-1}$ biçiminde basılmıştır. Doğru ifade: $c \ne 0$ olmak üzere $(cA)^{-1} = c^{-1}A^{-1}$ şeklindedir. $c = 0$ durumunda $0 \cdot A = 0$ sıfır matrisi olduğundan tersi yoktur.`,
        ],
      },
      {
        type: 'table',
        headers: ['Kural / İfade', 'Reel Sayılarda', 'Matrislerde'],
        rows: [
          ['Çarpma sırası', String.raw`Her zaman $ab = ba$`, String.raw`Genellikle $AB \ne BA$`],
          ['Sıfır çarpım', String.raw`$ab = 0 \implies a=0$ veya $b=0$`, String.raw`$A \ne 0, B \ne 0$ iken $AB = 0$ olabilir`],
          ['Sadeleştirme', String.raw`$ab = ac, a \ne 0 \implies b = c$`, String.raw`Yalnız $A$ terslenebilir ise $B = C$ çıkar`],
          ['Çarpımın tersi', String.raw`$(ab)^{-1} = a^{-1}b^{-1}$`, String.raw`$(AB)^{-1} = B^{-1}A^{-1}$ (sıra döner)`],
          ['Birleşme ve dağılma', String.raw`Geçerli`, String.raw`Boyutlar uygunsa geçerli`],
        ],
        caption: String.raw`Matris cebirini reel sayılardan ayıran kritik farkların özeti.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t4-ex-01',
        title: 'Çarpım Sırasının Sonuca Etkisi (AB ve BA)',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 4 \\ -2 & 5 \end{bmatrix}$$ matrisleri için $AB$ ve $BA$ çarpımlarını ayrı ayrı hesaplayıp karşılaştırınız.`,
        steps: [
          String.raw`Her iki matris de $2 \times 2$ olduğundan hem $AB$ hem $BA$ tanımlıdır ve $2 \times 2$ çıkar. Her elemanı $c_{ij} = \sum_{r=1}^{2} a_{ir}b_{rj}$ kuralıyla buluruz.`,
          String.raw`$AB$ hesabında $A$'nın satırlarını $B$'nin sütunlarıyla eşleştiririz: $c_{11} = 2(1) + (-1)(-2) = 2 + 2 = 4$, $c_{12} = 2(4) + (-1)(5) = 8 - 5 = 3$, $c_{21} = 3(1) + 0(-2) = 3 + 0 = 3$, $c_{22} = 3(4) + 0(5) = 12 + 0 = 12$.`,
          String.raw`Dolayısıyla $AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$.`,
          String.raw`$BA$ hesabında sırayı tersine çevirip $B$'nin satırlarını $A$'nın sütunlarıyla eşleştiririz: $d_{11} = 1(2) + 4(3) = 2 + 12 = 14$, $d_{12} = 1(-1) + 4(0) = -1 + 0 = -1$, $d_{21} = (-2)(2) + 5(3) = -4 + 15 = 11$, $d_{22} = (-2)(-1) + 5(0) = 2 + 0 = 2$.`,
          String.raw`Dolayısıyla $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$. Örneğin $(1,1)$ konumlarında $4 \ne 14$ olduğu için $AB \ne BA$ sonucuna ulaşırız.`,
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$, $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$ ($AB \ne BA$).`,
      },
      {
        id: 'ch1-t4-ex-02',
        title: 'Matris Kuvveti ve Matris Polinomu',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 \\ -1 & 3 \end{bmatrix}$$ matrisi için $A^2$, $A^3$ ve $A^2 - 4A + 5I_2$ ifadelerini hesaplayınız.`,
        steps: [
          String.raw`$A^2 = AA$ çarpımını eleman bazlı hesaplayalım: $(1,1): 1(1)+2(-1) = -1$, $(1,2): 1(2)+2(3) = 8$, $(2,1): (-1)(1)+3(-1) = -4$, $(2,2): (-1)(2)+3(3) = 7$. Böylece $A^2 = \begin{bmatrix} -1 & 8 \\ -4 & 7 \end{bmatrix}$.`,
          String.raw`$A^3 = A^2 A$ çarpımında az önce bulduğumuz $A^2$ matrisini kullanırız: $(1,1): (-1)(1)+8(-1) = -9$, $(1,2): (-1)(2)+8(3) = 22$, $(2,1): (-4)(1)+7(-1) = -11$, $(2,2): (-4)(2)+7(3) = 13$. Yani $A^3 = \begin{bmatrix} -9 & 22 \\ -11 & 13 \end{bmatrix}$.`,
          String.raw`Sağlama olarak $A A^2$ çarpımına da bakalım: $(1,1): 1(-1)+2(-4) = -9$, $(1,2): 1(8)+2(7) = 22$, $(2,1): (-1)(-1)+3(-4) = -11$, $(2,2): (-1)(8)+3(7) = 13$. Sonuç aynıdır.`,
          String.raw`Matris polinomu için $-4A = \begin{bmatrix} -4 & -8 \\ 4 & -12 \end{bmatrix}$ ve $5I_2 = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix}$ hesaplanır. Üç matrisi topladığımızda $A^2 - 4A + 5I_2 = \begin{bmatrix} -1-4+5 & 8-8+0 \\ -4+4+0 & 7-12+5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ bulunur.`,
        ],
        finalAnswer: String.raw`$A^2 = \begin{bmatrix} -1 & 8 \\ -4 & 7 \end{bmatrix}$, $A^3 = \begin{bmatrix} -9 & 22 \\ -11 & 13 \end{bmatrix}$, $A^2 - 4A + 5I_2 = 0_{2\times 2}$.`,
      },
      {
        id: 'ch1-t4-ex-03',
        title: '2×2 Ters Matris ve (PQ)⁻¹ = Q⁻¹P⁻¹ Doğrulaması',
        problem: String.raw`$$P = \begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}, \quad Q = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}$$ matrisleri için $(PQ)^{-1}$ matrisini hem doğrudan $PQ$ çarpımından hem de $Q^{-1}P^{-1}$ kuralıyla hesaplayıp karşılaştırınız.`,
        steps: [
          String.raw`Önce $PQ$ çarpımını hesaplayalım: $PQ = \begin{bmatrix} 3(2)+2(5) & 3(1)+2(3) \\ 4(2)+3(5) & 4(1)+3(3) \end{bmatrix} = \begin{bmatrix} 16 & 9 \\ 23 & 13 \end{bmatrix}$.`,
          String.raw`$PQ$ için $ad - bc = 16(13) - 9(23) = 208 - 207 = 1 \ne 0$. Ters formülüyle $(PQ)^{-1} = \frac{1}{1}\begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix} = \begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix}$.`,
          String.raw`Şimdi ayrı ayrı tersleri bulalım. $P$ için $ad - bc = 3(3) - 2(4) = 1 \implies P^{-1} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}$. $Q$ için $ad - bc = 2(3) - 1(5) = 1 \implies Q^{-1} = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}$.`,
          String.raw`Ters sırada çarpalım: $Q^{-1}P^{-1} = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}\begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} 9+4 & -6-3 \\ -15-8 & 10+6 \end{bmatrix} = \begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix}$. İki sonuç bire bir aynıdır.`,
          String.raw`Yanlış sıranın bozduğunu da görelim: $P^{-1}Q^{-1} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}\begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix} = \begin{bmatrix} 19 & -7 \\ -27 & 10 \end{bmatrix} \ne (PQ)^{-1}$.`,
        ],
        finalAnswer: String.raw`$(PQ)^{-1} = Q^{-1}P^{-1} = \begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-ex-04',
        title: 'Ters Matris Kullanarak AX = B Denklemini Çözme',
        problem: String.raw`$$A = \begin{bmatrix} 5 & 2 \\ 2 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix}$$ olduğuna göre $AX = B$ matris denklemini sağlayan $X$ matrisini bulunuz.`,
        steps: [
          String.raw`Matrislerde değişme özelliği olmadığından, $A$ matrisi $X$'in solunda duruyorsa denklemin her iki tarafını da soldan $A^{-1}$ ile çarpmalıyız: $A^{-1}(AX) = A^{-1}B \implies I_2 X = A^{-1}B \implies X = A^{-1}B$.`,
          String.raw`$A$ için $ad - bc = 5(1) - 2(2) = 5 - 4 = 1 \ne 0$ olduğundan $A$ terslenebilirdir ve $A^{-1} = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix}$.`,
          String.raw`Soldan çarpımı uygulayalım: $X = A^{-1}B = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix}\begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 1(3)+(-2)(1) & 1(-1)+(-2)(2) \\ (-2)(3)+5(1) & (-2)(-1)+5(2) \end{bmatrix} = \begin{bmatrix} 1 & -5 \\ -1 & 12 \end{bmatrix}$.`,
          String.raw`Sağlama: $AX = \begin{bmatrix} 5 & 2 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & -5 \\ -1 & 12 \end{bmatrix} = \begin{bmatrix} 5-2 & -25+24 \\ 2-1 & -10+12 \end{bmatrix} = \begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix} = B$.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 1 & -5 \\ -1 & 12 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Sıfırdan farklı $A = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$ ve $B = \begin{bmatrix} 2 & 6 \\ 1 & 3 \end{bmatrix}$ matrisleri için $AB$ çarpımını hesaplayınız.`,
        hint: String.raw`Satır-sütun çarpım kuralını her dört konum için ayrı ayrı uygulayınız.`,
        steps: [
          String.raw`Her iki matris de $2 \times 2$ ve sıfırdan farklıdır. $c_{ij} = \sum_{r=1}^{2} a_{ir}b_{rj}$ kuralıyla 1. satırı hesaplayalım: $c_{11} = 2(2) + (-4)(1) = 4 - 4 = 0$ ve $c_{12} = 2(6) + (-4)(3) = 12 - 12 = 0$.`,
          String.raw`2. satırı hesaplayalım: $c_{21} = (-1)(2) + 2(1) = -2 + 2 = 0$ ve $c_{22} = (-1)(6) + 2(3) = -6 + 6 = 0$.`,
          String.raw`Dört eleman da sıfır çıktığı için $AB = 0_{2\times 2}$ olur; bu bir sıfır bölen örneğidir.`,
        ],
        answer: String.raw`$AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$U = \begin{bmatrix} 1 & -2 & 3 \end{bmatrix}$ ve $V = \begin{bmatrix} 4 \\ 0 \\ -1 \end{bmatrix}$ matrisleri için hem $UV$ hem de $VU$ çarpımlarını mertebeleriyle birlikte bulunuz.`,
        hint: String.raw`$UV$ için $(1 \times 3)(3 \times 1) \to 1 \times 1$, $VU$ için $(3 \times 1)(1 \times 3) \to 3 \times 3$ elde edilir.`,
        steps: [
          String.raw`$U$ ($1 \times 3$) ve $V$ ($3 \times 1$) için iç boyutlar $3 = 3$ eşit olduğundan $UV$ bir $1 \times 1$ matristir: $UV = [1(4) + (-2)(0) + 3(-1)] = [4 + 0 - 3] = [1]$.`,
          String.raw`$VU$ için $(3 \times 1)(1 \times 3)$ iç boyutları $1 = 1$ eşit olduğundan sonuç $3 \times 3$ çıkar. Her eleman $V$'nin $i$. sayısı ile $U$'nun $j$. sayısının çarpımıdır.`,
          String.raw`Satır satır yazarsak: 1. satır $[4, -8, 12]$, 2. satır $[0, 0, 0]$, 3. satır $[-1, 2, -3]$.`,
        ],
        answer: String.raw`$UV = [1]_{1\times 1}$, $VU = \begin{bmatrix} 4 & -8 & 12 \\ 0 & 0 & 0 \\ -1 & 2 & -3 \end{bmatrix}_{3\times 3}$.`,
      },
      {
        id: 'ch1-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$A = \begin{bmatrix} 2 & 5 \\ 1 & 3 \end{bmatrix}$$ matrisi için $(2A)^{-1}$ matrisini bulunuz.`,
        hint: String.raw`Önce $A^{-1}$ matrisini bulup $(cA)^{-1} = c^{-1}A^{-1}$ kuralını uygulayabilirsiniz.`,
        steps: [
          String.raw`$A$ için $ad - bc = 2(3) - 5(1) = 6 - 5 = 1 \ne 0$ olduğundan $A$ terslenebilirdir.`,
          String.raw`$2 \times 2$ ters formülüyle $A^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`$c = 2 \ne 0$ olduğundan $(2A)^{-1} = \frac{1}{2}A^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
          String.raw`Sağlama: $2A = \begin{bmatrix} 4 & 10 \\ 2 & 6 \end{bmatrix}$ olup $(2A)(2A)^{-1} = \begin{bmatrix} 6-5 & -10+10 \\ 3-3 & -5+6 \end{bmatrix} = I_2$.`,
        ],
        answer: String.raw`$(2A)^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$A = \begin{bmatrix} k & 3 \\ 2 & k - 1 \end{bmatrix}$$ matrisini singüler (terslenemeyen) yapan $k$ reel sayılarını bulunuz. Ardından $k = 4$ için $A^{-1}$ matrisini hesaplayınız.`,
        hint: String.raw`$2 \times 2$ matris ancak ve ancak $ad - bc = 0$ olduğunda singülerdir.`,
        steps: [
          String.raw`Singülerlik koşulunu yazalım: $ad - bc = k(k - 1) - 3(2) = 0 \implies k^2 - k - 6 = 0$.`,
          String.raw`Çarpanlarına ayıralım: $(k - 3)(k + 2) = 0$. Buna göre $k = 3$ veya $k = -2$ değerlerinde $A$ singülerdir.`,
          String.raw`$k = 4$ için $A = \begin{bmatrix} 4 & 3 \\ 2 & 3 \end{bmatrix}$ olur ve $ad - bc = 4(3) - 3(2) = 12 - 6 = 6 \ne 0$ olduğundan terslenebilirdir.`,
          String.raw`Ters formülünden $A^{-1} = \frac{1}{6}\begin{bmatrix} 3 & -3 \\ -2 & 4 \end{bmatrix} = \begin{bmatrix} 1/2 & -1/2 \\ -1/3 & 2/3 \end{bmatrix}$.`,
          String.raw`Sağlama: $\begin{bmatrix} 4 & 3 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1/2 & -1/2 \\ -1/3 & 2/3 \end{bmatrix} = \begin{bmatrix} 2-1 & -2+2 \\ 1-1 & -1+2 \end{bmatrix} = I_2$.`,
        ],
        answer: String.raw`Singüler değerler: $k = 3$ ve $k = -2$; $k = 4$ için $A^{-1} = \begin{bmatrix} 1/2 & -1/2 \\ -1/3 & 2/3 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t5',
    chapterId: 'ch1',
    number: '1.5',
    title: 'Parçalanmış (Blok) Matrisler',
    shortSummary: 'Büyük matrisleri alt bloklara bölerek toplama, skaler çarpım ve çarpma işlemleri.',
    pdfPages: 'PDF s. 17–21',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Büyük bir $4 \times 4$, $6 \times 6$ ya da yüzlerce satırlı matrisi tek tek eleman üzerinden çarpmak hem zaman alır hem de işaret hatasına açıktır. Gerçek uygulamalarda ve sınav sorularında bu tür matrislerin içinde sıkça geniş sıfır ($0$) veya birim ($I$) bölgeleri bulunur. Matrisi yatay ve dikey çizgilerle daha küçük parçalara ayırdığımızda, bu sıfır bloklar hesaptan kendiliğinden düşer ve büyük problemi birkaç küçük matris işlemine indirgeyebiliriz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Alt Matris ve Parçalanmış (Blok) Matris',
        body: [
          String.raw`Bir $A$ matrisinin bazı satır ve sütunlarının silinmesiyle elde edilen daha küçük matrise $A$'nın bir alt matrisi denir.`,
          String.raw`Bir matrisi silmeden, satırlarının arasına yatay ve sütunlarının arasına dikey çizgiler çekerek alt matris parçalarına ayırmaya parçalama; oluşan yeni gösterime de parçalanmış (blok) matris denir. Aşağıdaki $A_{ij}$ simgelerinin her biri tek bir sayı değil, bir alt matris bloğudur.`,
        ],
        latex: String.raw`A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}`,
      },
      {
        type: 'formula',
        latex: String.raw`M = \left[\begin{array}{cc|cc} 1 & -1 & 0 & 2 \\ 3 & 2 & 5 & -3 \\ \hline 0 & 7 & 4 & 2 \\ 3 & -2 & 1 & 0 \end{array}\right] = \begin{bmatrix} M_{11} & M_{12} \\ M_{21} & M_{22} \end{bmatrix}, \qquad M_{\text{alt}} = \begin{bmatrix} 1 & -1 & 2 \\ 0 & 7 & 2 \\ 3 & -2 & 0 \end{bmatrix}`,
        caption: String.raw`Solda $M$ matrisi $(2+2) \times (2+2)$ bloklarına ayrılmıştır; sağda ise 2. satır ve 3. sütunu silinerek elde edilen $3 \times 3$ alt matris görülür (PDF s. 17).`,
      },
      {
        type: 'heading',
        text: 'Blok Toplama ve Skaler Çarpım',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Parçalanmış Matrislerde Toplama, Çıkarma ve Skaler Çarpım',
        body: [
          String.raw`- Toplama ve çıkarma: $A$ ve $B$ aynı mertebeden olmalı ve bire bir aynı yatay-dikey çizgi desenleriyle parçalanmalıdır. Böylece karşılıklı her $A_{ij}$ ile $B_{ij}$ bloğu aynı mertebeyi paylaşır ve $(A \pm B)_{ij} = A_{ij} \pm B_{ij}$ olur.`,
          String.raw`- Skaler çarpım: Herhangi bir $\lambda \in \mathbb{R}$ skaleri için her alt blok $\lambda$ ile ayrı ayrı çarpılır: $(\lambda A)_{ij} = \lambda A_{ij}$.`,
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix} + \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}+B_{11} & A_{12}+B_{12} \\ A_{21}+B_{21} & A_{22}+B_{22} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Blok Çarpımında Çizgi Uyumu Neden Gerekli?',
      },
      {
        type: 'paragraph',
        text: String.raw`Sıradan matris çarpımında $A$'nın sütun sayısı $B$'nin satır sayısına eşit olmalıydı ki satır ve sütundaki sayılar birer birer eşleşsin. Blok çarpımında da aynı mantık bir üst ölçekte çalışır: $A$'nın bir satırındaki blokları $B$'nin bir sütunundaki bloklarla çarparken, $A$'daki dikey kesim çizgilerinin $B$'deki yatay kesim çizgileriyle bire bir aynı kalınlıklarda hizalanması gerekir. Örneğin $A$'nın sütunları $(2 + 1)$ biçiminde bölündüyse, $B$'nin satırları da $(2 + 1)$ biçiminde bölünmelidir; $A$'nın satır kesimleriyle $B$'nin sütun kesimleri ise birbirinden bağımsız seçilebilir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Uyumlu Blok Matrislerin Çarpımı',
        body: [
          String.raw`$A$ ($n \times m$) ve $B$ ($m \times k$) matrislerinin blok parçalamaları çarpıma uyumlu olduğunda (yani her $A_{ir} B_{rj}$ iç çarpımı tanımlı ve aynı blok boyutlarını üretiyorsa), bloklar sanki birer sayıymış gibi satır-sütun kuralıyla çarpılır. Ancak her blok bir matris olduğundan çarpım sırası kesinlikle korunmalıdır ($A_{ir}B_{rj}$ yerine $B_{rj}A_{ir}$ yazılamaz).`,
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11}+A_{12}B_{21} & A_{11}B_{12}+A_{12}B_{22} \\ A_{21}B_{11}+A_{22}B_{21} & A_{21}B_{12}+A_{22}B_{22} \end{bmatrix}`,
      },
      {
        type: 'formula',
        latex: String.raw`\left[\begin{array}{cc|c} 2 & 0 & 1 \\ 0 & 3 & -1 \\ \hline 0 & 0 & 4 \end{array}\right]
\left[\begin{array}{cc|c} 1 & 1 & 0 \\ 0 & 2 & 1 \\ \hline 0 & 0 & 5 \end{array}\right]
= \left[\begin{array}{c|c} A_{11}B_{11} + 0 & A_{11}B_{12} + A_{12}B_{22} \\ \hline 0 & A_{22}B_{22} \end{array}\right]
= \left[\begin{array}{cc|c} 2 & 2 & 5 \\ 0 & 6 & -2 \\ \hline 0 & 0 & 20 \end{array}\right]`,
        caption: String.raw`Sağ üst blok hesabı: $\begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 0 \\ 1 \end{bmatrix} + \begin{bmatrix} 1 \\ -1 \end{bmatrix}[5] = \begin{bmatrix} 0 \\ 3 \end{bmatrix} + \begin{bmatrix} 5 \\ -5 \end{bmatrix} = \begin{bmatrix} 5 \\ -2 \end{bmatrix}$. Sıfır blokları sayesinde sol alt terim doğrudan elendi.`,
      },
      {
        type: 'table',
        headers: ['İşlem', 'Parçalama Koşulu', 'Blok Kuralı'],
        rows: [
          ['Toplama / Çıkarma', String.raw`$A, B$ aynı mertebede; tüm yatay ve dikey kesimler aynı`, String.raw`$(A \pm B)_{ij} = A_{ij} \pm B_{ij}$`],
          ['Skaler çarpım', String.raw`Herhangi bir geçerli parçalama`, String.raw`$(\lambda A)_{ij} = \lambda A_{ij}$`],
          ['Çarpma ($AB$)', String.raw`$A$'nın sütun kesimi = $B$'nin satır kesimi`, String.raw`$(AB)_{ij} = \sum_r A_{ir}B_{rj}$`],
        ],
        caption: String.raw`İşleme başlamadan önce kesim uyumunu bu tablodan doğrulamak boyut hatalarını baştan önler.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Büyük Kazanç: Blok Köşegen Matrisler ve Kuvvetler',
        body: [
          String.raw`Kare bir $A$ matrisi köşegen dışı tüm blokları sıfır olacak biçimde $A = \begin{bmatrix} A_1 & 0 \\ 0 & A_2 \end{bmatrix}$ formunda yazılabiliyorsa (burada $A_1$ ve $A_2$ kare alt bloklardır), kuvvet alırken çapraz bloklar hep sıfır kalır: $A^k = \begin{bmatrix} A_1^k & 0 \\ 0 & A_2^k \end{bmatrix}$. Büyük bir $4 \times 4$ matrisin küpünü almak yerine iki küçük $2 \times 2$ matrisin küpünü almak çok daha hızlı ve güvenlidir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Blok İşlemlerinde Sık Yapılan Hatalar',
        body: [
          String.raw`- Kesim uyumsuzluğu: $A$'nın sütunları $(2 + 1)$ bölünmüşken $B$'nin satırları $(1 + 2)$ bölündüyse blok çarpımı yapılamaz; çizgileri yeniden hizalamanız gerekir.`,
          String.raw`- Çarpım sırasını çevirmek: $A_{12}B_{21}$ ile $B_{21}A_{12}$ genellikle farklı boyutlarda bile olabilir, aynı boyutta olsalar da eşit olmazlar.`,
          String.raw`- Alt matris ile blok matrisi karıştırmak: Satır/sütun silince matris küçülür (alt matris); çizgi çekip parçalayınca matrisin toplam boyutu ve elemanları değişmez (blok matris).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex-01',
        title: 'Blok Köşegen Matrislerin Çarpımı',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & -1 & 4 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 2 \end{bmatrix}$$ çarpımını $2 \times 2$ bloklara ayırarak bulunuz.`,
        steps: [
          String.raw`Her iki $4 \times 4$ matrisi tam ortadan $(2 + 2) \times (2 + 2)$ biçiminde böleriz: $A = \begin{bmatrix} A_1 & 0 \\ 0 & A_2 \end{bmatrix}$ ve $B = \begin{bmatrix} B_1 & 0 \\ 0 & B_2 \end{bmatrix}$. Kesim çizgileri bire bir aynıdır.`,
          String.raw`Blok çarpım kuralını uygularsak çapraz terimler sıfır bloklarıyla çarpılıp kaybolur: $A_1 \cdot 0 + 0 \cdot B_2 = 0$ ve $0 \cdot B_1 + A_2 \cdot 0 = 0$. Geriye $AB = \begin{bmatrix} A_1 B_1 & 0 \\ 0 & A_2 B_2 \end{bmatrix}$ kalır.`,
          String.raw`İlk blok çarpımı: $A_1 B_1 = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1(2)+2(1) & 1(-1)+2(0) \\ 0(2)+3(1) & 0(-1)+3(0) \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 3 & 0 \end{bmatrix}$.`,
          String.raw`İkinci blok çarpımı: $A_2 B_2 = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 3 & 2 \end{bmatrix} = \begin{bmatrix} 2(1)+1(3) & 2(0)+1(2) \\ (-1)(1)+4(3) & (-1)(0)+4(2) \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 11 & 8 \end{bmatrix}$.`,
          String.raw`İki $2 \times 2$ bloğu esas köşegene, kalan iki köşeye $0_{2\times 2}$ yazarak $4 \times 4$ sonucu birleştiririz.`,
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & -1 & 0 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 0 & 5 & 2 \\ 0 & 0 & 11 & 8 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t5-ex-02',
        title: 'Köşegen Dışı Bloğu Sıfır Olmayan Blok Çarpımı',
        problem: String.raw`$$P = \left[\begin{array}{cc|cc} 1 & 0 & 2 & -1 \\ 0 & 1 & 0 & 3 \\ \hline 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & -1 \end{array}\right], \quad Q = \left[\begin{array}{cc|cc} 3 & 1 & 1 & 0 \\ -1 & 2 & 4 & -2 \\ \hline 0 & 0 & 1 & 2 \\ 0 & 0 & 3 & 0 \end{array}\right]$$ matrislerinin $PQ$ çarpımını $2 \times 2$ bloklarla hesaplayınız.`,
        steps: [
          String.raw`Bloklara ad verelim: $P = \begin{bmatrix} I_2 & C \\ 0 & D \end{bmatrix}$ ve $Q = \begin{bmatrix} E & F \\ 0 & G \end{bmatrix}$. Burada $C = \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}$, $D = \begin{bmatrix} 2 & 1 \\ 0 & -1 \end{bmatrix}$, $E = \begin{bmatrix} 3 & 1 \\ -1 & 2 \end{bmatrix}$, $F = \begin{bmatrix} 1 & 0 \\ 4 & -2 \end{bmatrix}$, $G = \begin{bmatrix} 1 & 2 \\ 3 & 0 \end{bmatrix}$.`,
          String.raw`Blok çarpım formülünü açalım: $PQ = \begin{bmatrix} I_2 E + C \cdot 0 & I_2 F + CG \\ 0 \cdot E + D \cdot 0 & 0 \cdot F + DG \end{bmatrix} = \begin{bmatrix} E & F + CG \\ 0 & DG \end{bmatrix}$.`,
          String.raw`Sağ üst blok için önce $CG = \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 2-3 & 4+0 \\ 0+9 & 0+0 \end{bmatrix} = \begin{bmatrix} -1 & 4 \\ 9 & 0 \end{bmatrix}$ bulunur. Üzerine $F$ ekleyelim: $F + CG = \begin{bmatrix} 1 & 0 \\ 4 & -2 \end{bmatrix} + \begin{bmatrix} -1 & 4 \\ 9 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 4 \\ 13 & -2 \end{bmatrix}$.`,
          String.raw`Sağ alt blok için $DG = \begin{bmatrix} 2 & 1 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 2+3 & 4+0 \\ 0-3 & 0+0 \end{bmatrix} = \begin{bmatrix} 5 & 4 \\ -3 & 0 \end{bmatrix}$ elde edilir.`,
          String.raw`Tüm blokları birleştirerek $4 \times 4$ çarpım matrisini yazarız.`,
        ],
        finalAnswer: String.raw`$PQ = \begin{bmatrix} 3 & 1 & 0 & 4 \\ -1 & 2 & 13 & -2 \\ 0 & 0 & 5 & 4 \\ 0 & 0 & -3 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t5-ex-03',
        title: 'Bloklarla Toplama ve Skaler Birleşim',
        problem: String.raw`$$A = \left[\begin{array}{cc|c} 2 & -1 & 4 \\ 0 & 3 & -2 \\ \hline 1 & 5 & 0 \end{array}\right], \quad B = \left[\begin{array}{cc|c} -1 & 2 & 1 \\ 3 & 0 & 5 \\ \hline -2 & 1 & 4 \end{array}\right]$$ için $2A - B$ matrisini verilen parçalama üzerinden hesaplayınız.`,
        steps: [
          String.raw`Her iki $3 \times 3$ matris de aynı $(2 + 1) \times (2 + 1)$ çizgi düzeniyle parçalandığı için blok bazlı skaler çarpım ve çıkarma uygulanabilir.`,
          String.raw`Sol üst ($2 \times 2$): $2A_{11} - B_{11} = \begin{bmatrix} 4 & -2 \\ 0 & 6 \end{bmatrix} - \begin{bmatrix} -1 & 2 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 5 & -4 \\ -3 & 6 \end{bmatrix}$.`,
          String.raw`Sağ üst ($2 \times 1$): $2A_{12} - B_{12} = \begin{bmatrix} 8 \\ -4 \end{bmatrix} - \begin{bmatrix} 1 \\ 5 \end{bmatrix} = \begin{bmatrix} 7 \\ -9 \end{bmatrix}$.`,
          String.raw`Sol alt ($1 \times 2$) ve sağ alt ($1 \times 1$): $2A_{21} - B_{21} = \begin{bmatrix} 2 & 10 \end{bmatrix} - \begin{bmatrix} -2 & 1 \end{bmatrix} = \begin{bmatrix} 4 & 9 \end{bmatrix}$ ve $2A_{22} - B_{22} = [0] - [4] = [-4]$.`,
        ],
        finalAnswer: String.raw`$2A - B = \left[\begin{array}{cc|c} 5 & -4 & 7 \\ -3 & 6 & -9 \\ \hline 4 & 9 & -4 \end{array}\right]$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$A$ matrisi $5 \times 4$ mertebesindedir ve satırları $(3 + 2)$, sütunları $(2 + 2)$ biçiminde parçalanmıştır. $B$ ise $4 \times 3$ mertebesindedir. Blok çarpımı $AB$'nin yapılabilmesi için $B$'nin satırları nasıl parçalanmalıdır? $B$'nin sütunlarını $(1 + 2)$ bölersek oluşan sonuç bloklarının mertebeleri neler olur?`,
        hint: String.raw`$A$'nın dikey (sütun) bölünmesi $B$'nin yatay (satır) bölünmesiyle bire bir eşleşmelidir.`,
        steps: [
          String.raw`$A$'nın sütunları $(2 + 2)$ biçiminde ayrıldığına göre $AB$ blok çarpımında $B$'nin satırları da mutlaka $(2 + 2)$ biçiminde ayrılmalıdır.`,
          String.raw`$B$'nin sütunları $(1 + 2)$ ayrılırsa $A$'nın $(3 + 2)$ satır bölünmesiyle birleşerek $AB$ üzerinde $(3 + 2) \times (1 + 2)$ boyutlu 4 sonuç bloğu oluşur.`,
          String.raw`Blok mertebeleri sırasıyla: $(AB)_{11}$ ($3 \times 1$), $(AB)_{12}$ ($3 \times 2$), $(AB)_{21}$ ($2 \times 1$) ve $(AB)_{22}$ ($2 \times 2$).`,
        ],
        answer: String.raw`$B$'nin satırları $(2 + 2)$ parçalanmalı; sonuç blokları $3 \times 1$, $3 \times 2$, $2 \times 1$ ve $2 \times 2$ olur.`,
      },
      {
        id: 'ch1-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$M = \begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}, \quad C = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$$ olduğuna göre blok çarpımı kullanarak $M^2$ matrisini bulunuz.`,
        hint: String.raw`Blokları doğrudan çarpınız: sağ üst blokta $I_2 C + C I_2 = 2C$ oluşur.`,
        steps: [
          String.raw`$M^2 = MM$ çarpımını $2 \times 2$ bloklarla yazalım: sol üst $I_2 I_2 + C \cdot 0 = I_2$, sağ üst $I_2 C + C I_2 = C + C = 2C$, sol alt $0 \cdot I_2 + I_2 \cdot 0 = 0$, sağ alt $0 \cdot C + I_2 I_2 = I_2$.`,
          String.raw`$2C$ bloğunu hesaplayalım: $2\begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}$.`,
          String.raw`$I_2$, $0_{2\times 2}$ ve $2C$ bloklarını açarak $4 \times 4$ matrisi yazalım.`,
        ],
        answer: String.raw`$M^2 = \begin{bmatrix} 1 & 0 & 4 & -2 \\ 0 & 1 & 6 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t5-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Önceki sorudaki $M = \begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}$ ($C = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$) matrisinin tersini $4 \times 4$ işlem yapmadan, $M^{-1} = \begin{bmatrix} X & Y \\ Z & W \end{bmatrix}$ blok kalıbıyla bulunuz.`,
        hint: String.raw`$MM^{-1} = I_4$ eşitliğini bloklara açıp alt satırdan başlayarak $Z, W, X, Y$ bloklarını çözünüz.`,
        steps: [
          String.raw`Blok çarpımıyla $\begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}\begin{bmatrix} X & Y \\ Z & W \end{bmatrix} = \begin{bmatrix} X + CZ & Y + CW \\ Z & W \end{bmatrix} = \begin{bmatrix} I_2 & 0 \\ 0 & I_2 \end{bmatrix}$ yazarız.`,
          String.raw`Alt satırdaki eşitliklerden doğrudan $Z = 0$ ve $W = I_2$ elde edilir.`,
          String.raw`Bunları üst satırda yerine koyarız: $X + C(0) = I_2 \implies X = I_2$ ve $Y + CI_2 = 0 \implies Y = -C$.`,
          String.raw`Soldan sağlama: $\begin{bmatrix} I_2 & -C \\ 0 & I_2 \end{bmatrix}\begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix} = \begin{bmatrix} I_2 & C - C \\ 0 & I_2 \end{bmatrix} = I_4$. $-C = \begin{bmatrix} -2 & 1 \\ -3 & 0 \end{bmatrix}$ bloğunu yerine yazarak $M^{-1}$ matrisini açık hâliyle yazarız.`,
        ],
        answer: String.raw`$M^{-1} = \begin{bmatrix} 1 & 0 & -2 & 1 \\ 0 & 1 & -3 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t6',
    chapterId: 'ch1',
    number: '1.6',
    title: 'Vektörler, Norm ve Birim Vektörler',
    shortSummary: 'İki, üç ve n-boyutlu uzayda vektör işlemleri, uzunluk ve standart birim vektörler.',
    pdfPages: 'PDF s. 21–33',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Sıcaklık ($25^{\circ}\text{C}$) ya da uzunluk ($125\text{ m}$) gibi büyüklükleri tek bir sayı eksiksiz tarif eder; bunlara skaler denir. Hız ve kuvvet gibi büyüklüklerde ise sayısal değerin yanında yön bilgisi de gerekir; bu tür yönlü nicelikler vektör olarak adlandırılır. Lineer cebirde bir vektörü iki farklı gözlükle okuruz: $\mathbb{R}^2$ ve $\mathbb{R}^3$ uzaylarında yönlü bir ok gibi, genel $\mathbb{R}^n$ uzayında ise $n$ reel sayıdan oluşan sıralı bir dizi (satır veya sütun matris) biçiminde. İkinci bakış açısı, resim çizemediğimiz 4, 10 ya da 100 boyutlu uzaylarda da aynı rahatlıkla hesap yapmamızı sağlar.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Konum Vektörü ve İki Nokta Arasındaki Vektör',
        body: [
          String.raw`$\mathbb{R}^2$ düzleminde orijinden $P(x, y)$ noktasına çizilen $\overrightarrow{OP}$ yönlü doğru parçası, $x = \begin{bmatrix} x \\ y \end{bmatrix}$ sütun matrisi (veya $(x, y)$ ikilisi) ile eşleştirilir. Başlangıcı orijinde olmayan, $P(x_1, y_1)$ noktasından başlayıp $Q(x_2, y_2)$ noktasında biten vektör ise "bitiş eksi başlangıç" farkıyla orijine taşınmış eşdeğer konum vektörüne bağlanır.`,
          String.raw`$\mathbb{R}^3$ uzayında da aynı tanım üçüncü bileşen $z$ eklenerek doğrudan geçerlidir.`,
        ],
        latex: String.raw`\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP} = (x_2 - x_1,\; y_2 - y_1) \quad (\mathbb{R}^2), \qquad \overrightarrow{PQ} = (x_2 - x_1,\; y_2 - y_1,\; z_2 - z_1) \quad (\mathbb{R}^3)`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'ℝⁿ Uzayında Vektör Eşitliği ve Temel İşlemler',
        body: [
          String.raw`$\mathbf{x} = (x_1, \dots, x_n)$ ve $\mathbf{y} = (y_1, \dots, y_n)$ vektörleri $\mathbb{R}^n$ uzayında, $c \in \mathbb{R}$ bir skaler olsun. Bütün işlemler matrislerde olduğu gibi bileşen bileşen gerçekleştirilir.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Eşitlik:} &\quad \mathbf{x} = \mathbf{y} \iff x_i = y_i \quad (i = 1, \dots, n) \\
\text{Toplama:} &\quad \mathbf{x} + \mathbf{y} = (x_1 + y_1, \dots, x_n + y_n) \\
\text{Çıkarma:} &\quad \mathbf{x} - \mathbf{y} = (x_1 - y_1, \dots, x_n - y_n) \\
\text{Skaler çarpma:} &\quad c\mathbf{x} = (cx_1, \dots, cx_n)
\end{aligned}`,
      },
      {
        type: 'diagram',
        diagramId: 'vector-addition-norm',
        caption: String.raw`İki boyutta vektör toplamı (uç uca ekleme / paralelkenar kuralı) ve dik bileşenlerden Pisagor ile hesaplanan uzunluk ($\|\mathbf{x}\|$).`,
      },
      {
        type: 'paragraph',
        text: String.raw`Geometrik olarak $\mathbf{x} + \mathbf{y}$ toplamı, $\mathbf{x}$ okunun ucuna $\mathbf{y}$ okunu eklediğinizde başlangıçtan son uca çizilen oktur (eşdeğer biçimde iki okun oluşturduğu paralelkenarın köşegeni). Skaler çarpım $c\mathbf{x}$, okun doğrultusunu koruyup uzunluğunu $|c|$ kat değiştirir; $c < 0$ olduğunda ok tam zıt yöne döner. Çıkarma işlemi $\mathbf{x} - \mathbf{y} = \mathbf{x} + (-\mathbf{y})$ biçiminde düşünüldüğünde ise başlangıçları aynı olan iki oktan $\mathbf{y}$'nin ucundan $\mathbf{x}$'in ucuna uzanan fark okunu verir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'ℝⁿ Uzayında Vektör İşlemlerinin 8 Özelliği',
        body: [
          String.raw`Her $\mathbf{x}, \mathbf{y}, \mathbf{z} \in \mathbb{R}^n$ ve her $r, s \in \mathbb{R}$ skaleri için aşağıdaki sekiz özellik sağlanır (bu yapı ileride vektör uzayı tanımının çekirdeğini oluşturur):`,
        ],
        latex: String.raw`\begin{aligned}
\text{(i)}\ & \mathbf{x}+\mathbf{y}=\mathbf{y}+\mathbf{x} & \text{(v)}\ & r(\mathbf{x}+\mathbf{y})=r\mathbf{x}+r\mathbf{y} \\
\text{(ii)}\ & (\mathbf{x}+\mathbf{y})+\mathbf{z}=\mathbf{x}+(\mathbf{y}+\mathbf{z}) & \text{(vi)}\ & (r+s)\mathbf{x}=r\mathbf{x}+s\mathbf{x} \\
\text{(iii)}\ & \mathbf{x}+\mathbf{0}=\mathbf{0}+\mathbf{x}=\mathbf{x} & \text{(vii)}\ & (rs)\mathbf{x}=r(s\mathbf{x}) \\
\text{(iv)}\ & \mathbf{x}+(-\mathbf{x})=\mathbf{0} & \text{(viii)}\ & 1\cdot\mathbf{x}=\mathbf{x}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Birleşim (Lineer Kombinasyon)',
        body: [
          String.raw`$\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_k$ vektörleri $\mathbb{R}^n$ uzayında, $c_1, c_2, \dots, c_k \in \mathbb{R}$ birer skaler olsun. Bu vektörleri skalerlerle ölçekleyip toplayarak kurulan aşağıdaki vektöre bu vektörlerin bir lineer birleşimi, $c_i$ sayılarına ise katsayılar denir (PDF s. 29).`,
        ],
        latex: String.raw`\mathbf{x} = c_1 \mathbf{x}_1 + c_2 \mathbf{x}_2 + \cdots + c_k \mathbf{x}_k`,
      },
      {
        type: 'heading',
        text: 'Öklid Normu, Uzaklık ve Birim Vektörler',
      },
      {
        type: 'paragraph',
        text: String.raw`Düzlemde $\mathbf{x} = (x_1, x_2)$ vektörü, dik kenarları $|x_1|$ ve $|x_2|$ olan bir dik üçgenin hipotenüsüdür; Pisagor teoreminden uzunluğu $\sqrt{x_1^2 + x_2^2}$ çıkar. Üç boyuta geçtiğimizde önce yatay tabandaki köşegeni $h = \sqrt{x_1^2 + x_2^2}$ olarak bulur, ardından dikey $x_3$ bileşeniyle Pisagor'u bir kez daha uygularız: $\sqrt{h^2 + x_3^2} = \sqrt{x_1^2 + x_2^2 + x_3^2}$. Aynı fikir $n$ boyuta doğrudan genişleyerek Öklid normunu doğurur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Norm, Öklid Uzaklığı ve Normalleştirme',
        body: [
          String.raw`$\mathbf{x} = (x_1, \dots, x_n)$ ve $\mathbf{y} = (y_1, \dots, y_n)$ vektörleri $\mathbb{R}^n$ uzayında olsun:`,
          String.raw`- Öklid normu ($\|\mathbf{x}\|$), vektörün uzunluğunu veya büyüklüğünü verir.`,
          String.raw`- Öklid uzaklığı ($d(\mathbf{x}, \mathbf{y})$), iki nokta arasındaki fark okunun uzunluğudur.`,
          String.raw`- Normu tam $1$ olan vektöre birim vektör denir. Sıfırdan farklı bir $\mathbf{x}$ vektörünü kendi uzunluğuna bölerek aynı yönde bir birim vektör elde etme işlemine normalleştirme adı verilir.`,
        ],
        latex: String.raw`\begin{aligned}
\|\mathbf{x}\| &= \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2} \\
d(\mathbf{x}, \mathbf{y}) &= \|\mathbf{x} - \mathbf{y}\| = \sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2 + \cdots + (x_n - y_n)^2} \\
\mathbf{u} &= \frac{1}{\|\mathbf{x}\|}\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Normun Üç Temel Özelliği',
        body: [
          String.raw`Her $\mathbf{x} \in \mathbb{R}^n$ ve her $c \in \mathbb{R}$ için:`,
          String.raw`- (i) $\|\mathbf{x}\| \ge 0$ (karelerin toplamının karekökü asla negatif olamaz).`,
          String.raw`- (ii) $\|\mathbf{x}\| = 0 \iff \mathbf{x} = \mathbf{0}$ (uzunluk yalnızca tüm bileşenler sıfırsa sıfır olur).`,
          String.raw`- (iii) $\|c\mathbf{x}\| = |c|\,\|\mathbf{x}\|$ (çünkü $\sqrt{c^2 x_1^2 + \cdots + c^2 x_n^2} = \sqrt{c^2}\,\|\mathbf{x}\| = |c|\,\|\mathbf{x}\|$).`,
          String.raw`Normalleştirmenin gerçekten birim vektör ürettiği (iii) maddesinden hemen görülür: $c = 1/\|\mathbf{x}\| > 0$ alındığında $\|\mathbf{u}\| = \|c\mathbf{x}\| = \frac{1}{\|\mathbf{x}\|}\|\mathbf{x}\| = 1$ çıkar.`,
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Standart Birim Vektörler',
        body: [
          String.raw`Koordinat eksenlerinin pozitif yönünde $1$ birim uzunluğundaki vektörlere standart birim vektörler denir. $\mathbb{R}^2$'de $\mathbf{i} = (1, 0)$, $\mathbf{j} = (0, 1)$; $\mathbb{R}^3$'te $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$, $\mathbf{k} = (0, 0, 1)$ biçiminde gösterilir.`,
          String.raw`Genel olarak $\mathbb{R}^n$'de $\mathbf{e}_1 = (1, 0, \dots, 0), \mathbf{e}_2 = (0, 1, \dots, 0), \dots, \mathbf{e}_n = (0, \dots, 0, 1)$ kullanılır. Her $\mathbf{x} = (x_1, \dots, x_n)$ vektörü bu vektörlerin tek bir lineer birleşimi olarak yazılır; örneğin $(2, -2, 3) = 2\mathbf{i} - 2\mathbf{j} + 3\mathbf{k}$.`,
        ],
        latex: String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + \cdots + x_n\mathbf{e}_n`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Vektör ve Norm Hesaplarında Sık Yapılan Hatalar',
        body: [
          String.raw`- Sıfır vektörünü normalleştirmeye çalışmak: $\|\mathbf{0}\| = 0$ olduğu için $1/\|\mathbf{0}\|$ tanımsızdır; sıfır vektörünün yönü yoktur.`,
          String.raw`- Mutlak değeri düşürmek: $\|-3\mathbf{x}\|$ değeri $-3\|\mathbf{x}\|$ değil, $|-3|\,\|\mathbf{x}\| = 3\|\mathbf{x}\|$ olur.`,
          String.raw`- En sonda karekök almayı unutmak: Bileşenlerin kareleri toplamı $\|\mathbf{x}\|$ değil, $\|\mathbf{x}\|^2$ değerini verir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex-01',
        title: 'Bir Vektörü Normalleştirme (Birim Vektör Bulma)',
        problem: String.raw`$\mathbf{v} = (2, -6, 3) \in \mathbb{R}^3$ vektörünün normunu ve $\mathbf{v}$ ile aynı yöndeki $\mathbf{u}$ birim vektörünü bulunuz.`,
        steps: [
          String.raw`Öklid normu formülünü uygularız: $\|\mathbf{v}\| = \sqrt{2^2 + (-6)^2 + 3^2} = \sqrt{4 + 36 + 9} = \sqrt{49} = 7$.`,
          String.raw`$\mathbf{v} \ne \mathbf{0}$ olduğundan normalleştirme yapılabilir: $\mathbf{u} = \frac{1}{\|\mathbf{v}\|}\mathbf{v} = \frac{1}{7}(2, -6, 3) = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
          String.raw`Pozitif bir skaler ($\frac{1}{7} > 0$) ile çarptığımız için yön korunmuştur. Uzunluğun $1$ olduğunu doğrulayalım: $\|\mathbf{u}\| = \sqrt{\left(\frac{2}{7}\right)^2 + \left(-\frac{6}{7}\right)^2 + \left(\frac{3}{7}\right)^2} = \sqrt{\frac{4 + 36 + 9}{49}} = \sqrt{\frac{49}{49}} = 1$.`,
        ],
        finalAnswer: String.raw`$\|\mathbf{v}\| = 7$ ve $\mathbf{u} = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
      },
      {
        id: 'ch1-t6-ex-02',
        title: 'ℝ⁴ Uzayında İki Nokta Arasındaki Vektör ve Uzaklık',
        problem: String.raw`$P = (2, 3, 4, 2)$ ve $Q = (1, 0, 3, 4)$ noktaları $\mathbb{R}^4$ uzayında verildiğine göre $\overrightarrow{PQ}$ vektörünü ve $d(P, Q)$ uzaklığını bulunuz.`,
        steps: [
          String.raw`Bitiş eksi başlangıç kuralıyla fark vektörünü hesaplayalım: $\overrightarrow{PQ} = Q - P = (1 - 2,\; 0 - 3,\; 3 - 4,\; 4 - 2) = (-1, -3, -1, 2)$.`,
          String.raw`Öklid uzaklığı bu fark vektörünün normudur: $d(P, Q) = \|\overrightarrow{PQ}\| = \sqrt{(-1)^2 + (-3)^2 + (-1)^2 + 2^2} = \sqrt{1 + 9 + 1 + 4} = \sqrt{15}$.`,
          String.raw`Not: Sırayı çevirip $P - Q = (1, 3, 1, -2)$ alsaydık norm özelliği $\|-\mathbf{w}\| = |-1|\|\mathbf{w}\| = \|\mathbf{w}\|$ gereği uzaklık yine $\sqrt{15}$ çıkardı (PDF s. 32).`,
        ],
        finalAnswer: String.raw`$\overrightarrow{PQ} = (-1, -3, -1, 2)$ ve $d(P, Q) = \sqrt{15}$.`,
      },
      {
        id: 'ch1-t6-ex-03',
        title: 'Lineer Birleşim, Standart Birim Vektörler ve Skaler Norm',
        problem: String.raw`$\mathbf{u} = (1, 2, 1)$, $\mathbf{v} = (3, 2, -2)$ ve $\mathbf{w} = (1, 1, 2)$ vektörleri için $\mathbf{r} = 2\mathbf{u} - \mathbf{v} + 2\mathbf{w}$ vektörünü $\mathbf{i}, \mathbf{j}, \mathbf{k}$ cinsinden yazınız; ardından $\|\mathbf{r}\|$ ve $\|-2\mathbf{r}\|$ değerlerini bulunuz.`,
        steps: [
          String.raw`Önce skaler çarpımları hesaplayalım: $2\mathbf{u} = (2, 4, 2)$, $-\mathbf{v} = (-3, -2, 2)$ ve $2\mathbf{w} = (2, 2, 4)$.`,
          String.raw`Bileşen bileşen toplayalım: $\mathbf{r} = (2 - 3 + 2,\; 4 - 2 + 2,\; 2 + 2 + 4) = (1, 4, 8)$.`,
          String.raw`Standart birim vektörler cinsinden yazılış: $\mathbf{r} = \mathbf{i} + 4\mathbf{j} + 8\mathbf{k}$.`,
          String.raw`Norm hesabı: $\|\mathbf{r}\| = \sqrt{1^2 + 4^2 + 8^2} = \sqrt{1 + 16 + 64} = \sqrt{81} = 9$.`,
          String.raw`$\|c\mathbf{r}\| = |c|\,\|\mathbf{r}\|$ kuralından $\|-2\mathbf{r}\| = |-2| \cdot 9 = 2 \cdot 9 = 18$ elde edilir.`,
        ],
        finalAnswer: String.raw`$\mathbf{r} = \mathbf{i} + 4\mathbf{j} + 8\mathbf{k}$, $\|\mathbf{r}\| = 9$ ve $\|-2\mathbf{r}\| = 18$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbf{x} = (1, -2, 2, 0)$ ve $\mathbf{y} = (-3, 0, 2, 4)$ vektörleri için $\|2\mathbf{x} + \mathbf{y}\|$ değerini hesaplayınız.`,
        hint: String.raw`Önce $2\mathbf{x} + \mathbf{y}$ bileşenlerini bulun, sonra norm formülünü uygulayın.`,
        steps: [
          String.raw`Skaler çarpımla $2\mathbf{x} = (2, -4, 4, 0)$ elde edilir.`,
          String.raw`Bileşen bileşen toplarsak $2\mathbf{x} + \mathbf{y} = (2 + (-3),\; -4 + 0,\; 4 + 2,\; 0 + 4) = (-1, -4, 6, 4)$.`,
          String.raw`$\mathbb{R}^4$ norm formülünden $\|2\mathbf{x} + \mathbf{y}\| = \sqrt{(-1)^2 + (-4)^2 + 6^2 + 4^2} = \sqrt{1 + 16 + 36 + 16} = \sqrt{69}$.`,
        ],
        answer: String.raw`$\sqrt{69}$.`,
      },
      {
        id: 'ch1-t6-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$A = (1, k, -2)$ ve $B = (3, -1, 4)$ noktaları arasındaki Öklid uzaklığının $7$ olması için $k$ hangi reel değerleri almalıdır?`,
        hint: String.raw`$d(A, B) = \|B - A\| = 7$ eşitliğinin her iki tarafının karesini alınız.`,
        steps: [
          String.raw`Fark vektörünü yazalım: $B - A = (3 - 1,\; -1 - k,\; 4 - (-2)) = (2,\; -1 - k,\; 6)$.`,
          String.raw`Uzaklık eşitliğini kuralım: $\sqrt{2^2 + (-1 - k)^2 + 6^2} = 7 \implies \sqrt{4 + (k + 1)^2 + 36} = 7 \implies \sqrt{40 + (k + 1)^2} = 7$.`,
          String.raw`Karesini alıp çözelim: $40 + (k + 1)^2 = 49 \implies (k + 1)^2 = 9 \implies k + 1 = \pm 3$.`,
          String.raw`Buradan $k = 2$ veya $k = -4$ bulunur. İki değer de $(-1 - k)^2 = 9$ verdiğinden uzaklığı $7$ yapar.`,
        ],
        answer: String.raw`$k = 2$ veya $k = -4$.`,
      },
      {
        id: 'ch1-t6-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$\mathbb{R}^4$ uzayında $\mathbf{a} = 2\mathbf{e}_1 - \mathbf{e}_2 + 2\mathbf{e}_3 - 4\mathbf{e}_4$ vektörüyle aynı yöndeki $\mathbf{u}$ birim vektörünü bulunuz ve $\|\mathbf{u}\| = 1$ olduğunu doğrulayınız. Ayrıca $\|t\mathbf{a}\| = 15$ eşitliğini sağlayan $t > 0$ sayısını belirleyiniz.`,
        hint: String.raw`Önce $\mathbf{a}$ vektörünü koordinat biçiminde yazıp normunu bulun; ikinci kısımda $\|t\mathbf{a}\| = |t|\,\|\mathbf{a}\|$ özelliğini kullanın.`,
        steps: [
          String.raw`Standart birim vektör katsayılarından $\mathbf{a} = (2, -1, 2, -4)$ yazılır.`,
          String.raw`Norm hesabı: $\|\mathbf{a}\| = \sqrt{2^2 + (-1)^2 + 2^2 + (-4)^2} = \sqrt{4 + 1 + 4 + 16} = \sqrt{25} = 5$.`,
          String.raw`Normalleştirme: $\mathbf{u} = \frac{1}{5}(2, -1, 2, -4) = \left(\frac{2}{5}, -\frac{1}{5}, \frac{2}{5}, -\frac{4}{5}\right)$.`,
          String.raw`Doğrulama: $\|\mathbf{u}\| = \sqrt{\frac{4 + 1 + 4 + 16}{25}} = \sqrt{\frac{25}{25}} = 1$.`,
          String.raw`İkinci kısım için $t > 0$ olduğundan $\|t\mathbf{a}\| = |t|\,\|\mathbf{a}\| = 5t = 15 \implies t = 3$.`,
        ],
        answer: String.raw`$\mathbf{u} = \left(\frac{2}{5}, -\frac{1}{5}, \frac{2}{5}, -\frac{4}{5}\right)$ ve $t = 3$.`,
      },
    ],
  },
];
