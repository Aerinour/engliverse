// ============================================================
//  PWA.JS — установка как приложение и работа офлайн.
//  Подключается на всех 4 страницах (index, path, print-test,
//  question-editor). Сам кэш описан в sw.js.
// ------------------------------------------------------------
//  ВАЖНО: сервис-воркеры работают только по https:// или на
//  http://localhost. Если открывать index.html двойным кликом
//  (адрес file:///...), установка и офлайн-кэш недоступны —
//  при этом приложение и так работает без интернета, просто
//  как обычная папка с файлами.
// ============================================================
(function () {
  "use strict";

  // ---------- Регистрация сервис-воркера ----------
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(function () {});
    });
  }

  // ---------- Кнопка «Установить приложение» (есть на index.html) ----------
  var deferredPrompt = null;

  function btn() { return document.getElementById("installBtn"); }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();          // не показываем мини-баннер браузера — у нас своя кнопка
    deferredPrompt = e;
    var b = btn();
    if (b) b.style.display = "flex";
  });

  document.addEventListener("click", function (e) {
    var b = btn();
    if (!b || !deferredPrompt || !b.contains(e.target)) return;
    var p = deferredPrompt;
    deferredPrompt = null;
    b.style.display = "none";
    p.prompt();
    if (p.userChoice) p.userChoice.catch(function () {});
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    var b = btn();
    if (b) b.style.display = "none";
  });
})();
