/* ============================================================
   حروف، horoof.shop
   سكربت الموقع: بيبني لينكات واتساب من ملف config.js
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.HOROOF || {};
  var digits = String(cfg.whatsapp || "").replace(/\D/g, "");
  var waReady = digits.length >= 10;
  var cashDigits = String(cfg.vodafoneCash || "").replace(/\D/g, "");

  /* ---------- تنبيه الإعداد: بيظهر بس طول ما الرقم مش متسجل ---------- */
  if (!waReady) {
    var note = document.createElement("div");
    note.className = "setup-note";
    note.innerHTML =
      "الموقع لسه بيتظبط: رقم الواتساب مش متسجل. افتح ملف <code>config.js</code> وحط الرقم في <code>whatsapp</code>، وهنزيل التنبيه ده لوحده.";
    document.body.insertBefore(note, document.body.firstChild);
  }

  /* ---------- توست ---------- */
  var toastEl = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 3200);
  }

  /* ---------- لينكات واتساب ---------- */
  function waHref(product) {
    var msg = product
      ? "السلام عليكم\nعايز أطلب من حروف: " + product + ".\nممكن تفاصيل السعر والتوصيل؟"
      : "السلام عليكم\nعايز أعرف تفاصيل أكتر عن حروف.";
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(msg);
  }

  var orderLinks = document.querySelectorAll("[data-order]");
  Array.prototype.forEach.call(orderLinks, function (el) {
    var product = el.getAttribute("data-order");
    if (waReady) {
      el.setAttribute("href", waHref(product));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.setAttribute("href", "#");
      el.addEventListener("click", function (e) {
        e.preventDefault();
        toast("رقم الواتساب لسه بيتظبط. جرّب تاني بعد شوية.");
      });
    }
  });

  /* ---------- الأسعار ---------- */
  var prices = cfg.prices || {};
  Array.prototype.forEach.call(document.querySelectorAll("[data-price]"), function (el) {
    var key = el.getAttribute("data-price");
    var val = prices[key];
    if (val && String(val).trim()) {
      el.textContent = val;
    }
  });

  /* ---------- فودافون كاش: نسخ الرقم ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-cash]"), function (el) {
    if (cashDigits) {
      el.textContent = cfg.vodafoneCash;
      el.setAttribute("data-copy", cfg.vodafoneCash);
    }
    el.addEventListener("click", function () {
      if (!cashDigits) {
        toast("رقم فودافون كاش لسه بيتظبط.");
        return;
      }
      var val = el.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(
          function () {
            toast("تم نسخ رقم فودافون كاش");
          },
          function () {
            toast(val);
          }
        );
      } else {
        toast(val);
      }
    });
  });

  /* ---------- الإيميل ---------- */
  if (cfg.email) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-email]"), function (el) {
      el.textContent = cfg.email;
      el.setAttribute("href", "mailto:" + cfg.email);
      el.style.display = "";
    });
  }

  /* ---------- قائمة الموبايل ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- السنة في الفوتر ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- شريط سعر الموبايل ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-bar-price]"), function (el) {
    var key = el.getAttribute("data-bar-price");
    var val = prices[key];
    el.textContent = val && String(val).trim() ? val : "السعر على واتساب";
  });
})();
