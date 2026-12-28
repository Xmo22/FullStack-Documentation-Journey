// A local snapshot of the Qatar landing page. Image numbers follow the rank.
const titles = [
  {
    id: 81920975, title: "Chasing Shadows", ar: "النصّاب", year: 2026, rating: "13+",
    description: "Two investigators close in on Habib, a con artist who has spent years staying one move ahead.",
    descriptionAr: "يقترب محققان من كشف حبيب، المحتال الذي اعتاد أن يسبق الجميع بخطوة."
  },
  {
    id: 81037371, title: "Emily in Paris", ar: "إميلي في باريس", year: 2026, rating: "18+",
    description: "An American marketer finds new friendships, romance and a very different office culture in Paris.",
    descriptionAr: "تستكشف خبيرة تسويق أمريكية عالم العمل والصداقة والحب في باريس."
  },
  {
    id: 82061938, title: "Proxies", ar: "بالوكالة", year: 2026, rating: "18+",
    description: "A confession at a police station raises more questions than it answers about an extraordinary murder.",
    descriptionAr: "يثير اعتراف في مركز الشرطة أسئلة جديدة حول جريمة قتل غامضة."
  },
  {
    id: 80994082, title: "Lupin", ar: "لوبين", year: 2026, rating: "16+",
    description: "Assane Diop puts a modern spin on the exploits of a legendary French thief.",
    descriptionAr: "يستلهم أسان ديوب حيله الذكية من مغامرات لص فرنسي أسطوري."
  },
  {
    id: 82087625, title: "Give Me Some Sugah", ar: "رشّة سكر", year: 2026, rating: "13+",
    description: "A baker in Chicago bets on her own business and finds an unexpected opportunity.",
    descriptionAr: "تغامر خبازة في شيكاغو ببدء مشروعها الخاص وتجد فرصة غير متوقعة."
  },
  {
    id: 80991848, title: "Sex/Life", ar: "Sex/Life", year: 2023, rating: "18+",
    description: "The return of an old flame makes a mother reconsider her life and relationships.",
    descriptionAr: "تدفع عودة حب قديم أمًا إلى إعادة التفكير في حياتها وعلاقاتها."
  },
  {
    id: 81481306, title: "Bad Day", ar: "يوم سيئ", year: 2026, rating: "13+",
    description: "Joy is determined to keep a promise to her daughter, even as everything goes wrong.",
    descriptionAr: "تصر جوي على الوفاء بوعدها لابنتها في يوم مليء بالمفاجآت."
  },
  {
    id: 81245964, title: "365 Days", ar: "365 يومًا", year: 2020, rating: "18+",
    description: "A trip to Sicily takes a dark turn when a crime boss abducts a young woman.",
    descriptionAr: "تأخذ رحلة إلى صقلية منعطفًا مظلمًا عندما يختطف زعيم عصابة امرأة شابة."
  },
  {
    id: 82054606, title: "The Further Mis-Adventures of Cliff Booth", ar: "مآزق كليف بوث الجديدة", year: 2026, rating: "18+",
    description: "In late 1970s Los Angeles, stuntman Cliff Booth takes on risky assignments around Hollywood.",
    descriptionAr: "يتولى كليف بوث مهام خطيرة في هوليوود في أواخر السبعينيات."
  },
  {
    id: 81983578, title: "The Body", ar: "الجسد", year: 2026, rating: "18+",
    description: "A Halloween initiation leaves a dance team facing strange visions.",
    descriptionAr: "تلاحق رؤى غريبة أعضاء فريق رقص بعد طقوس انضمام في ليلة الهالوين."
  }
];

const list = document.querySelector("#titles");
const previous = document.querySelector(".prev");
const next = document.querySelector(".next");
const preview = document.querySelector("#preview");
const notice = document.querySelector("#notice");
let isArabic = false;

function showTitle(index) {
  const item = titles[index];
  const image = preview.querySelector(".still");
  image.src = "Img/trending/still-" + (index + 1) + ".jpg";
  preview.querySelector("h2").textContent = isArabic ? item.ar : item.title;
  preview.querySelector(".metadata").textContent = item.year + " · " + item.rating;
  preview.querySelector(".description").textContent = isArabic ? item.descriptionAr : item.description;
  preview.querySelector("a").href = "https://www.netflix.com/title/" + item.id;
  preview.showModal();
}

