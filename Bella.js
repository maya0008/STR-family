const bellaBindings = {
  headerTitle: "header h1",
  bioText: ".cards1 h3.card1",
  backLink: "header .btn-like", // "חזרה"

  // טקסט יצירת קשר (h4)
  contactText: ".cards1 h4.card1",

  // כותרות הספרים:
  book1Title: ".frames .frame:nth-child(1) h2",
  book2Title: ".frames .frame:nth-child(2) h2",

  // ה־iframes עצמם (לטובת title לנגישות)
  book1Frame: ".frames .frame:nth-child(1) iframe",
  book2Frame: ".frames .frame:nth-child(2) iframe",
};

const bellaDict = {
  he: {
    headerTitle: "הספרים של בלה",
    bioText:
      "נולדה בשנת 1950. בשנת 1967 סיימה את לימודיה בבית הספר. בוגרת המכון לתרבות בלנינגרד (המחלקה למידע טכני). בשנת 1990 עלתה לישראל יחד עם כל משפחתה. התעניינה במיוחד בייחודיה של הדקדוק העברי (העברית). תחביב זה הוביל אותה להוצאתם לאור של שני ספרים: \"מדברים יפה ונכון\" ו־\"1 + 1\", המסייעים לדוברי רוסית בישראל להסתגל ביתר קלות לחברה הישראלית.",
    backLink: "חזרה",

    // טקסט יצירת קשר
    contactText: "לקניית הספרים - 054-477-9492\nstrasner.el@gmail.com",

    // כותרות הספרים
    book1Title: "הספר \"1+1\"",
    book2Title: "הספר \"מדברים יפה ונכון\"",

    // כותרות לנגישות (iframe title)
    book1Aria: "תצוגה מקוונת של הספר 1+1",
    book2Aria: "תצוגה מקוונת של הספר מדברים יפה ונכון",
  },
  ru: {
    headerTitle: "Книги Беллы",
    bioText:
      "Родилась в 1950 году. В 1967 году закончила школу. Выпускница Ленинградского института культуры (отделение технической информации). В 1990 году переехала в Израиль вместе со всей семьёй. Её особенно заинтересовали особенности грамматики иврита. Это увлечение привело к изданию двух книг: «Говорим красиво и правильно» и «1 + 1», которые помогают русскоязычным жителям Израиля легче адаптироваться в израильском обществе.",
    backLink: "Назад",

    contactText: "Для покупки книг: 054-477-9492\nstrasner.el@gmail.com",

    book1Title: "Книга «1+1»",
    book2Title: "Книга «Говорим красиво и правильно»",
    book1Aria: "Онлайн-просмотр книги «1+1»",
    book2Aria: "Онлайн-просмотр книги «Говорим красиво и правильно»",
  },
  en: {
    headerTitle: "Bella’s Books",
    bioText:
      "Born in 1950. She graduated high school in 1967. She is an alumna of the Leningrad Institute of Culture (Technical Information Department). In 1990 she immigrated to Israel with her entire family. She became particularly interested in the unique aspects of Hebrew grammar. This passion led her to publish two books: “Speaking Beautifully and Correctly” and “1 + 1,” which help Russian-speaking Israelis adapt more easily to Israeli society.",
    backLink: "Back",

    contactText: "To purchase the books: 054-477-9492\nstrasner.el@gmail.com",

    book1Title: "Book “1+1”",
    book2Title: "Book “Speaking Beautifully and Correctly”",
    book1Aria: "Online view of the book “1+1”",
    book2Aria: "Online view of the book “Speaking Beautifully and Correctly”",
  },
};

// שפה התחלתית: localStorage -> דפדפן -> he
function getInitialLang() {
  const saved = localStorage.getItem("lang");
  if (saved) return saved;
  const nav = (navigator.language || "he").toLowerCase();
  if (nav.startsWith("he")) return "he";
  if (nav.startsWith("ru")) return "ru";
  return "en";
}

function applyBellaLang(lang) {
  const dict = bellaDict[lang] || bellaDict.he;

  // עדכון כיוון ושפה למסמך (RTL בעברית)
  const isRTL = lang === "he" || lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? "rtl" : "ltr";
  document.body.classList.toggle("ltr", !isRTL);
  document.body.classList.toggle("rtl", isRTL);

  // החלפת טקסטים לפי הסלקטורים הקיימים
  Object.entries(bellaBindings).forEach(([key, sel]) => {
    const el = document.querySelector(sel);
    if (!el) return;

    // אם זה אחד מהשדות הטקסטואליים – תחליף טקסט
    if (
      [
        "headerTitle",
        "bioText",
        "backLink",
        "contactText",
        "book1Title",
        "book2Title",
      ].includes(key)
    ) {
      if (typeof dict[key] === "string") el.textContent = dict[key];
    }

    // אם זה iframe – עדכן title לנגישות
    if (key === "book1Frame" && typeof dict.book1Aria === "string") {
      el.setAttribute("title", dict.book1Aria);
    }
    if (key === "book2Frame" && typeof dict.book2Aria === "string") {
      el.setAttribute("title", dict.book2Aria);
    }
  });

  // עדכון עיצוב לפי שפה
  if (isRTL) {
    document.body.style.textAlign = "right";
  } else {
    document.body.style.textAlign = "left";
  }
}

// הכפתורים בדף כבר קוראים setLang(...)
function setLang(lang) {
  localStorage.setItem("lang", lang);
  applyBellaLang(lang);
}
window.setLang = setLang;

// אתחול כשנטען
document.addEventListener("DOMContentLoaded", () => {
  applyBellaLang(getInitialLang());
});
