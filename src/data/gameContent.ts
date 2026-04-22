export type LevelContent = {
  id: number;
  key: string;
  promptText: string;
  answer: number;
  successText: string;
  parentNote: string;
};

export type StartContent = {
  title: string;
  subtitle: string;
  buttonText: string;
};

export type TutorialContent = {
  id: number;
  title: string;
  body: string;
  buttonText: string;
};

export type ResultContent = {
  /** Çocuk için kısa kapanış; sayı, skor veya doğru/yanlış içermez. */
  childClosingLine: string;
  restartButtonText: string;
};

/** Oyun oturumu bittiğinde sonuç ekranına iletilen özet (yasal metin + oran). */
export type GameSessionStats = {
  correctCount: number;
  totalLevels: number;
};

/** Veli alanı: yasal bilgilendirme + doğru seçim oranı (oyun içi). */
export function formatResultParentClosingNote(stats: GameSessionStats): string {
  const totalLevels = Math.max(0, stats.totalLevels);
  const correctCount =
    totalLevels > 0
      ? Math.min(Math.max(0, stats.correctCount), totalLevels)
      : 0;
  const pct =
    totalLevels > 0 ? Math.round((correctCount / totalLevels) * 100) : 0;

  return (
    "Yasal bilgilendirme: Bu uygulama tıbbi tanı, terapi veya resmi gelişim ölçümü sunmaz; buradaki metinler yalnızca genel bilgilendirme amaçlıdır. " +
    `Bu turdaki seçimlere göre ${correctCount} / ${totalLevels} seviyede ilk yanıt doğru olmuş ve doğru bilme oranı %${pct} olarak özetlenmiştir. ` +
    "Bu oran yalnızca oyundaki seçimlere dayanır; akademik başarı veya yetenek taahhüdü anlamına gelmez. Nicel özeti çocuğa baskı kurmadan paylaşmayın; destekleyici ve yargısız bir dil kullanmanız önerilir."
  );
}

/** Yanlış sayı seçildiğinde seviye geçişinde gösterilen nötr kısa mesaj (değerlendirme dili yok). */
export const levelFlowCopy = {
  neutralAdvancePopup: "Haydi bir sonraki resme göz atalım!",
} as const;

export const startContent: StartContent = {
  title: "Sayı Avı",
  subtitle: "Hayvan dostlarımızın üzerindeki gizli sayıları bulalım.",
  buttonText: "Oyuna Başla",
};

export const tutorialPages: TutorialContent[] = [
  {
    id: 1,
    title: "Nasıl Oynanır?",
    body: "Her resimde bir hayvanın üzerinde gizli bir sayı var. Noktalı bölgeye dikkatlice bak.",
    buttonText: "Devam Et",
  },
  {
    id: 2,
    title: "Unutma",
    body: "Acele etme. Sayıyı gördüğünde seç. Emin değilsen bir kez daha bakabilirsin.",
    buttonText: "Hazırım",
  },
];

export const levelContents: LevelContent[] = [
  {
    id: 1,
    key: "whale",
    promptText:
      "Neşeli balina yüzüyor. Karnındaki gizli sayı sence kaç?",
    answer: 1,
    successText: "Harika! Balinanın karnındaki sayı 1.",
    parentNote:
      "Veli notu: Çocuğun sayıyı ne kadar sürede fark ettiğini sakince gözlemleyin.",
  },
  {
    id: 2,
    key: "monkey",
    promptText: "Maymun dallarda sallanıyor. Karnındaki gizli sayı hangisi?",
    answer: 2,
    successText: "Süper! Maymundaki sayı 2.",
    parentNote:
      "Veli notu: Hemen cevap vermek zorunda hissettirmeden doğal tepkisini izleyin.",
  },
  {
    id: 3,
    key: "pig",
    promptText:
      "Büyük domuz güneşte keyif yapıyor. Karnındaki sayı kaç olabilir?",
    answer: 3,
    successText: "Aferin! Büyük domuzdaki sayı 3.",
    parentNote:
      "Veli notu: Hedef nesneyi seçmekte zorlanıyor mu, kısa not alabilirsiniz.",
  },
  {
    id: 4,
    key: "chicken",
    promptText:
      "Sevimli tavuk geziyor. Karnındaki gizli sayıyı bulabilir misin?",
    answer: 4,
    successText: "Doğru bildin! Tavuktaki sayı 4.",
    parentNote:
      "Veli notu: Gözlerini kısma, yaklaşma veya kararsızlık davranışlarını gözlemleyin.",
  },
  {
    id: 5,
    key: "snail",
    promptText:
      "Yavaş yavaş ilerleyen salyangozun kabuğunda hangi sayı saklı?",
    answer: 5,
    successText: "Çok iyi! Salyangozdaki sayı 5.",
    parentNote:
      "Veli notu: Yanıt öncesi uzun süre bakıyorsa bunu sadece not edin, yönlendirmeyin.",
  },
  {
    id: 6,
    key: "bird",
    promptText: "Küçük kuş dalda durmuş. Kanadındaki sayı kaç dersin?",
    answer: 6,
    successText: "Harika! Kuştaki sayı 6.",
    parentNote:
      "Veli notu: Kısa süreli gözlem yeterli; baskı kurmadan devam edin.",
  },
  {
    id: 7,
    key: "ladybug",
    promptText:
      "Uğur böceği yaprağın üstünde yürüyor. Sırtındaki sayı kaç?",
    answer: 7,
    successText: "Süper! Uğur böceğindeki sayı 7.",
    parentNote:
      "Veli notu: Benzer renkleri ayırt etmekte zorlanma olup olmadığını izleyin.",
  },
  {
    id: 8,
    key: "butterfly",
    promptText:
      "Renkli kelebek uçuyor. Kanadında hangi sayı gizlenmiş?",
    answer: 8,
    successText: "Aferin! Kelebekteki sayı 8.",
    parentNote:
      "Veli notu: Çocuk tahmin mi ediyor, yoksa görerek mi söylüyor, bunu gözlemleyin.",
  },
  {
    id: 9,
    key: "fish",
    promptText: "Balık mavi suda yüzüyor. Üzerindeki gizli sayı kaç?",
    answer: 9,
    successText: "Çok iyi! Balıktaki sayı 9.",
    parentNote:
      "Veli notu: Özellikle benzer tonlarda kararsız kalıyorsa bunu not etmeniz yeterli.",
  },
  {
    id: 10,
    key: "frog",
    promptText:
      "Mutlu kurbağa zıplamaya hazır. Karnındaki sayı hangisi?",
    answer: 10,
    successText: "Mükemmel! Kurbağadaki sayı 10.",
    parentNote:
      "Veli notu: Tüm oyun sonunda hangi sayılarda daha çok zorlandığını genel olarak değerlendirin.",
  },
];

export const resultContent: ResultContent = {
  childClosingLine:
    "Bugün hayvan dostlarınla birlikte oynadık; birlikte güzel vakit geçirdik!",
  restartButtonText: "Yeniden Oyna",
};

export function getLevelContent(id: number): LevelContent | undefined {
  return levelContents.find((l) => l.id === id);
}