function renderTitles() {
  list.replaceChildren();
  titles.forEach((item, index) => {
    const rank = index + 1;
    const entry = document.createElement("li");
    const button = document.createElement("button");
    const image = document.createElement("img");
    const number = document.createElement("span");

    button.className = "poster";
    button.type = "button";
    button.setAttribute("aria-label", rank + ". " + (isArabic ? item.ar : item.title));
    button.setAttribute("aria-haspopup", "dialog");
    image.src = "Img/trending/poster-" + rank + ".jpg";
    image.alt = "";
    number.className = "rank";
    number.textContent = rank;
    button.append(image, number);
    button.addEventListener("click", () => showTitle(index));
    entry.append(button);
    list.append(entry);
  });
  list.scrollLeft = 0;
  updateArrows();
}

function updateArrows() {
  // Chrome and Safari report negative scrollLeft for right-to-left content.
  const offset = Math.abs(list.scrollLeft);
  previous.hidden = offset < 1;
  next.hidden = offset >= list.scrollWidth - list.clientWidth - 1;
}

function moveTitles(direction) {
  const step = list.firstElementChild.offsetWidth;
  const visible = Math.max(1, Math.floor((list.clientWidth - 32) / step));
  list.scrollBy({
    left: direction * (isArabic ? -1 : 1) * visible * step,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
}

previous.addEventListener("click", () => moveTitles(-1));
next.addEventListener("click", () => moveTitles(1));
list.addEventListener("scroll", updateArrows);
window.addEventListener("resize", updateArrows);

function showNotice(title, message) {
  notice.querySelector("h2").textContent = title;
  notice.querySelector("p").textContent = message;
  notice.showModal();
}

document.querySelector("#cookies").addEventListener("click", () => {
  showNotice(
    isArabic ? "ملفات تعريف الارتباط" : "Cookie preferences",
    isArabic
      ? "لا يستخدم هذا المشروع ملفات تعريف الارتباط. يمكنك إدارة تفضيلات Netflix على موقعها الرسمي."
      : "This demo uses no cookies. Manage your Netflix preferences on the official site."
  );
});

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

// The demo validates locally. No email is stored, logged or passed to Netflix.
document.querySelectorAll(".membership").forEach(form => {
  const input = form.querySelector("input");
  const note = form.querySelector("small");

  input.addEventListener("focus", () => {
    if (!input.hasAttribute("aria-invalid")) {
      note.textContent = isArabic ? "تجربة تعليمية. استخدم بريدًا تجريبيًا." : "Demo only. Use a sample email.";
    }
  });
  input.addEventListener("blur", () => {
    if (!input.hasAttribute("aria-invalid")) note.textContent = "";
  });
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    note.textContent = "";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!input.validity.valid || !input.value.split("@")[1]?.includes(".")) {
      input.setAttribute("aria-invalid", "true");
      note.textContent = isArabic ? "أدخل بريدًا إلكترونيًا صالحًا." : "Enter a valid email address.";
      input.focus();
      return;
    }
    form.reset();
    note.textContent = "";
    showNotice(
      isArabic ? "تم التحقق من الصيغة" : "Email format verified",
      isArabic
        ? "هذه تجربة تعليمية. لم نرسل بريدك أو ننشئ حسابًا. يمكنك إكمال التسجيل على موقع Netflix."
        : "This demo hasn't sent your email or created an account. Continue on the official Netflix site to sign up."
    );
  });
});

const languages = document.querySelectorAll(".language select");
const translatedText = document.querySelectorAll("[data-ar]");
translatedText.forEach(element => {
  element.dataset.en = element.textContent;
});

function setLanguage(language) {
  isArabic = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = isArabic ? "Netflix قطر | مشروع تعليمي" : "Netflix Qatar | Frontend Demo";
  languages.forEach(select => { select.value = language; });
  translatedText.forEach(element => { element.textContent = element.dataset[language]; });
  document.querySelectorAll(".field").forEach(field => {
    field.querySelector("small").textContent = "";
    field.querySelector("input").removeAttribute("aria-invalid");
  });
  const home = isArabic ? "https://www.netflix.com/qa/" : "https://www.netflix.com/qa-en/";
  document.querySelector(".sign-in").href = home + "login";
  notice.querySelector("a").href = home;
  renderTitles();
}

languages.forEach(select => {
  select.addEventListener("change", () => setLanguage(select.value));
});
setLanguage(languages[0].value);
