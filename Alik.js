/* alik-i18n.js
   i18n for Alik page: HE / RU / EN
   Requires the buttons: setLang('he'|'ru'|'en')
*/

const alikBindings = {
  headerTitle: "header h1",
  bioText: ".cards1 h3.card1",
  bookTitle: ".book h1",
  backLink: "header .btn-like",
  contactText: ".cards1 h4.card1"   // ← חדש
};

const alikDict = {
  he: {
    _meta: { lang: "he", dir: "rtl", docTitle: "הספר וההמצאה של אליק" },
    headerTitle: "הספר וההמצאה של אליק",
    bioText:
      "נולד בשנת 1950. בשנת 1967 סיים את לימודיו בבית הספר התיכון בהצטיינות וקיבל מדליית כסף. בוגר המכון הפוליטכני בלנינגרד. בשנים האחרונות ללימודיו במכון (כולל עבודת הדיפלומה) עסק בלימוד ובמחקר של תופעות המתעוררות במנועים אסינכרוניים ליניאריים. לאחר מכן המציא מנוע חשמלי ליניארי סינכרוני משלו, הפועל על עיקרון חדש, ועל בסיס עיקרון זה ניתן למנוע שם ממציאו. בשנת 1990 היגר עם משפחתו לישראל. עם הגעתו לישראל התעניין בקבלה ובחיפוש משמעות החיים. בנושא זה כתב מאמר בשם \"למצוא את עצמך\".",
    bookTitle: "לגלות את עצמך — הדרך אל האור",
    backLink: "חזרה",
    contactText: "להסברים על הספר 050-894-8622\nstrasner.el@gmail.com"   // ← חדש
  },

  ru: {
    _meta: { lang: "ru", dir: "ltr", docTitle: "Книга и изобретение Алика" },
    headerTitle: "Книга и изобретение Алика",
    bioText:
      "Родился в 1950 году. В 1967 окончил среднюю школу с отличием и получил серебряную медаль. Выпускник Ленинградского политехнического института. В последние годы обучения в институте (включая дипломную работу) занимался изучением и исследованием эффектов в линейных асинхронных двигателях. Впоследствии изобрёл собственный линейный синхронный электродвигатель, работающий на новом принципе, и двигатель получил имя автора изобретения. В 1990 году эмигрировал с семьёй в Израиль. По приезде в Израиль заинтересовался Каббалой и поиском смысла жизни. На эту тему написал статью «Найти себя».",
    bookTitle: "Найти себя — путь к Свету",
    backLink: "Назад",
    contactText: "По вопросам о книге: 050-894-8622\nstrasner.el@gmail.com"  // ← חדש
  },

  en: {
    _meta: { lang: "en", dir: "ltr", docTitle: "Alik’s Book and Invention" },
    headerTitle: "Alik’s Book and Invention",
    bioText:
      "Born in 1950. In 1967 he graduated high school with honors and received a silver medal. He is a graduate of the Leningrad Polytechnic Institute. In his final years at the institute (including his thesis) he studied and researched phenomena in linear asynchronous motors. Later he invented his own linear synchronous electric motor based on a new principle, and the motor was named after him as the inventor. In 1990 he immigrated to Israel with his family. Upon arriving in Israel, he became interested in Kabbalah and the search for the meaning of life. On this topic he wrote an essay titled “Find Yourself.”",
    bookTitle: "Find Yourself — The Path to the Light",
    backLink: "Back",
    contactText: "For questions about the book: 050-894-8622\nstrasner.el@gmail.com"   // ← חדש
  }
};

/* === bidi helpers === */
// מוסיף סימן כיווניות בלתי־נראה בסוף שורה כדי שהנקודה/מרכאות לא “יברחו”
function withDirectionalMark(str, isRTL) {
  if (typeof str !== "string") return str;
  const LRM = "\u200E"; // Left-to-Right Mark
  const RLM = "\u200F"; // Right-to-Left Mark
  const endsNeutral = /[\s"'\)\]\}\u00AB\u00BB«».,;:!?–-]$/.test(str);
  return endsNeutral ? str + (isRTL ? RLM : LRM) : str;
}

// מחליף טקסט + קובע dir מקומי לאלמנט כדי לבודד כיווניות
function applyText(selector, text, isRTL) {
  const el = document.querySelector(selector);
  if (!el || typeof text !== "string") return;
  el.setAttribute("dir", isRTL ? "rtl" : "ltr");
  el.textContent = withDirectionalMark(text, isRTL);
}

// הגדרת lang/dir למסמך + מחלקות על body לשליטה ב-CSS
function setDirAndLang(meta) {
  const html = document.documentElement;
  const body = document.body;
  if (!meta) return;

  if (meta.lang) html.setAttribute("lang", meta.lang);
  if (meta.dir) html.setAttribute("dir", meta.dir);
  if (meta.docTitle)
    document.title = withDirectionalMark(meta.docTitle, meta.dir === "rtl");

  body.classList.toggle("rtl", meta.dir === "rtl");
  body.classList.toggle("ltr", meta.dir !== "rtl");
  body.style.textAlign = meta.dir === "rtl" ? "right" : "left";
}

function setLang(lang) {
  const pack = alikDict[lang] || alikDict.he;
  const isRTL = (pack._meta?.dir || "rtl") === "rtl";

  setDirAndLang(pack._meta);

  applyText(alikBindings.headerTitle, pack.headerTitle, isRTL);
  applyText(alikBindings.bioText, pack.bioText, isRTL);
  applyText(alikBindings.bookTitle, pack.bookTitle, isRTL);
  applyText(alikBindings.backLink, pack.backLink, isRTL);
  applyText(alikBindings.contactText, pack.contactText, isRTL);   // ← חדש

  // שמירת העדפה
  try { localStorage.setItem("alik_lang", lang); } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  // טעינת שפה שנשמרה או ברירת מחדל: עברית
  const saved = (() => {
    try { return localStorage.getItem("alik_lang"); } catch (_) { return null; }
  })();

  setLang(saved || "he");

  // חשיפת setLang לגלובל (כפתורים קיימים ב-HTML)
  window.setLang = setLang;
});
