// ===== i18n for Edik page (he/ru/en) — no HTML changes needed =====

// Selectors of existing elements (we don't touch the HTML)
const edikBindings = {
  headerTitle: "header h1",
  bioText: ".cards1 h3.card1",
  backLink: "header .btn-like", // "חזרה"
};

const edikDict = {
  he: {
    headerTitle: "הגלריה של אדוארד",
    bioText:
      "נולד בשנת 1973. בשנת 1990 עלה לישראל יחד עם הוריו ואחותו. בשנת 2001 החל את לימודיו ברוסיה, במכון הממלכתי האקדמי לציור, פיסול ואדריכלות ע״ש רפין שבסנקט פטרבורג, וסיים בהצלחה בשנת 2007 עם תואר שני באמנות במגמת גרפיקה. בשנת 2007 חזר לאשקלון ופתח את בית הדפוס “STR”. מאז 2019 עובד במקצועו בבית הספר אורט ע״ש אדיבי, ומאז 2020 משמש מורה לציור ולקומפוזיציה בבית ספר לאמנות.",
    backLink: "חזרה",
  },
  ru: {
    headerTitle: "Галерея Эдуарда",
    bioText:
      "Эдуард Штраснер, родился в 1973 году. В 1990 году репатриировался в Израиль вместе с родителями и сестрой. В 2001 году поступил в Санкт-Петербургский государственный академический институт живописи, скульптуры и архитектуры им. И.Е. Репина и успешно окончил его в 2007 году, получив степень магистра искусства по направлению «Графика». В 2007 году вернулся в Израиль, в Ашкелон, где открыл типографию «STR». С 2019 года работает по специальности в школе ОРТ им. Адиви, а с 2020 года — преподаватель «Рисунка и композиции» в художественной школе.",
    backLink: "Назад",
  },
  en: {
    headerTitle: "Edward’s Gallery",
    bioText:
      "Born in 1973. In 1990 he immigrated to Israel with his parents and sister. In 2001 he began studies at the Ilya Repin St. Petersburg State Academic Institute of Painting, Sculpture and Architecture, and graduated in 2007 with a Master’s degree in Art (Graphics). In 2007 he returned to Ashkelon, Israel, and opened the “STR” print shop. Since 2019 he has worked in his profession at ORT Adivi, and since 2020 he has taught Drawing and Composition at an art school.",
    backLink: "Back",
  },
};

// Detect initial language (localStorage -> browser -> he)
function getInitialLang() {
  const saved = localStorage.getItem("lang");
  if (saved) return saved;
  const nav = (navigator.language || "he").toLowerCase();
  if (nav.startsWith("he")) return "he";
  if (nav.startsWith("ru")) return "ru";
  return "en";
}

function applyEdikLang(lang) {
  const dict = edikDict[lang] || edikDict.he;

  // Direction & language
  const isRTL = lang === "he" || lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? "rtl" : "ltr";
  document.body.classList.toggle("ltr", !isRTL);
  document.body.classList.toggle("rtl", isRTL);

  // Update elements
  Object.entries(edikBindings).forEach(([key, sel]) => {
    const el = document.querySelector(sel);
    if (!el || typeof dict[key] !== "string") return;
    el.textContent = dict[key];
  });
}

// Global for the existing buttons
function setLang(lang) {
  localStorage.setItem("lang", lang);
  applyEdikLang(lang);
}
window.setLang = setLang;

// Init on load
document.addEventListener("DOMContentLoaded", () => {
  applyEdikLang(getInitialLang());
});
