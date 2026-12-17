/* ============================================================
   حروف، لعبة الحروف
   الطفل بيشوف الكلمة ويختار الحرف الأول
   ============================================================ */
(function () {
  "use strict";

  var wordEl = document.getElementById("gameWord");
  var q = document.getElementById("gameQ");
  var opts = document.getElementById("gameOptions");
  var msg = document.getElementById("gameMsg");
  var scoreEl = document.getElementById("gameScore");
  var roundEl = document.getElementById("gameRound");
  var restart = document.getElementById("gameRestart");

  if (!opts) return;

  var all = [
    { w: "أسد", a: "أ" },
    { w: "موز", a: "م" },
    { w: "عربية", a: "ع" },
    { w: "سمكة", a: "س" },
    { w: "قمر", a: "ق" },
    { w: "فيل", a: "ف" },
    { w: "تفاحة", a: "ت" },
    { w: "بيت", a: "ب" },
    { w: "شمس", a: "ش" },
    { w: "كتاب", a: "ك" },
  ];

  var pool = ["أ", "ب", "ت", "س", "ش", "ص", "ع", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];
  var TOTAL = 6;
  var deck = [];
  var index = 0;
  var score = 0;
  var locked = false;

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function buildDeck() {
    deck = shuffle(all.slice()).slice(0, TOTAL);
    index = 0;
    score = 0;
    scoreEl.textContent = "0";
  }

  function renderRound() {
    locked = false;
    msg.textContent = "";
    var r = deck[index];
    roundEl.textContent = "سؤال " + (index + 1) + " من " + TOTAL;
    wordEl.textContent = r.w;
    q.textContent = "الحرف الأول في الكلمة إيه؟";

    var wrong = shuffle(pool.filter(function (c) { return c !== r.a; })).slice(0, 3);
    var choices = shuffle(wrong.concat([r.a]));

    opts.innerHTML = "";
    choices.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = c;
      b.addEventListener("click", function () { answer(b, c, r); });
      opts.appendChild(b);
    });
  }

  function answer(btn, choice, round) {
    if (locked) return;
    locked = true;
    if (choice === round.a) {
      btn.classList.add("is-right");
      score++;
      scoreEl.textContent = String(score);
      msg.textContent = "صح، " + round.w + " بتبدأ بـ " + round.a;
    } else {
      btn.classList.add("is-wrong");
      Array.prototype.forEach.call(opts.children, function (b) {
        if (b.textContent === round.a) b.classList.add("is-right");
      });
      msg.textContent = "قربت، " + round.w + " بتبدأ بـ " + round.a;
    }
    setTimeout(function () {
      index++;
      if (index < deck.length) renderRound();
      else finish();
    }, 1500);
  }

  function finish() {
    wordEl.textContent = "خلصت";
    q.textContent = "جبت " + score + " من " + TOTAL;
    opts.innerHTML = "";
    msg.textContent =
      score >= 5 ? "شاطر جدًا، جرّب تاني وخليك أسرع." : "كويس، جرّب تاني وهتلاقي الحروف ثبتت أكتر.";
    roundEl.textContent = "النهاية";
    restart.style.display = "inline-flex";
  }

  function start() {
    restart.style.display = "none";
    buildDeck();
    renderRound();
  }

  restart.addEventListener("click", start);
  start();
})();
