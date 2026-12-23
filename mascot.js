// ============================================================
//  MASCOT.JS — талисман приложения (кот) и праздничные эффекты.
//  Подключается и в index.html, и в path.html.
// ------------------------------------------------------------
//  ЧТО МОЖНО ПОПРАВИТЬ:
//   - MASCOT_IMAGE   — путь к картинке персонажа.
//   - MASCOT_PHRASES — какие фразы он говорит и когда.
//   - CONFETTI_COLORS — цвета конфетти.
//  Логику "когда именно вызывать" смотрите в path.html / index.html
//  (поиск по словам showMascot / maybeShowMascot / spawnConfetti /
//  shakeElement).
// ============================================================

const MASCOT_IMAGE = "cat-mascot.png";
const MASCOT_IMAGE_HAPPY = "cat-happy.png";

const MASCOT_PHRASES = {
  // Показывается иногда при правильном ответе
  correct: ["Молодец!", "Отлично!", "Так держать!", "Красавчик!", "Вот это да!", "Мяу-олодец!"],
  // Показывается при завершении урока/контрольной
  complete: ["Ты прошёл урок! Горжусь тобой!", "Ещё один урок позади!", "Ты растёшь на глазах!", "Контрольная сдана, ура!"],
  // Показывается иногда просто на главном экране
  greeting: ["Привет! Готов учиться?", "Я тут, если что понадобится!", "Давай позанимаемся английским?", "Мяу! Не забывай про уроки!"]
};

const CONFETTI_COLORS = ["#58cc02", "#1cb0f6", "#ffc800", "#ff4b4b", "#ce82ff"];

// ------------------------------------------------------------
//  ПЕРЕКЛЮЧАТЕЛЬ ЗВУКА (общий для index.html и path.html)
// ------------------------------------------------------------
//  Настройка хранится в localStorage под одним ключом, поэтому
//  выключенный звук остаётся выключенным на обеих страницах.
//  Сами звуки (playCorrectSound/playIncorrectSound) живут в
//  path.html — тут только чтение/запись настройки и кнопка.
const SOUND_KEY = "eq_soundEnabled";

function isSoundEnabled() {
  return localStorage.getItem(SOUND_KEY) !== "false";
}

function setSoundEnabled(enabled) {
  localStorage.setItem(SOUND_KEY, enabled ? "true" : "false");
}

// Настраивает вид кнопки-переключателя звука (иконка/подсказка/
// класс active) под текущее состояние. btn — сам элемент кнопки.
// Используется и в index.html, и в path.html — разметка кнопки
// в обоих местах одинаковая (просто иконка + aria-label).
function applySoundToggleUI(btn) {
  if (!btn) return;
  const enabled = isSoundEnabled();
  btn.innerHTML = icon(enabled ? "volume" : "volume-off"); // см. icons.js
  const label = enabled ? "Выключить звук" : "Включить звук";
  btn.title = label;
  btn.setAttribute("aria-label", label);
  btn.classList.toggle("active", !enabled);
}

// ------------------------------------------------------------
//  ТЁМНАЯ ТЕМА (общая для всех 4 страниц)
// ------------------------------------------------------------
//  Настройка хранится в localStorage под одним ключом — переключил
//  тему на любой странице, и она останется тёмной на всех остальных.
//  Сам эффект — просто атрибут data-theme на <html>, дальше всё
//  делает CSS (переопределение переменных цвета в каждом файле).
//  Страницы дополнительно ставят этот атрибут СРАЗУ в <head>, ещё до
//  подключения mascot.js — чтобы страница не "мигала" светлой темой
//  на долю секунды при загрузке (см. маленький инлайн-скрипт в head).
const THEME_KEY = "eq_theme";

function isDarkEnabled() {
  return localStorage.getItem(THEME_KEY) === "dark";
}

