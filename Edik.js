const edikBindings = {
  headerTitle: "header h1",
  bioText: ".cards1 h3.card1",
  contactText: ".cards1 h4.card1",
  backLink: "header .btn-like"
};

const edikDict = {
  he: {
    headerTitle: "הגלריה של אדוארד",
    bioText:
      "נולד בשנת 1973. בשנת 1990 עלה לישראל יחד עם הוריו ואחותו. בשנת 2001 החל את לימודיו ברוסיה, במכון הממלכתי האקדמי לציור, פיסול ואדריכלות ע״ש רפין שבסנקט פטרבורג, וסיים בהצלחה את לימודיו בשנת 2007, כאשר קיבל תואר שני באמנות במגמת גרפיקה. בשנת 2007 חזר לישראל, לעיר אשקלון, ופתח את בית הדפוס 'STR'. מאז 2019 עובד במקצועו בבית הספר אורט ע״ש אדיבי, ומאז 2020 משמש מורה לציור ולקומפוזיציה בבית ספר לאמנות.",
    contactText: "לקניית הציורים ולהדפסות – 054-765-0862\nn.547650862@gmail.com",
    backLink: "חזרה"
  },

  ru: {
    headerTitle: "Галерея Эдуарда",
    bioText:
      "Родился в 1973 году. В 1990 году репатриировался в Израиль вместе с родителями и сестрой. В 2001 году начал обучение в России, в Государственной академии живописи, скульптуры и архитектуры им. Репина в Санкт-Петербурге, и успешно окончил её в 2007 году, получив степень магистра искусств по специальности графика. В 2007 году вернулся в Израиль, в город Ашкелон, и открыл типографию «STR». С 2019 года работает по профессии в школе ОРТ им. Адави, а с 2020 года преподаёт живопись и композицию в художественной школе.",
    contactText: "Для покупки картин и печати – 054-765-0862\nn.547650862@gmail.com",
    backLink: "Назад"
  },

  en: {
    headerTitle: "Edward’s Gallery",
    bioText:
      "Born in 1973. In 1990 he immigrated to Israel together with his parents and sister. In 2001 he began his studies in Russia, at the Repin Academic Institute of Painting, Sculpture and Architecture in Saint Petersburg, and successfully completed his studies in 2007, receiving a Master of Arts degree in Graphics. In 2007 he returned to Israel, to the city of Ashkelon, and opened the 'STR' print shop. Since 2019 he has been working professionally at ORT Adavi School, and since 2020 he has been teaching painting and composition at an art school.",
    contactText: "For purchasing paintings and prints – 054-765-0862\nn.547650862@gmail.com",
    backLink: "Back"
  }
};

function getInitialLang() {
  const saved = localStorage.getItem("lang_edik");
  if (saved) return saved;
  const sys = (navigator.language || "he").toLowerCase();
  if (sys.startsWith("he")) return "he";
  if (sys.startsWith("ru")) return "ru";
  return "en";
}

function applyEdikLang(lang) {
  const dict = edikDict[lang] || edikDict.he;

  const isRTL = lang === "he";
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", isRTL);
  document.body.classList.toggle("ltr", !isRTL);
  document.body.style.textAlign = isRTL ? "right" : "left";

  Object.entries(edikBindings).forEach(([key, sel]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    if (typeof dict[key] === "string") el.textContent = dict[key];
  });
}

function setLang(lang) {
  localStorage.setItem("lang_edik", lang);
  applyEdikLang(lang);
}

window.setLang = setLang;

document.addEventListener("DOMContentLoaded", () => {
  applyEdikLang(getInitialLang());
});
