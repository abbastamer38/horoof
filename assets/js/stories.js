/* ============================================================
   حروف، قصص باسم طفلك
   معاينة القصة: الاسم بيتغير في كل مشهد
   ============================================================ */
(function () {
  "use strict";

  var form = document.getElementById("storyForm");
  var input = document.getElementById("kidName");
  var artEl = document.getElementById("sceneArt");
  var sceneText = document.getElementById("sceneText");
  var dotsWrap = document.getElementById("sceneDots");
  var prevBtn = document.getElementById("prevScene");
  var nextBtn = document.getElementById("nextScene");

  if (!form || !sceneText) return;

  var themes = {
    cats: { place: "وسط قطط صغيرة بتلعب وتنط", title: "القطط" },
    sea: { place: "تحت البحر بين السمك الملوّن", title: "البحر" },
    space: { place: "في السما بين النجوم", title: "الفضاء" },
    dino: { place: "في وادي الديناصورات", title: "الديناصورات" },
  };

  var state = { name: "", theme: "sea", index: 0 };

  /* أشكال صغيرة مرسومة، بدل الرموز، عشان تظهر على أي جهاز */
  var art = {
    room: '<svg viewBox="0 0 64 64" fill="none" stroke="#c2603f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="16" width="40" height="34" rx="4"/><path d="M22 16v34M42 16v34"/><path d="M12 38h40"/></svg>',
    door: '<svg viewBox="0 0 64 64" fill="none" stroke="#a44c2f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 52V14a2 2 0 0 1 2-2h24a2 2 0 0 1 2 2v38"/><path d="M12 52h40"/><circle cx="39" cy="33" r="2.5" fill="#d9a63f" stroke="none"/></svg>',
    wave: '<svg viewBox="0 0 64 64" fill="none" stroke="#c2603f" stroke-width="3" stroke-linecap="round"><path d="M8 26c6-6 12-6 18 0s12 6 18 0 10-4 12-1"/><path d="M8 38c6-6 12-6 18 0s12 6 18 0 10-4 12-1"/><path d="M8 50c6-6 12-6 18 0s12 6 18 0 10-4 12-1"/></svg>',
    star: '<svg viewBox="0 0 64 64" fill="#d9a63f"><path d="M32 8l7.2 15.4 16.8 2.2-12.3 11.6 3.1 16.6L32 45.9 17.2 53.8l3.1-16.6L8 25.6l16.8-2.2z"/></svg>',
    film: '<svg viewBox="0 0 64 64" fill="none" stroke="#c2603f" stroke-width="3" stroke-linejoin="round"><rect x="10" y="16" width="44" height="32" rx="5"/><path d="M10 26h44M10 38h44M22 16v32M42 16v32"/></svg>',
  };

  function scenes() {
    var n = state.name || "طفلك";
    var t = themes[state.theme];
    return [
      { art: art.room, html: "في يوم عادي، كان <span class='name'>" + n + "</span> قاعد في أوضته بيلعب." },
      { art: art.door, html: "فجأة، سمع <span class='name'>" + n + "</span> صوت غريب جاي من ورا الباب!" },
      { art: art.wave, html: "فتح الباب، ولقى نفسه <b>" + t.place + "</b>." },
      { art: art.star, html: "وهناك، عمل <span class='name'>" + n + "</span> حاجة شجاعة خلت كل اللي حواليه يفرحوا بيه." },
      { art: art.film, html: "<b>" + n + " وحكاية " + t.title + "</b><br><span style='font-size:15px;font-weight:600;color:#85705f'>قصة باسمك، من حروف</span>" },
    ];
  }

  function esc(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderDots() {
    var list = scenes();
    dotsWrap.innerHTML = "";
    list.forEach(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "صفحة " + (i + 1));
      if (i === state.index) b.setAttribute("aria-current", "true");
      b.addEventListener("click", function () {
        state.index = i;
        render();
      });
      dotsWrap.appendChild(b);
    });
  }

  function render() {
    var list = scenes();
    if (state.index >= list.length) state.index = 0;
    var s = list[state.index];
    artEl.innerHTML = s.art;
    sceneText.innerHTML = s.html;
    Array.prototype.forEach.call(dotsWrap.children, function (d, i) {
      if (i === state.index) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  }

  function setTheme(key) {
    state.theme = key;
    state.index = 0;
    Array.prototype.forEach.call(document.querySelectorAll(".theme-btn"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme") === key ? "true" : "false");
    });
    render();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = (input.value || "").trim().slice(0, 18);
    state.name = esc(v);
    state.index = 0;
    renderDots();
    render();
    if (!v) {
      sceneText.innerHTML = "اكتب اسم طفلك فوق، وهتلاقي القصة بتتغير باسمه.";
    }
  });

  Array.prototype.forEach.call(document.querySelectorAll(".theme-btn"), function (b) {
    b.addEventListener("click", function () {
      setTheme(b.getAttribute("data-theme"));
    });
  });

  if (prevBtn)
    prevBtn.addEventListener("click", function () {
      var list = scenes();
      state.index = (state.index - 1 + list.length) % list.length;
      render();
    });
  if (nextBtn)
    nextBtn.addEventListener("click", function () {
      var list = scenes();
      state.index = (state.index + 1) % list.length;
      render();
    });

  document.addEventListener("keydown", function (e) {
    if (document.activeElement === input) return;
    if (e.key === "ArrowLeft") nextBtn && nextBtn.click();
    if (e.key === "ArrowRight") prevBtn && prevBtn.click();
  });

  renderDots();
  render();
})();