function setDarkEnabled(enabled) {
  localStorage.setItem(THEME_KEY, enabled ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", enabled ? "dark" : "light");
}

// Настраивает вид кнопки-переключателя темы (иконка/подсказка) под
// текущее состояние. Разметка та же идея, что и у кнопки звука.
function applyThemeToggleUI(btn) {
  if (!btn) return;
  const enabled = isDarkEnabled();
  btn.innerHTML = icon(enabled ? "sun" : "moon"); // см. icons.js
  const label = enabled ? "Включить светлую тему" : "Включить тёмную тему";
  btn.title = label;
  btn.setAttribute("aria-label", label);
}

let mascotEl = null;
let mascotHideTimer = null;
let mascotRemoveTimer = null;

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Показать талисмана с текстом на несколько секунд.
// image (необязательно) — какую картинку кота показать; по умолчанию
// обычный MASCOT_IMAGE, но для радостных моментов удобно передать
// MASCOT_IMAGE_HAPPY (кот с поднятыми лапами).
function showMascot(text, durationMs, image) {
  durationMs = durationMs || 2800;
  image = image || MASCOT_IMAGE;

  if (mascotEl) {
    clearTimeout(mascotHideTimer);
    clearTimeout(mascotRemoveTimer);
    mascotEl.remove();
    mascotEl = null;
  }

  // Появляется то слева, то справа от контента — не мешает читать
  // задание и не закрывает нижнюю кнопку "Проверить".
  const side = Math.random() < 0.5 ? "mascot-left" : "mascot-right";

  mascotEl = document.createElement("div");
  mascotEl.className = "mascot-popup " + side;
  // Кот в обёртке .mascot-cat: на ней — прыжок при появлении, под ним —
  // тень. Радостная картинка (поднятые лапы) дополнительно подпрыгивает
  // и осыпает всё вокруг блёстками.
  const happy = image === MASCOT_IMAGE_HAPPY;
  mascotEl.innerHTML =
    '<div class="mascot-bubble">' + text + "</div>" +
    '<div class="mascot-cat' + (happy ? " happy" : "") + '">' +
      '<img class="mascot-img" src="' + image + '" alt="Персонаж приложения — кот">' +
      '<span class="mascot-shadow"></span>' +
    "</div>";
  document.body.appendChild(mascotEl);
  if (happy) addMascotSparkles(mascotEl.querySelector(".mascot-cat"));

  requestAnimationFrame(function () {
    mascotEl.classList.add("show");
  });

  mascotHideTimer = setTimeout(function () {
    if (!mascotEl) return;
    mascotEl.classList.remove("show");
    mascotEl.classList.add("hide");
    mascotRemoveTimer = setTimeout(function () {
      if (mascotEl) { mascotEl.remove(); mascotEl = null; }
    }, 350);
  }, durationMs);
}

// Блёстки вокруг радостного кота: звёздочки и сердечки (иконки из
// icons.js) взлетают вверх и растворяются. Количество — второй аргумент.
function addMascotSparkles(catEl, count) {
  if (!catEl || typeof icon !== "function") return;
  count = count || 7;
  for (let i = 0; i < count; i++) {
    const sp = document.createElement("span");
    sp.className = "mascot-spark";
    sp.innerHTML = icon(randomFrom(["star", "star", "sparkles", "heart"]), "ico-fill");
    sp.style.color = randomFrom(CONFETTI_COLORS);
    sp.style.fontSize = (12 + Math.random() * 10) + "px";
    sp.style.marginLeft = (Math.random() * 90 - 45) + "px";
    sp.style.setProperty("--sx", (Math.random() * 100 - 50) + "px");
    sp.style.setProperty("--sy", (-50 - Math.random() * 60) + "px");
    sp.style.setProperty("--sr", (Math.random() * 120 - 60) + "deg");
    sp.style.animationDelay = (0.55 + Math.random() * 0.9) + "s";
    catEl.appendChild(sp);
  }
}

// Показать талисмана СЛУЧАЙНО, с вероятностью chance (0..1).
// Возвращает true, если талисман показался.
function maybeShowMascot(category, chance, durationMs, image) {
  if (Math.random() > chance) return false;
  const list = MASCOT_PHRASES[category] || MASCOT_PHRASES.greeting;
  showMascot(randomFrom(list), durationMs, image);
  return true;
}

// Конфетти на весь экран (для правильного ответа / завершения урока).
function spawnConfetti(count) {
  count = count || 24;
  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  document.body.appendChild(layer);

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    piece.style.animationDelay = (Math.random() * 0.3) + "s";
    piece.style.animationDuration = (1.4 + Math.random() * 0.9) + "s";
    piece.style.transform = "rotate(" + Math.floor(Math.random() * 360) + "deg)";
    layer.appendChild(piece);
  }

  setTimeout(function () { layer.remove(); }, 2600);
}

// Две обёртки над одной и той же "прыгающей" анимацией:
//   spawnStarBurst(el, n)   — звёздочки, искры и сердечки (иконки из
//                             icons.js) — вылетают из кнопки "Проверить"
//                             при правильном ответе;
//   spawnCatConfetti(el, n) — котики-конфетти — окно "Урок пройден".
// Чтобы поменять, что вылетает, достаточно заменить вызов в path.html
// (поиск по "spawnStarBurst" / "spawnCatConfetti").
// Какие именно фигурки вылетают в spawnStarBurst — список ниже.
const BURST_SHAPES = ["star", "star", "sparkles", "heart"];

function spawnStarBurst(originEl, count) { spawnJumpers(originEl, count, "star"); }
function spawnCatConfetti(originEl, count) { spawnJumpers(originEl, count, "cat"); }

