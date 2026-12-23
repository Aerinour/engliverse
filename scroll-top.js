// ============================================================
//  SCROLL-TOP.JS — круглая кнопка-стрелка «Наверх» в правом
//  нижнем углу. Появляется, когда страницу прокрутили вниз, и по
//  нажатию плавно возвращает в начало.
//  Подключается на index.html, print-test.html и
//  question-editor.html (в path.html не нужна — там урок на
//  один экран).
// ------------------------------------------------------------
//  ЧТО МОЖНО ПОПРАВИТЬ:
//   - SHOW_AFTER_PX — на сколько пикселей нужно прокрутить
//     страницу, чтобы кнопка появилась.
//   - цвета и размер — в блоке CSS ниже (.scroll-top-btn).
//  Иконка берётся из icons.js (имя "arrow-up").
// ============================================================
(function () {
  "use strict";

  var SHOW_AFTER_PX = 150;

  var css = document.createElement("style");
  css.textContent =
    ".scroll-top-btn{position:fixed;right:16px;" +
    "bottom:calc(16px + env(safe-area-inset-bottom,0px));" +
    "width:48px;height:48px;border-radius:50%;border:none;cursor:pointer;" +
    "display:flex;align-items:center;justify-content:center;font-size:24px;" +
    "background:var(--blue,#1cb0f6);color:#fff;" +
    "box-shadow:0 4px 0 var(--blue-dark,#1899d6);" +
    "z-index:900;padding:0;" +
    "opacity:0;transform:translateY(16px) scale(.9);pointer-events:none;" +
    "transition:opacity .25s ease,transform .25s ease;}" +
    ".scroll-top-btn.show{opacity:1;transform:none;pointer-events:auto;}" +
    ".scroll-top-btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--blue-dark,#1899d6);}" +
    ".scroll-top-btn .ico{stroke-width:3;}" +
    "body.projector-mode .scroll-top-btn{width:64px;height:64px;font-size:32px;}" +
    "@media print{.scroll-top-btn{display:none !important;}}";
  document.head.appendChild(css);

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "scroll-top-btn no-print";
  btn.title = "Наверх";
  btn.setAttribute("aria-label", "Наверх");
  btn.innerHTML = typeof icon === "function" ? icon("arrow-up") : "↑";

  // На разных страницах прокручивается разный элемент: где-то окно
  // целиком (documentElement), где-то <body> (index.html). Поэтому
  // смотрим на оба и берём тот, что сдвинут сильнее.
  function scrollPos() {
    var se = document.scrollingElement || document.documentElement;
    return Math.max(window.pageYOffset || 0, se.scrollTop || 0, document.body.scrollTop || 0);
  }

  // Если внизу страницы есть фиксированная панель (.sticky-footer в
  // print-test.html и question-editor.html), поднимаем кнопку над ней,
  // чтобы они не перекрывали друг друга.
  function place() {
    var footer = document.querySelector(".sticky-footer");
    btn.style.bottom = footer && footer.offsetHeight
      ? footer.offsetHeight + 16 + "px"
      : "";
  }

  function update() {
    place();
    btn.classList.toggle("show", scrollPos() > SHOW_AFTER_PX);
  }

  btn.addEventListener("click", function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var opts = { top: 0, behavior: reduce ? "auto" : "smooth" };
    window.scrollTo(opts);
    if (document.documentElement.scrollTop > 0) document.documentElement.scrollTo(opts);
    if (document.body.scrollTop > 0) document.body.scrollTo(opts);
  });

  // capture=true — чтобы поймать прокрутку <body>, которая не
  // всплывает до window. Прокрутку внутренних списков (например,
  // списка тем в print-test) игнорируем.
  document.addEventListener("scroll", function (e) {
    var t = e.target;
    if (t === document || t === document.body || t === document.documentElement) update();
  }, true);
  window.addEventListener("resize", update);

  function init() {
    document.body.appendChild(btn);
    update();
  }
  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init);
})();
