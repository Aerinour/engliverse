// ============================================================
//  SW.JS — сервис-воркер: хранит копию приложения для работы
//  офлайн. Лежит РЯДОМ с index.html.
// ------------------------------------------------------------
//  КАК ОБНОВЛЯТЬ: после изменения любых файлов приложения
//  поменяйте номер в CACHE_VERSION ниже — старый кэш удалится.
//  (Обычные вопросы и страницы и так берутся из сети, когда она
//  есть, так что без смены номера обновления тоже подтянутся —
//  но со сменой надёжнее.)
//  Новая тема: добавьте её файл questions_*.js в список ниже
//  (необязательно — файл всё равно закэшируется при первом
//  открытии темы онлайн).
// ============================================================
const CACHE_VERSION = "engliverse-v7";

const PRECACHE = [
  "./",
  "index.html",
  "path.html",
  "print-test.html",
  "question-editor.html",
  "fonts.css",
  "mascot.css",
  "mascot.js",
  "icons.js",
  "scroll-top.js",
  "topics-config.js",
  "pwa.js",
  "manifest.webmanifest",
  "logo.png",
  "cat-mascot.png",
  "cat-happy.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "Nunito-VariableFont_wght.ttf",
  "Fredoka-VariableFont_wdth,wght.ttf",
  "fonts/Nunito-VariableFont_wght.ttf",
  "fonts/Fredoka-VariableFont_wdth,wght.ttf",
  "questions_animals.js",
  "questions_articles.js",
  "questions_body-parts.js",
  "questions_calendar.js",
  "questions_can-could.js",
  "questions_clothes.js",
  "questions_colours.js",
  "questions_comparative-adjectives.js",
  "questions_countable-uncountable.js",
  "questions_demonstratives.js",
  "questions_family.js",
  "questions_first-conditional.js",
  "questions_food-drinks.js",
  "questions_future-continuous.js",
  "questions_future-perfect-continuous.js",
  "questions_future-perfect.js",
  "questions_future-simple.js",
  "questions_must-have-to.js",
  "questions_numbers.js",
  "questions_past-continuous.js",
  "questions_past-perfect-continuous.js",
  "questions_past-perfect.js",
  "questions_past-simple.js",
  "questions_possessive-adjectives.js",
  "questions_prepositions-place.js",
  "questions_present_continuous.js",
  "questions_present_perfect.js",
  "questions_present_perfect_continuous.js",
  "questions_present_simple.js",
  "questions_school.js",
  "questions_should-ought-to.js",
  "questions_superlative-adjectives.js",
  "questions_there-is-are.js",
  "questions_weather.js",
  "questions_zero-conditional.js",
  "questions_body-health.js"
];

// Каждый файл кладём отдельно: если какого-то нет (например, шрифт
// лежит в другой папке), остальные всё равно сохранятся.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) =>
      Promise.allSettled(PRECACHE.map((url) => cache.add(new Request(url, { cache: "reload" }))))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Ключ кэша — адрес без ?параметров: path.html?topic=... это одна и та же страница.
function keyFor(url) {
  return new Request(url.origin + url.pathname);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isStatic = /\.(ttf|woff2?|png|ico|jpg|jpeg|svg|webp)$/i.test(url.pathname);
  const key = keyFor(url);

  if (isStatic) {
    // Шрифты и картинки: сначала кэш (они почти не меняются).
    event.respondWith(
      caches.match(key).then((hit) => hit || fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(key, copy)); }
        return res;
      }))
    );
    return;
  }

  // Страницы, скрипты, стили, вопросы: сначала сеть (всегда свежее),
  // а без интернета — копия из кэша.
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(key, copy)); }
      return res;
    }).catch(() =>
      caches.match(key).then((hit) => hit || (req.mode === "navigate" ? caches.match(new Request(url.origin + url.pathname.replace(/[^/]*$/, "index.html"))) : undefined))
    )
  );
});