// Фигурки "выпрыгивают" из четырёх углов самой кнопки (например,
// кнопки "Проверить" или иконки в модалке) и разлетаются от неё
// дугой, как будто подпрыгивают — используются для правильного
// ответа вместо обычных цветных квадратиков.
// kind: "cat" — картинка кота, "star" — случайная иконка из BURST_SHAPES.
function spawnJumpers(originEl, count, kind) {
  count = count || 10;
  if (!originEl) return;

  const rect = originEl.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  // Отступ от края экрана, за который котики не должны улетать —
  // на телефоне кнопка "Проверить" растянута почти на всю ширину и
  // стоит у самого низа экрана, поэтому без этой защиты котики
  // из нижних/боковых углов улетали прямо за пределы видимой области
  // и просто исчезали, толком не показавшись.
  const pad = 26;
  const viewW = window.innerWidth;
  const viewH = window.innerHeight;

  // Четыре угла кнопки — именно отсюда "выпрыгивают" котики.
  const corners = [
    { x: rect.left,  y: rect.top },
    { x: rect.right, y: rect.top },
    { x: rect.left,  y: rect.bottom },
    { x: rect.right, y: rect.bottom }
  ];

  for (let i = 0; i < count; i++) {
    const corner = corners[i % corners.length];

    let piece;
    if (kind === "cat") {
      piece = document.createElement("img");
      piece.src = MASCOT_IMAGE_HAPPY;
      piece.alt = "";
      piece.className = "cat-confetti-piece";
    } else {
      piece = document.createElement("span");
      piece.className = "cat-confetti-piece burst-piece";
      piece.innerHTML = icon(randomFrom(BURST_SHAPES), "ico-fill");
      piece.style.color = randomFrom(CONFETTI_COLORS);
      piece.style.fontSize = (20 + Math.random() * 14) + "px";
    }

    // Направление разлёта — наружу от центра кнопки через этот угол,
    // с небольшим случайным отклонением, чтобы котики веером
    // разбегались из каждого угла, а не летели все по одной линии.
    const dirX = corner.x - centerX;
    const dirY = corner.y - centerY;
    const baseAngle = Math.atan2(dirY, dirX) + (Math.random() - 0.5) * 0.9;

    const distance = 60 + Math.random() * 130;
    let dx = Math.cos(baseAngle) * distance;
    let dy = Math.sin(baseAngle) * distance;

    // Точка приземления зажимаем в границы экрана — если наружу
    // некуда лететь (угол кнопки уже у самого края), направление
    // само "развернётся" внутрь видимой области вместо пустоты за
    // экраном.
    const rawEndX = corner.x + dx;
    const rawEndY = corner.y + dy;
    const endX = Math.max(pad, Math.min(viewW - pad, rawEndX));
    const endY = Math.max(pad, Math.min(viewH - pad, rawEndY));
    dx = endX - corner.x;
    dy = endY - corner.y;

    // Высота прыжковой дуги — на середине пути котик подлетает вверх
    // на это значение, а не летит по прямой линии. Тоже ограничиваем,
    // чтобы пик прыжка не оказался выше верхнего края экрана.
    let jump = 40 + Math.random() * 60;
    const midY = corner.y + dy * 0.5 - jump;
    if (midY < pad) jump = Math.max(0, corner.y + dy * 0.5 - pad);

    piece.style.left = corner.x + "px";
    piece.style.top = corner.y + "px";
    if (kind === "cat") piece.style.width = (22 + Math.random() * 16) + "px";
    piece.style.setProperty("--dx", dx + "px");
    piece.style.setProperty("--dy", dy + "px");
    piece.style.setProperty("--jump", (-jump) + "px");
    // звёздочки крутятся сильнее, котики только слегка покачиваются
    piece.style.setProperty("--rot", (kind === "cat" ? Math.random() * 70 - 35 : Math.random() * 300 - 150) + "deg");
    piece.style.animationDelay = (Math.random() * 0.15) + "s";
    piece.style.animationDuration = (0.8 + Math.random() * 0.3) + "s";

    document.body.appendChild(piece);
    setTimeout(function () { piece.remove(); }, 1400);
  }
}

// Встряхнуть элемент (для неправильного ответа).
function shakeElement(el) {
  if (!el) return;
  el.classList.remove("shake-anim");
  void el.offsetWidth; // форсируем перерасчёт стилей, чтобы анимацию можно было включить повторно
  el.classList.add("shake-anim");
}

// "Пружинка" на элементе (для правильного ответа).
function bounceElement(el) {
  if (!el) return;
  el.classList.remove("correct-bounce");
  void el.offsetWidth;
  el.classList.add("correct-bounce");
}
