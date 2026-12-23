// ============================================================
//  РЕЕСТР ТЕМ (TOPICS)
// ------------------------------------------------------------
//  Этот файл подключается и в index.html, и в path.html.
//  Здесь, и только здесь, регистрируется тема: её название, файл
//  с вопросами И текст теории (объяснение грамматики), который
//  показывается на странице index.html.
//
//  index.html НЕ содержит текста объяснений внутри себя — он
//  только ищет на странице пустые блоки вида
//  <div class="explanation-box" data-theory-topic="present-simple"></div>
//  и подставляет туда HTML из поля theoryHtml нужной темы.
//  Значит, чтобы добавить/изменить объяснение темы, достаточно
//  отредактировать ТОЛЬКО этот файл.
// ============================================================
//
//  ИНСТРУКЦИЯ ДЛЯ ЛЮБОГО ИИ (или человека), который добавляет
//  новую тему в этот проект:
//
//  1) Придумайте короткий id темы латиницей через дефис,
//     например "past-simple" или "modal-verbs".
//
//  2) Добавьте новую запись в объект TOPICS ниже:
//
//       "past-simple": {
//         title: "Past Simple",
//         questionsFile: "questions_past-simple.js",
//         theoryHtml: `
//           ...HTML с объяснением грамматики, см. образец ниже...
//         `
//       },
//
//  3) Поле theoryHtml — это обычная HTML-строка (пишите её между
//     обратных кавычек `...`, можно на много строк). Она вставится
//     "как есть" внутрь блока <div class="explanation-box">, поэтому
//     разрешено и уже красиво стилизовано следующее:
//
//       <p>...</p>                       — обычный абзац
//       <strong>...</strong>             — жирный текст
//       <em>...</em>                     — курсив
//       <blockquote>...</blockquote>     — жёлтая рамка "главное правило"
//       <table class="grammar-table">    — таблица (+/−/? схема/пример)
//         <thead><tr><th>Тип</th><th>Схема</th><th>Пример</th></tr></thead>
//         <tbody><tr><td>...</td><td>...</td><td>...</td></tr></tbody>
//       </table>
//       <table class="grammar-table vocab-table">
//                                         — таблица слов лексики: колонки
//                                           «Слово / Перевод / Пример», каждая
//                                           строка станет красивой карточкой
//         <thead><tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr></thead>
//         <tbody><tr><td><strong>bread</strong></td><td>хлеб</td><td>I eat <strong>bread</strong>.</td></tr></tbody>
//       </table>
//       <h3>...</h3>                     — подзаголовок внутри теории
//       <ul><li>...</li></ul>            — список примеров
//       <hr style="border:none;border-top:1px solid var(--gray);margin:16px 0;">
//                                         — тонкая разделительная линия
//
//     Возьмите theoryHtml темы "present-simple" ниже за образец
//     структуры: короткое определение → рамка с правилом → таблица
//     +/−/? → пояснение → примеры → слова-маркеры. Не обязательно
//     использовать все элементы — можно короче.
//
//  4) Создайте файл questions_<id>.js по образцу
//     questions_present_simple.js (полный, 150 вопросов) или
//     questions_present_continuous.js (короткий стартовый набор) —
//     формат вопросов подробно описан в комментариях внутри них.
//
//  5) В index.html добавьте блок темы — это только "рамка" без
//     текста теории (текст возьмётся отсюда автоматически):
//
//       <details class="tense-details">
//         <summary>Название времени</summary>
//         <div class="topic-content">
//           <div class="explanation-box" data-theory-topic="past-simple"></div>
//           <button class="btn-3d btn-green goto-tasks-btn"
//                   data-topic="past-simple">Перейти к заданиям</button>
//         </div>
//       </details>
//
//  Больше НИЧЕГО в HTML/JS менять не нужно — дорожка уровней,
//  контрольные работы, звук, анимации и сохранение прогресса
//  подключатся автоматически.
// ============================================================
//
//  "СМЕШАННЫЕ" ТЕМЫ (задания сразу из нескольких тем группы)
//  ------------------------------------------------------------
//  Кроме обычных тем (с полем questionsFile), можно зарегистрировать
//  "смешанную" тему — она не грузит свой файл вопросов, а берёт
//  вопросы из НЕСКОЛЬКИХ уже существующих тем и подмешивает их
//  в один общий пул (так сделаны кнопки "Перейти к заданиям по
//  настоящим/прошедшим/будущим временам"). Вместо questionsFile
//  у неё поле topicIds — список id тем-источников:
//
//    "present-tenses": {
//      title: "Настоящие времена",
//      topicIds: ["present-simple", "present-continuous", "present-perfect", "present-perfect-continuous"]
//    }
//
//  path.html сам по очереди загрузит questionsFile каждой темы из
//  topicIds и объединит их mcData/buildData/inputData/controlData
//  в общий пул — отдельный файл вопросов для "смешанной" темы
//  создавать не нужно. Прогресс по ней хранится отдельно от
//  прогресса по каждой теме внутри группы.
//
//  Кнопка для такой темы в index.html — самая обычная:
//    <button class="btn-3d btn-blue goto-tasks-btn"
//            data-topic="present-tenses">Перейти к заданиям по настоящим временам</button>
// ============================================================

const TOPICS = {
  "present-simple": {
    title: "Present Simple",
    questionsFile: "questions_present_simple.js",
    theoryHtml: `
      <p><strong>Present Simple</strong> — Время, которое используют, когда говорят о регулярных действиях, привычках или общеизвестных фактах.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Используется исходная форма глагола.<br>
        Если автор действия — <strong>он, она, оно (he, she, it)</strong>, к глаголу добавляется <strong>-s</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + глагол <strong>(-s)</strong></td><td>I live here / She live<strong>s</strong> here</td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>don't / doesn't</strong> + глагол</td><td>I <strong>don't</strong> know / He <strong>doesn't</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Do / Does</strong> + подлежащее + глагол?</td><td><strong>Do</strong> you sleep? / <strong>Does</strong> he sleep?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> В отрицаниях и вопросах вспомогательный глагол <strong>does / doesn't</strong> забирает букву <strong>-s</strong> себе.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>works</strong> on Mondays.</li>
        <li><strong>−</strong> He <strong>doesn't work</strong> on Mondays.</li>
        <li><strong>?</strong> <strong>Does</strong> he <strong>work</strong> on Mondays?</li>
      </ul>
      <p>Слова-маркеры: <strong>always, usually, often, every day</strong>.</p>
    `
  },
  "present-continuous": {
    title: "Present Continuous",
    questionsFile: "questions_present_continuous.js",
    theoryHtml: `
      <p><strong>Present Continuous</strong> — время, которое используют, когда говорят о действии, происходящем прямо сейчас, в момент речи, или о временной ситуации.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        <strong>am / is / are</strong> + глагол с окончанием <strong>-ing</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + am/is/are + глагол<strong>-ing</strong></td><td>I <strong>am reading</strong> / She <strong>is reading</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + am/is/are + <strong>not</strong> + глагол<strong>-ing</strong></td><td>He <strong>isn't reading</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td>Am/Is/Are + подлежащее + глагол<strong>-ing</strong>?</td><td><strong>Is</strong> she <strong>reading</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> I → am, he/she/it → is, you/we/they → are.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Окончание -ing</h3>
      <ul>
        <li>play → play<strong>ing</strong>, read → read<strong>ing</strong></li>
        <li>write → writ<strong>ing</strong> (убираем немую -e)</li>
        <li>run → run<strong>n</strong>ing (удваиваем согласную)</li>
      </ul>

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> Look! It <strong>is raining</strong>.</li>
        <li><strong>−</strong> He <strong>isn't watching</strong> TV right now.</li>
        <li><strong>?</strong> <strong>Are</strong> you <strong>listening</strong> to me?</li>
      </ul>
      <p>Слова-маркеры: <strong>now, right now, at the moment, Look!, Listen!</strong></p>
    `
  },
  "present-perfect": {
    title: "Present Perfect",
    questionsFile: "questions_present_perfect.js",
    theoryHtml: `
      <p><strong>Present Perfect</strong> — время, которое связывает прошлое с настоящим. Его используют, когда важно само событие, результат или жизненный опыт к настоящему моменту, а точное время совершения действия не имеет значения.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из двух частей: вспомогательного глагола <strong>have / has</strong> + основного глагола в <strong>3-й форме</strong> (окончание <strong>-ed</strong> для правильных глаголов или <strong>V3</strong> из таблицы неправильных).
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>have / has</strong> + глагол в <strong>V3 / -ed</strong></td><td>I <strong>have finished</strong> / She <strong>has seen</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>haven't / hasn't</strong> + глагол в <strong>V3 / -ed</strong></td><td>I <strong>haven't finished</strong> / He <strong>hasn't called</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Have / Has</strong> + подлежащее + глагол в <strong>V3 / -ed</strong>?</td><td><strong>Have</strong> you <strong>seen</strong> this? / <strong>Has</strong> she <strong>arrived</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Форма <strong>has</strong> используется только с местоимениями <strong>he, she, it</strong> (или существительными в единственном числе), во всех остальных случаях — <strong>have</strong>. В вопросе <strong>have/has</strong> выносится в самое начало (перед подлежащим).</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>has written</strong> three letters. <em>(Он написал три письма — важен результат к этой минуте.)</em></li>
        <li><strong>−</strong> He <strong>hasn't written</strong> the report yet. <em>(Он ещё не написал отчёт.)</em></li>
        <li><strong>?</strong> <strong>Has</strong> he already <strong>written</strong> the test? <em>(Он уже написал тест?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>already</strong> (уже), <strong>yet</strong> (ещё не / уже — в вопросах и отрицаниях), <strong>just</strong> (только что), <strong>ever</strong> (когда-либо), <strong>never</strong> (никогда), <strong>recently / lately</strong> (недавно), <strong>so far</strong> (к данному моменту), <strong>before</strong> (раньше).</p>
    `
  },
  "present-perfect-continuous": {
    title: "Present Perfect Continuous",
    questionsFile: "questions_present_perfect_continuous.js",
    theoryHtml: `
      <p><strong>Present Perfect Continuous</strong> — время, которое подчёркивает процесс и его длительность: действие началось в прошлом и либо продолжается прямо сейчас, либо только что закончилось, но его результат ещё виден (например, человек запыхался или руки в краске).</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Подлежащее + <strong>have / has</strong> + <strong>been</strong> + глагол с окончанием <strong>-ing</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + have/has + <strong>been</strong> + глагол<strong>-ing</strong></td><td>I <strong>have been waiting</strong> / She <strong>has been working</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + haven't/hasn't + <strong>been</strong> + глагол<strong>-ing</strong></td><td>I <strong>haven't been sleeping</strong> well</td></tr>
          <tr><td><strong>(?)</strong></td><td>Have/Has + подлежащее + <strong>been</strong> + глагол<strong>-ing</strong>?</td><td><strong>Have</strong> you <strong>been waiting</strong> long?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Здесь важно именно то, <strong>сколько времени</strong> длилось действие, а не результат. Часто используется с <strong>for</strong> (в течение) и <strong>since</strong> (с какого момента).</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> They <strong>have been playing</strong> football for two hours.</li>
        <li><strong>−</strong> He <strong>hasn't been feeling</strong> well recently.</li>
        <li><strong>?</strong> <strong>How long have</strong> you <strong>been learning</strong> English?</li>
      </ul>
      <p>Слова-маркеры: <strong>for</strong> (в течение), <strong>since</strong> (с...), <strong>how long</strong> (как долго), <strong>lately / recently</strong> (в последнее время), <strong>all day / all week</strong> (весь день / всю неделю).</p>
    `
  },
  // "Смешанная" тема — задания сразу из НЕСКОЛЬКИХ тем группы.
  // Вместо questionsFile тут topicIds — список id тем, вопросы которых
  // подмешиваются в общий пул (см. инструкцию про topicIds в начале файла).
  "present-tenses": {
    title: "Настоящие времена",
    topicIds: ["present-simple", "present-continuous", "present-perfect", "present-perfect-continuous"]
  },
  "past-simple": {
    title: "Past Simple",
    questionsFile: "questions_past-simple.js",
    theoryHtml: `
      <p><strong>Past Simple</strong> — время, которое используют для фактов, законченных одиночных действий или повторяющихся событий в прошлом, которые никак не связаны с настоящим моментом.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        В утверждении глагол ставится во <strong>2-ю форму</strong> (окончание <strong>-ed</strong> или <strong>V2</strong> из таблицы неправильных глаголов). В отрицании и вопросе появляется вспомогательный глагол <strong>did</strong>, а основной глагол возвращается в <strong>начальную форму</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + глагол в <strong>V2 / -ed</strong></td><td>I <strong>watched</strong> / She <strong>went</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>didn't</strong> + глагол (начальная форма)</td><td>I <strong>didn't watch</strong> / She <strong>didn't go</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Did</strong> + подлежащее + глагол (начальная форма)?</td><td><strong>Did</strong> you <strong>watch</strong>? / <strong>Did</strong> she <strong>go</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Глагол <strong>did</strong> одинаков для всех лиц и чисел. Как только появляется <strong>did / didn't</strong>, смысловой глагол теряет окончание <strong>-ed</strong> и вторую форму: <em>did saw</em> — грубая ошибка, правильно — <em>did see</em>.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>bought</strong> a new car yesterday. <em>(Он купил новую машину вчера.)</em></li>
        <li><strong>−</strong> He <strong>didn't buy</strong> a new car yesterday. <em>(Он не покупал новую машину вчера.)</em></li>
        <li><strong>?</strong> <strong>Did</strong> he <strong>buy</strong> a new car yesterday? <em>(Он купил новую машину вчера?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>yesterday</strong> (вчера), <strong>last night / last week / last year</strong> (на прошлой неделе / в прошлом году), <strong>... ago</strong> (два дня назад — <em>2 days ago</em>), <strong>in 2010</strong> (в 2010 году), <strong>when I was a child</strong> (когда я был ребёнком).</p>
    `
  },
  "past-continuous": {
    title: "Past Continuous",
    questionsFile: "questions_past-continuous.js",
    theoryHtml: `
      <p><strong>Past Continuous</strong> — время, которое используют для выражения процесса, длившегося в определённый конкретный момент или период в прошлом.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из вспомогательного глагола <strong>was / were</strong> + основного глагола с окончанием <strong>-ing</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>was / were</strong> + глагол<strong>-ing</strong></td><td>I <strong>was sleeping</strong> / They <strong>were reading</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>wasn't / weren't</strong> + глагол<strong>-ing</strong></td><td>I <strong>wasn't sleeping</strong> / They <strong>weren't reading</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Was / Were</strong> + подлежащее + глагол<strong>-ing</strong>?</td><td><strong>Was</strong> he <strong>sleeping</strong>? / <strong>Were</strong> you <strong>reading</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> <strong>Was</strong> ставится с <strong>I, he, she, it</strong>; <strong>were</strong> — с <strong>you, we, they</strong>. В вопросе <strong>was / were</strong> выносится перед подлежащим.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>was watching</strong> a film at 7 PM. <em>(Он смотрел фильм в 7 вечера — был в процессе.)</em></li>
        <li><strong>−</strong> He <strong>wasn't watching</strong> a film at 7 PM. <em>(Он не смотрел фильм в 7 вечера.)</em></li>
        <li><strong>?</strong> <strong>Was</strong> he <strong>watching</strong> a film at 7 PM? <em>(Он смотрел фильм в 7 вечера?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>at 5 PM yesterday</strong> (вчера в 5 вечера), <strong>at that moment</strong> (в тот момент), <strong>all day yesterday</strong> (весь день вчера), <strong>from 6 to 8 PM</strong> (с 6 до 8 вечера), <strong>while</strong> (в то время как / пока).</p>
    `
  },
  "past-perfect": {
    title: "Past Perfect",
    questionsFile: "questions_past-perfect.js",
    theoryHtml: `
      <p><strong>Past Perfect</strong> — время, которое называют «предпрошедшим». Его используют, когда действие завершилось строго раньше другого действия или момента в прошлом.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из вспомогательного глагола <strong>had</strong> + основного глагола в <strong>3-й форме</strong> (окончание <strong>-ed</strong> или <strong>V3</strong>).
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>had</strong> + глагол в <strong>V3 / -ed</strong></td><td>I <strong>had finished</strong> / He <strong>had left</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>hadn't</strong> + глагол в <strong>V3 / -ed</strong></td><td>I <strong>hadn't finished</strong> / He <strong>hadn't left</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Had</strong> + подлежащее + глагол в <strong>V3 / -ed</strong>?</td><td><strong>Had</strong> you <strong>finished</strong>? / <strong>Had</strong> he <strong>left</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Форма <strong>had</strong> универсальна и используется со всеми местоимениями без исключений (<strong>I, you, he, she, it, we, they</strong>).</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>had finished</strong> the work by 6 PM. <em>(Он закончил работу к 6 вечера — действие уже завершилось до указанного часа.)</em></li>
        <li><strong>−</strong> He <strong>hadn't finished</strong> the work by 6 PM. <em>(Он не закончил работу к 6 вечера.)</em></li>
        <li><strong>?</strong> <strong>Had</strong> he <strong>finished</strong> the work by 6 PM? <em>(Он закончил работу к 6 вечера?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>by 5 PM</strong> (к 5 часам), <strong>by the time</strong> (к тому времени как), <strong>before</strong> (до того как), <strong>after</strong> (после того как), <strong>already</strong> (уже), <strong>never before</strong> (никогда прежде).</p>
    `
  },
  "past-perfect-continuous": {
    title: "Past Perfect Continuous",
    questionsFile: "questions_past-perfect-continuous.js",
    theoryHtml: `
      <p><strong>Past Perfect Continuous</strong> — время, которое используют для длительного процесса, который начался в прошлом, продолжался в течение некоторого времени и закончился непосредственно перед другим событием или моментом в прошлом.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из трёх частей: вспомогательного глагола <strong>had been</strong> + основного глагола с окончанием <strong>-ing</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>had been</strong> + глагол<strong>-ing</strong></td><td>I <strong>had been waiting</strong> / They <strong>had been driving</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>hadn't been</strong> + глагол<strong>-ing</strong></td><td>I <strong>hadn't been waiting</strong> / They <strong>hadn't been driving</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Had</strong> + подлежащее + <strong>been</strong> + глагол<strong>-ing</strong>?</td><td><strong>Had</strong> you <strong>been waiting</strong>? / <strong>Had</strong> they <strong>been driving</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Форма <strong>had been</strong> одинакова для всех лиц. В вопросительном предложении подлежащее становится между <strong>had</strong> и <strong>been</strong>.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>had been driving</strong> for two hours before he stopped. <em>(Он ехал на машине в течение двух часов, прежде чем остановился.)</em></li>
        <li><strong>−</strong> He <strong>hadn't been driving</strong> for two hours before he stopped. <em>(Он не ехал за рулём два часа перед тем, как остановиться.)</em></li>
        <li><strong>?</strong> <strong>Had</strong> he <strong>been driving</strong> for two hours before he stopped? <em>(Он ехал за рулём два часа перед тем, как остановиться?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>for 2 hours / for a long time</strong> (в течение 2 часов / долгое время), <strong>since morning</strong> (с утра), <strong>before</strong> (до того как), <strong>until</strong> (до тех пор пока), <strong>How long...?</strong> (Как долго...?).</p>
    `
  },
  "past-tenses": {
    title: "Прошедшие времена",
    topicIds: ["past-simple", "past-continuous", "past-perfect", "past-perfect-continuous"]
  },
  "future-simple": {
    title: "Future Simple",
    questionsFile: "questions_future-simple.js",
    theoryHtml: `
      <p><strong>Future Simple</strong> — время, которое используют для простых одиночных действий в будущем, спонтанных решений, принятых в момент разговора, предсказаний или обещаний.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из вспомогательного глагола <strong>will</strong> + основного глагола в <strong>начальной форме</strong> (без частицы <em>to</em>).
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>will</strong> + глагол (начальная форма)</td><td>I <strong>will help</strong> / She <strong>will call</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>won't (will not)</strong> + глагол (начальная форма)</td><td>I <strong>won't help</strong> / She <strong>won't call</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Will</strong> + подлежащее + глагол (начальная форма)?</td><td><strong>Will</strong> you <strong>help</strong>? / <strong>Will</strong> she <strong>call</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Вспомогательный глагол <strong>will</strong> не меняется и используется одинаково со всеми местоимениями (<strong>I, you, he, she, it, we, they</strong>). В утверждениях часто сокращается до <strong>'ll</strong> (<em>I'll</em>, <em>he'll</em>).</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>will send</strong> the letter tomorrow. <em>(Он отправит письмо завтра.)</em></li>
        <li><strong>−</strong> He <strong>won't send</strong> the letter tomorrow. <em>(Он не отправит письмо завтра.)</em></li>
        <li><strong>?</strong> <strong>Will</strong> he <strong>send</strong> the letter tomorrow? <em>(Он отправит письмо завтра?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>tomorrow</strong> (завтра), <strong>next week / next month / next year</strong> (на следующей неделе / в следующем месяце / в следующем году), <strong>in 2 days / in a year</strong> (через 2 дня / через год), <strong>soon</strong> (скоро), <strong>probably</strong> (вероятно), <strong>I think / I hope</strong> (я думаю / я надеюсь).</p>
    `
  },
  "future-continuous": {
    title: "Future Continuous",
    questionsFile: "questions_future-continuous.js",
    theoryHtml: `
      <p><strong>Future Continuous</strong> — время, которое используют для выражения процесса, который будет происходить в определённый точный момент или период времени в будущем.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из вспомогательной связки <strong>will be</strong> + основного глагола с окончанием <strong>-ing</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>will be</strong> + глагол<strong>-ing</strong></td><td>I <strong>will be sleeping</strong> / They <strong>will be flying</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>won't be</strong> + глагол<strong>-ing</strong></td><td>I <strong>won't be sleeping</strong> / They <strong>won't be flying</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Will</strong> + подлежащее + <strong>be</strong> + глагол<strong>-ing</strong>?</td><td><strong>Will</strong> you <strong>be sleeping</strong>? / <strong>Will</strong> they <strong>be flying</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Форма <strong>will be</strong> одинакова для всех лиц. В вопросительном предложении подлежащее ставится строго между <strong>will</strong> и <strong>be</strong>.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>will be working</strong> at 5 PM tomorrow. <em>(Он будет работать завтра в 5 вечера — действие будет в процессе.)</em></li>
        <li><strong>−</strong> He <strong>won't be working</strong> at 5 PM tomorrow. <em>(Он не будет работать завтра в 5 вечера.)</em></li>
        <li><strong>?</strong> <strong>Will</strong> he <strong>be working</strong> at 5 PM tomorrow? <em>(Он будет работать завтра в 5 вечера?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>at 5 PM tomorrow</strong> (завтра в 5 вечера), <strong>at this time next week</strong> (в это время на следующей неделе), <strong>this time tomorrow</strong> (завтра в это же время), <strong>from 3 to 6 PM</strong> (с 3 до 6 вечера), <strong>all day tomorrow</strong> (весь день завтра).</p>
    `
  },
  "future-perfect": {
    title: "Future Perfect",
    questionsFile: "questions_future-perfect.js",
    theoryHtml: `
      <p><strong>Future Perfect</strong> — время, которое используют для действия, которое завершится к определённому моменту или событию в будущем и принесёт к нему готовый результат.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из вспомогательной связки <strong>will have</strong> + основного глагола в <strong>3-й форме</strong> (окончание <strong>-ed</strong> или <strong>V3</strong>).
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>will have</strong> + глагол в <strong>V3 / -ed</strong></td><td>I <strong>will have finished</strong> / She <strong>will have arrived</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>won't have</strong> + глагол в <strong>V3 / -ed</strong></td><td>I <strong>won't have finished</strong> / She <strong>won't have arrived</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Will</strong> + подлежащее + <strong>have</strong> + глагол в <strong>V3 / -ed</strong>?</td><td><strong>Will</strong> you <strong>have finished</strong>? / <strong>Will</strong> she <strong>have arrived</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Конструкция <strong>will have</strong> не изменяется по лицам и числам (формы <em>will has</em> не существует). В вопросе подлежащее встаёт между <strong>will</strong> и <strong>have</strong>.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> He <strong>will have built</strong> the house by next summer. <em>(Он достроит дом к следующему лету — к этому сроку дом будет готов.)</em></li>
        <li><strong>−</strong> He <strong>won't have built</strong> the house by next summer. <em>(Он не успеет достроить дом к следующему лету.)</em></li>
        <li><strong>?</strong> <strong>Will</strong> he <strong>have built</strong> the house by next summer? <em>(Он достроит дом к следующему лету?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>by tomorrow</strong> (к завтрашнему дню), <strong>by 6 PM</strong> (к 6 вечера), <strong>by the end of the year</strong> (к концу года), <strong>by the time...</strong> (к тому времени, как...), <strong>before</strong> (до того как).</p>
    `
  },
  "future-perfect-continuous": {
    title: "Future Perfect Continuous",
    questionsFile: "questions_future-perfect-continuous.js",
    theoryHtml: `
      <p><strong>Future Perfect Continuous</strong> — время, которое используют для длительного процесса, который начнётся раньше и будет продолжаться вплоть до определённого момента или события в будущем, подчёркивая продолжительность этого действия.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Сказуемое состоит из вспомогательной связки <strong>will have been</strong> + основного глагола с окончанием <strong>-ing</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>will have been</strong> + глагол<strong>-ing</strong></td><td>I <strong>will have been working</strong> / She <strong>will have been living</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>won't have been</strong> + глагол<strong>-ing</strong></td><td>I <strong>won't have been working</strong> / She <strong>won't have been living</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Will</strong> + подлежащее + <strong>have been</strong> + глагол<strong>-ing</strong>?</td><td><strong>Will</strong> you <strong>have been working</strong>? / <strong>Will</strong> she <strong>have been living</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Связка <strong>will have been</strong> универсальна для всех лиц. В вопросительном предложении подлежащее ставится между первым вспомогательным глаголом <strong>will</strong> и связкой <strong>have been</strong>.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> By next month, he <strong>will have been working</strong> here for five years. <em>(К следующему месяцу исполнится ровно пять лет, как он здесь работает.)</em></li>
        <li><strong>−</strong> By next month, he <strong>won't have been working</strong> here for five years. <em>(К следующему месяцу ещё не исполнится пять лет, как он здесь работает.)</em></li>
        <li><strong>?</strong> <strong>Will</strong> he <strong>have been working</strong> here for five years by next month? <em>(Исполнится ли пять лет, как он здесь работает, к следующему месяцу?)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>by... for...</strong> (к такому-то моменту уже в течение такого-то срока: <em>by 2027 for 10 years</em>), <strong>by next week for 3 days</strong> (к следующей неделе в течение 3 дней), <strong>How long... will you have been...?</strong> (Как долго к тому моменту вы будете...?).</p>
    `
  },
  "future-tenses": {
    title: "Будущие времена",
    topicIds: ["future-simple", "future-continuous", "future-perfect", "future-perfect-continuous"]
  },

  // ============================================================
  //  ГРАММАТИКА (раздел, не связанный со временами)
  // ============================================================

  "can-could": {
    title: "Can / Could",
    questionsFile: "questions_can-could.js",
    theoryHtml: `
      <p><strong>Can / Could</strong> — модальные глаголы, которые используют для выражения умения, возможности, разрешения (<strong>can</strong>) или того же самого в прошлом либо вежливой просьбы (<strong>could</strong>).</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Модальные глаголы не меняются по лицам (никогда не добавляется <strong>-s</strong>), и после них глагол всегда стоит в начальной форме БЕЗ частицы <em>to</em>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>can / could</strong> + глагол</td><td>I <strong>can swim</strong> / She <strong>could read</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>can't / couldn't</strong> + глагол</td><td>I <strong>can't drive</strong> / She <strong>couldn't come</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Can / Could</strong> + подлежащее + глагол?</td><td><strong>Can</strong> you <strong>help</strong> me? / <strong>Could</strong> she <strong>swim</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> <strong>Can</strong> используется для настоящего/будущего (умение, возможность, разрешение), <strong>could</strong> — для прошлого умения или как более вежливая форма просьбы в настоящем: <em>Could you help me?</em> звучит вежливее, чем <em>Can you help me?</em></p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> I <strong>can speak</strong> three languages. <em>(Я умею говорить на трёх языках.)</em></li>
        <li><strong>−</strong> He <strong>can't swim</strong>. <em>(Он не умеет плавать.)</em></li>
        <li><strong>?</strong> <strong>Could</strong> you <strong>pass</strong> the salt, please? <em>(Не могли бы вы передать соль?)</em></li>
      </ul>
      <p>Слова-маркеры: умение (<strong>can/could + глагол</strong>), разрешение (<strong>Can I...?</strong>), вежливая просьба (<strong>Could you...?</strong>), возможность (<strong>It can happen</strong>).</p>
    `
  },
  "must-have-to": {
    title: "Must / Have to",
    questionsFile: "questions_must-have-to.js",
    theoryHtml: `
      <p><strong>Must / Have to</strong> — модальные конструкции, которые выражают обязанность или необходимость что-то сделать.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        <strong>Must</strong> обычно выражает обязанность по мнению самого говорящего или строгое правило; <strong>have to</strong> — обязанность, которая идёт "снаружи" (закон, другие люди, обстоятельства).
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>must</strong> / <strong>have to, has to</strong> + глагол</td><td>I <strong>must go</strong> / She <strong>has to go</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>mustn't</strong> / <strong>don't have to, doesn't have to</strong> + глагол</td><td>You <strong>mustn't smoke</strong> / I <strong>don't have to go</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Must</strong> + подлежащее...? / <strong>Do/Does</strong> + подлежащее + <strong>have to</strong>...?</td><td><strong>Must</strong> I go? / <strong>Do</strong> you <strong>have to go</strong>?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> <strong>Mustn't</strong> — это запрет ("нельзя"), а <strong>don't have to</strong> — это отсутствие необходимости ("можно не делать, но не запрещено"). Это разные по смыслу вещи, их часто путают!</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> You <strong>must wear</strong> a seatbelt. <em>(Ты обязан пристегнуться — это правило.)</em></li>
        <li><strong>−</strong> You <strong>mustn't park</strong> here. <em>(Здесь нельзя парковаться — запрещено.)</em></li>
        <li><strong>−</strong> You <strong>don't have to come</strong> if you're busy. <em>(Можешь не приходить, если занят — не обязательно.)</em></li>
      </ul>
      <p>Слова-маркеры: правила и законы (<strong>must, mustn't</strong>), обязанность извне (<strong>have to, has to</strong>), отсутствие необходимости (<strong>don't have to</strong>).</p>
    `
  },
  "should-ought-to": {
    title: "Should / Ought to",
    questionsFile: "questions_should-ought-to.js",
    theoryHtml: `
      <p><strong>Should / Ought to</strong> — используются, чтобы дать совет, рекомендацию или высказать мнение о том, что правильно или неправильно сделать.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        <strong>Should</strong> + глагол (начальная форма) — самый частый способ дать совет. <strong>Ought to</strong> означает то же самое, но используется реже и более формально.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td>Подлежащее + <strong>should</strong> + глагол</td><td>You <strong>should rest</strong></td></tr>
          <tr><td><strong>(−)</strong></td><td>Подлежащее + <strong>shouldn't</strong> + глагол</td><td>You <strong>shouldn't worry</strong></td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Should</strong> + подлежащее + глагол?</td><td><strong>Should</strong> I <strong>call</strong> her?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> <strong>Should</strong> не является строгим правилом, как <strong>must</strong> — это именно совет или мнение, которое можно не выполнять.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>+</strong> You <strong>should see</strong> a doctor. <em>(Тебе стоит сходить к врачу.)</em></li>
        <li><strong>−</strong> You <strong>shouldn't eat</strong> so much sugar. <em>(Тебе не стоит есть так много сахара.)</em></li>
        <li><strong>?</strong> <strong>Should</strong> I <strong>apologize</strong>? <em>(Мне стоит извиниться?)</em></li>
      </ul>
      <p>Слова-маркеры: совет (<strong>I think you should...</strong>), рекомендация, мнение о правильном действии.</p>
    `
  },
  "modal-verbs": {
    title: "Модальные глаголы",
    topicIds: ["can-could", "must-have-to", "should-ought-to"]
  },

  "articles": {
    title: "Articles (a / an / the)",
    questionsFile: "questions_articles.js",
    theoryHtml: `
      <p><strong>Articles (a / an / the)</strong> — артикли, которые ставятся перед существительным и показывают, идёт ли речь о чём-то конкретном или об одном из многих.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        <strong>A / an</strong> — неопределённый артикль, используется с исчисляемыми существительными в единственном числе, когда предмет упоминается впервые или не важно, какой именно. <strong>The</strong> — определённый артикль, когда речь о чём-то конкретном, уже известном или единственном в своём роде.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Артикль</th><th>Когда использовать</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>a</strong></td><td>перед словом на согласный звук, предмет впервые упомянут</td><td>I saw <strong>a</strong> dog.</td></tr>
          <tr><td><strong>an</strong></td><td>перед словом на гласный звук</td><td>I ate <strong>an</strong> apple.</td></tr>
          <tr><td><strong>the</strong></td><td>конкретный, уже известный или единственный предмет</td><td>I saw <strong>the</strong> dog again. / <strong>The</strong> Sun is bright.</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Важен именно ЗВУК, а не буква: <em>an hour</em> (h не произносится), но <em>a university</em> (звучит как "ю"). С неисчисляемыми и множественным числом без конкретики артикль обычно не ставится: <em>I like music. I saw dogs in the park.</em></p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li>I need <strong>a</strong> pen. <em>(Любая ручка — неважно, какая именно.)</em></li>
        <li>Can you give me <strong>the</strong> pen? <em>(Та самая ручка, о которой мы оба знаем.)</em></li>
        <li>She is <strong>an</strong> engineer. <em>(Профессия в общем — не конкретный человек.)</em></li>
      </ul>
      <p>Запомни: <strong>the</strong> — с уникальными объектами (<em>the Sun, the Moon</em>), названиями рек/океанов/горных цепей (<em>the Nile, the Alps</em>); БЕЗ артикля — имена людей, страны (кроме исключений вроде <em>the USA, the UK</em>), приёмы пищи, виды спорта.</p>
    `
  },
  "countable-uncountable": {
    title: "Countable & Uncountable Nouns",
    questionsFile: "questions_countable-uncountable.js",
    theoryHtml: `
      <p><strong>Countable & Uncountable Nouns</strong> — исчисляемые существительные можно посчитать (<em>one apple, two apples</em>), неисчисляемые — нет (<em>water, information, advice</em>), и у них нет формы множественного числа.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Исчисляемые существительные имеют форму единственного и множественного числа (<strong>a book — books</strong>). Неисчисляемые всегда в единственном числе и не сочетаются с <strong>a/an</strong> или числительными напрямую.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Примеры слов</th><th>Как указать количество</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Исчисляемые</strong></td><td>book, apple, dog, idea</td><td><strong>many, a few, some, a lot of</strong></td></tr>
          <tr><td><strong>Неисчисляемые</strong></td><td>water, money, advice, information, furniture</td><td><strong>much, a little, some, a lot of</strong></td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Чтобы указать количество неисчисляемого существительного, используют специальные слова-контейнеры: <strong>a piece of advice, a glass of water, a bit of information</strong>.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li>I have <strong>many books</strong>. <em>(книги можно посчитать)</em></li>
        <li>I don't have <strong>much money</strong>. <em>(деньги как масса посчитать нельзя)</em></li>
        <li>Can I have <strong>a glass of water</strong>? <em>(вода — неисчисляемое, поэтому "стакан воды")</em></li>
      </ul>
      <p>Слова-маркеры количества: <strong>many/few</strong> — с исчисляемыми, <strong>much/little</strong> — с неисчисляемыми, <strong>some/any/a lot of</strong> — с обоими типами.</p>
    `
  },
  "articles-nouns": {
    title: "Артикли и существительные",
    topicIds: ["articles", "countable-uncountable"]
  },

  // ============================================================
  //  ЛЕКСИКА (тематические слова, а не грамматические правила)
  //  ------------------------------------------------------------
  //  Формат theoryHtml тот же самый, просто вместо таблицы
  //  +/−/? удобнее делать таблицу "слово — перевод — пример".
  // ============================================================

  "food-drinks": {
    title: "Food & Drinks",
    questionsFile: "questions_food-drinks.js",
    theoryHtml: `
      <p><strong>Food & Drinks</strong> — базовая лексика о еде и напитках, которая пригодится в кафе, магазине и в разговоре о своих вкусах.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>bread</strong></td><td>хлеб</td><td>I eat <strong>bread</strong> every morning.</td></tr>
          <tr><td><strong>cheese</strong></td><td>сыр</td><td>She likes <strong>cheese</strong> on her sandwich.</td></tr>
          <tr><td><strong>vegetables</strong></td><td>овощи</td><td>We eat a lot of <strong>vegetables</strong>.</td></tr>
          <tr><td><strong>meal</strong></td><td>приём пищи</td><td>Breakfast is my favourite <strong>meal</strong>.</td></tr>
          <tr><td><strong>juice</strong></td><td>сок</td><td>I drink orange <strong>juice</strong> for breakfast.</td></tr>
          <tr><td><strong>dessert</strong></td><td>десерт</td><td>We had ice cream for <strong>dessert</strong>.</td></tr>
          <tr><td><strong>recipe</strong></td><td>рецепт</td><td>My mum has a great <strong>recipe</strong> for pancakes.</td></tr>
          <tr><td><strong>snack</strong></td><td>перекус</td><td>I had a <strong>snack</strong> between lunch and dinner.</td></tr>
          <tr><td><strong>menu</strong></td><td>меню</td><td>Can I see the <strong>menu</strong>?</td></tr>
          <tr><td><strong>hungry</strong></td><td>голодный</td><td>I am very <strong>hungry</strong>.</td></tr>
          <tr><td><strong>delicious</strong></td><td>вкусный</td><td>This soup tastes <strong>delicious</strong>.</td></tr>
          <tr><td><strong>breakfast</strong></td><td>завтрак</td><td>I usually have eggs for <strong>breakfast</strong>.</td></tr>
          <tr><td><strong>dinner</strong></td><td>ужин</td><td>We have <strong>dinner</strong> at seven.</td></tr>
          <tr><td><strong>sugar</strong></td><td>сахар</td><td>Put the <strong>sugar</strong> in the bowl.</td></tr>
          <tr><td><strong>salt</strong></td><td>соль</td><td>Pass me the <strong>salt</strong> please.</td></tr>
          <tr><td><strong>pepper</strong></td><td>перец</td><td>Please pass me the salt and <strong>pepper</strong>.</td></tr>
          <tr><td><strong>butter</strong></td><td>сливочное масло</td><td>We need some bread and <strong>butter</strong>.</td></tr>
          <tr><td><strong>milk</strong></td><td>молоко</td><td>I eat cereal with <strong>milk</strong>.</td></tr>
          <tr><td><strong>egg</strong></td><td>яйцо</td><td>I usually have <strong>eggs</strong> for breakfast.</td></tr>
          <tr><td><strong>rice</strong></td><td>рис</td><td>Do you want some more <strong>rice</strong>?</td></tr>
          <tr><td><strong>pasta</strong></td><td>макароны</td><td>We had <strong>pasta</strong> for dinner.</td></tr>
          <tr><td><strong>soup</strong></td><td>суп</td><td>This <strong>soup</strong> tastes delicious.</td></tr>
          <tr><td><strong>salad</strong></td><td>салат</td><td>Let's make a <strong>salad</strong> for lunch.</td></tr>
          <tr><td><strong>sandwich</strong></td><td>бутерброд</td><td>I love cheese <strong>sandwiches</strong>.</td></tr>
          <tr><td><strong>pizza</strong></td><td>пицца</td><td>This <strong>pizza</strong> is delicious.</td></tr>
          <tr><td><strong>meat</strong></td><td>мясо</td><td>He doesn't eat <strong>meat</strong>.</td></tr>
          <tr><td><strong>chicken</strong></td><td>курица (мясо)</td><td><strong>Chicken</strong> is a kind of meat.</td></tr>
          <tr><td><strong>fish</strong></td><td>рыба (еда)</td><td>She cooks <strong>fish</strong> on Fridays.</td></tr>
          <tr><td><strong>apple</strong></td><td>яблоко</td><td>My favourite fruit is the <strong>apple</strong>.</td></tr>
          <tr><td><strong>orange</strong></td><td>апельсин</td><td>I drink <strong>orange</strong> juice every morning.</td></tr>
          <tr><td><strong>potato</strong></td><td>картофель</td><td>He peeled the <strong>potatoes</strong>.</td></tr>
          <tr><td><strong>tomato</strong></td><td>помидор</td><td>Pasta is a very popular Italian food with <strong>tomato</strong> sauce.</td></tr>
          <tr><td><strong>onion</strong></td><td>лук</td><td>Cutting an <strong>onion</strong> makes me cry.</td></tr>
          <tr><td><strong>carrot</strong></td><td>морковь</td><td><strong>Carrots</strong> and potatoes are vegetables.</td></tr>
          <tr><td><strong>cucumber</strong></td><td>огурец</td><td>I put a <strong>cucumber</strong> in the salad.</td></tr>
          <tr><td><strong>cabbage</strong></td><td>капуста</td><td>Carrots and <strong>cabbage</strong> are vegetables.</td></tr>
          <tr><td><strong>strawberry</strong></td><td>клубника</td><td>This <strong>strawberry</strong> is sweet.</td></tr>
          <tr><td><strong>grape</strong></td><td>виноград</td><td>She ate a <strong>grape</strong>.</td></tr>
          <tr><td><strong>lemon</strong></td><td>лимон</td><td><strong>Lemons</strong> are very sour.</td></tr>
          <tr><td><strong>water</strong></td><td>вода</td><td>Can I have a glass of <strong>water</strong>?</td></tr>
          <tr><td><strong>tea</strong></td><td>чай</td><td>Do you prefer <strong>tea</strong> or coffee?</td></tr>
          <tr><td><strong>coffee</strong></td><td>кофе</td><td>I like my <strong>coffee</strong> black.</td></tr>
          <tr><td><strong>ice cream</strong></td><td>мороженое</td><td>The kids love <strong>ice cream</strong>.</td></tr>
          <tr><td><strong>chocolate</strong></td><td>шоколад</td><td>She likes <strong>chocolate</strong> cake.</td></tr>
          <tr><td><strong>cake</strong></td><td>торт</td><td>She likes chocolate <strong>cake</strong>.</td></tr>
          <tr><td><strong>biscuit</strong></td><td>печенье</td><td>I like a <strong>biscuit</strong> with my tea.</td></tr>
          <tr><td><strong>honey</strong></td><td>мёд</td><td>Bees make sweet <strong>honey</strong>.</td></tr>
          <tr><td><strong>jam</strong></td><td>варенье</td><td>I put <strong>jam</strong> on my bread.</td></tr>
          <tr><td><strong>flour</strong></td><td>мука</td><td>We make bread from <strong>flour</strong>.</td></tr>
          <tr><td><strong>oil</strong></td><td>растительное масло</td><td>Fry the eggs in a little <strong>oil</strong>.</td></tr>
          <tr><td><strong>sweet</strong></td><td>сладкий</td><td><strong>Sweets</strong> and cakes are sweet.</td></tr>
          <tr><td><strong>sour</strong></td><td>кислый</td><td>Lemons are very <strong>sour</strong>.</td></tr>
          <tr><td><strong>salty</strong></td><td>солёный</td><td>Don't put too much salt in the soup, it is <strong>salty</strong>.</td></tr>
          <tr><td><strong>spicy</strong></td><td>острый (пряный)</td><td>Do you like <strong>spicy</strong> food?</td></tr>
          <tr><td><strong>fresh</strong></td><td>свежий</td><td>This juice is very <strong>fresh</strong>.</td></tr>
          <tr><td><strong>healthy</strong></td><td>полезный, здоровый</td><td>Fast food is not very <strong>healthy</strong>.</td></tr>
          <tr><td><strong>lunch</strong></td><td>обед</td><td>Let's make a salad for <strong>lunch</strong>.</td></tr>
          <tr><td><strong>supper</strong></td><td>ужин (лёгкий, поздний)</td><td>We have a light <strong>supper</strong> before bed.</td></tr>
          <tr><td><strong>plate</strong></td><td>тарелка</td><td>Put the food on a <strong>plate</strong>.</td></tr>
          <tr><td><strong>spoon</strong></td><td>ложка</td><td>We eat soup with a <strong>spoon</strong>.</td></tr>
          <tr><td><strong>fork</strong></td><td>вилка</td><td>We eat steak with a knife and <strong>fork</strong>.</td></tr>
          <tr><td><strong>knife</strong></td><td>нож</td><td>Cut the cake with a <strong>knife</strong>.</td></tr>
          <tr><td><strong>cup</strong></td><td>чашка</td><td>She drinks a <strong>cup</strong> of tea every morning.</td></tr>
          <tr><td><strong>glass</strong></td><td>стакан</td><td>Can I have a <strong>glass</strong> of water?</td></tr>
          <tr><td><strong>bowl</strong></td><td>миска</td><td>Put the sugar in the <strong>bowl</strong>.</td></tr>
          <tr><td><strong>waiter</strong></td><td>официант</td><td>The <strong>waiter</strong> brought the bill.</td></tr>
          <tr><td><strong>bill</strong></td><td>счёт (в ресторане)</td><td>The waiter brought the <strong>bill</strong>.</td></tr>
          <tr><td><strong>fry</strong></td><td>жарить</td><td><strong>Fry</strong> the eggs in a pan.</td></tr>
          <tr><td><strong>boil</strong></td><td>варить</td><td><strong>Boil</strong> the water, then add the pasta.</td></tr>
          <tr><td><strong>bake</strong></td><td>печь (в духовке)</td><td>We <strong>bake</strong> a cake for her birthday.</td></tr>
          <tr><td><strong>banana</strong></td><td>банан</td><td>A <strong>banana</strong> is a yellow fruit and monkeys love it.</td></tr>
          <tr><td><strong>fruit</strong></td><td>фрукт</td><td>My favourite <strong>fruit</strong> is the apple.</td></tr>
          <tr><td><strong>allergic</strong></td><td>имеющий аллергию</td><td>He is <strong>allergic</strong> to nuts.</td></tr>
          <tr><td><strong>hot</strong></td><td>горячий</td><td>The soup is very <strong>hot</strong>.</td></tr>
          <tr><td><strong>taste</strong></td><td>вкус; быть на вкус</td><td>This soup <strong>tastes</strong> delicious.</td></tr>
          <tr><td><strong>Italian</strong></td><td>итальянский</td><td>Pizza is an <strong>Italian</strong> dish.</td></tr>
          <tr><td><strong>Japanese</strong></td><td>японский</td><td>Sushi is a <strong>Japanese</strong> dish.</td></tr>
          <tr><td><strong>cereal</strong></td><td>хлопья, каша</td><td>I eat <strong>cereal</strong> with milk.</td></tr>
          <tr><td><strong>steak</strong></td><td>стейк</td><td>We eat <strong>steak</strong> with a knife and fork.</td></tr>
          <tr><td><strong>starving</strong></td><td>умирающий от голода</td><td>I'm <strong>starving</strong>, I haven't eaten all day.</td></tr>
          <tr><td><strong>full</strong></td><td>сытый</td><td>I'm <strong>full</strong> I can't eat any more.</td></tr>
          <tr><td><strong>picnic</strong></td><td>пикник</td><td>Let's have a <strong>picnic</strong> in the park with sandwiches.</td></tr>
          <tr><td><strong>book</strong></td><td>бронировать</td><td>I'd like to <strong>book</strong> a table for two, please.</td></tr>
          <tr><td><strong>cook</strong></td><td>готовить</td><td>They are <strong>cooking</strong> dinner together.</td></tr>
          <tr><td><strong>lay the table</strong></td><td>накрывать на стол</td><td>Please <strong>lay the table</strong>. The dinner is ready.</td></tr>
          <tr><td><strong>peel</strong></td><td>чистить (овощи)</td><td>He <strong>peeled</strong> the potatoes.</td></tr>
          <tr><td><strong>pour</strong></td><td>наливать</td><td>He <strong>pours</strong> the milk into the glass.</td></tr>
          <tr><td><strong>oven</strong></td><td>духовка</td><td>The cake is in the <strong>oven</strong>.</td></tr>
          <tr><td><strong>vegetable</strong></td><td>овощ</td><td>Carrots are a <strong>vegetable</strong>.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>I'm hungry / thirsty</strong> — я хочу есть / пить</li>
        <li><strong>Can I have the menu, please?</strong> — можно меню, пожалуйста?</li>
        <li><strong>What would you like to order?</strong> — что вы хотите заказать?</li>
        <li><strong>It tastes delicious!</strong> — это очень вкусно!</li>
      </ul>
    `
  },
  "animals": {
    title: "Animals",
    questionsFile: "questions_animals.js",
    theoryHtml: `
      <p><strong>Animals</strong> — лексика о животных: домашних питомцах, диких животных и о том, где они живут.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>tail</strong></td><td>хвост</td><td>The cat has a long <strong>tail</strong>.</td></tr>
          <tr><td><strong>wild</strong></td><td>дикий</td><td>What is your favourite <strong>wild</strong> animal?</td></tr>
          <tr><td><strong>zoo</strong></td><td>зоопарк</td><td>We saw an elephant at the <strong>zoo</strong>.</td></tr>
          <tr><td><strong>wings</strong></td><td>крылья</td><td>Birds use their <strong>wings</strong> to fly.</td></tr>
          <tr><td><strong>farm</strong></td><td>ферма</td><td>Cows and pigs live on a <strong>farm</strong>.</td></tr>
          <tr><td><strong>fur</strong></td><td>шерсть</td><td>Rabbits have soft <strong>fur</strong>.</td></tr>
          <tr><td><strong>pet</strong></td><td>домашнее животное</td><td>My <strong>pet</strong> is a small dog.</td></tr>
          <tr><td><strong>nest</strong></td><td>гнездо</td><td>The bird built a <strong>nest</strong> in the tree.</td></tr>
          <tr><td><strong>monkey</strong></td><td>обезьяна</td><td>The <strong>monkey</strong> climbs the tree.</td></tr>
          <tr><td><strong>elephant</strong></td><td>слон</td><td><strong>Elephants</strong> have big ears.</td></tr>
          <tr><td><strong>lion</strong></td><td>лев</td><td>The <strong>lion</strong> roars loudly.</td></tr>
          <tr><td><strong>tiger</strong></td><td>тигр</td><td>A <strong>tiger</strong> is a big cat.</td></tr>
          <tr><td><strong>rabbit</strong></td><td>кролик</td><td>The <strong>rabbit</strong> eats a carrot.</td></tr>
          <tr><td><strong>dog</strong></td><td>собака</td><td>Is your <strong>dog</strong> friendly?</td></tr>
          <tr><td><strong>cat</strong></td><td>кошка</td><td>The <strong>cat</strong> has soft fur.</td></tr>
          <tr><td><strong>horse</strong></td><td>лошадь</td><td>The <strong>horse</strong> runs very fast.</td></tr>
          <tr><td><strong>cow</strong></td><td>корова</td><td>The <strong>cow</strong> eats green grass.</td></tr>
          <tr><td><strong>pig</strong></td><td>свинья</td><td>The <strong>pig</strong> is rolling in the mud.</td></tr>
          <tr><td><strong>sheep</strong></td><td>овца</td><td>The <strong>sheep</strong> gives us wool.</td></tr>
          <tr><td><strong>goat</strong></td><td>коза</td><td>A <strong>goat</strong> has two horns on its head.</td></tr>
          <tr><td><strong>chicken</strong></td><td>курица</td><td>We feed the <strong>chickens</strong> every morning.</td></tr>
          <tr><td><strong>duck</strong></td><td>утка</td><td><strong>Ducks</strong> swim in the pond.</td></tr>
          <tr><td><strong>bird</strong></td><td>птица</td><td>The <strong>bird</strong> built a nest.</td></tr>
          <tr><td><strong>fish</strong></td><td>рыба</td><td>A <strong>fish</strong> lives in the water.</td></tr>
          <tr><td><strong>mouse</strong></td><td>мышь</td><td>Our cat caught a <strong>mouse</strong>.</td></tr>
          <tr><td><strong>bear</strong></td><td>медведь</td><td>Where does the <strong>bear</strong> live?</td></tr>
          <tr><td><strong>wolf</strong></td><td>волк</td><td>The <strong>wolf</strong> lives in the forest.</td></tr>
          <tr><td><strong>fox</strong></td><td>лиса</td><td>The <strong>fox</strong> is hiding in the bushes.</td></tr>
          <tr><td><strong>deer</strong></td><td>олень</td><td>We saw a <strong>deer</strong> in the forest.</td></tr>
          <tr><td><strong>giraffe</strong></td><td>жираф</td><td>The <strong>giraffe</strong> has a long neck.</td></tr>
          <tr><td><strong>zebra</strong></td><td>зебра</td><td>The <strong>zebra</strong> has black and white stripes.</td></tr>
          <tr><td><strong>crocodile</strong></td><td>крокодил</td><td>A <strong>crocodile</strong> lives in the river.</td></tr>
          <tr><td><strong>snake</strong></td><td>змея</td><td>A <strong>snake</strong> has no legs.</td></tr>
          <tr><td><strong>frog</strong></td><td>лягушка</td><td>The <strong>frog</strong> jumps into the water.</td></tr>
          <tr><td><strong>turtle</strong></td><td>черепаха</td><td>A <strong>turtle</strong> is very slow.</td></tr>
          <tr><td><strong>dolphin</strong></td><td>дельфин</td><td><strong>Dolphins</strong> are very clever animals.</td></tr>
          <tr><td><strong>whale</strong></td><td>кит</td><td>A <strong>whale</strong> is bigger than a fish.</td></tr>
          <tr><td><strong>shark</strong></td><td>акула</td><td>A <strong>shark</strong> has very sharp teeth.</td></tr>
          <tr><td><strong>penguin</strong></td><td>пингвин</td><td><strong>Penguins</strong> live in cold places.</td></tr>
          <tr><td><strong>parrot</strong></td><td>попугай</td><td>My <strong>parrot</strong> can talk.</td></tr>
          <tr><td><strong>eagle</strong></td><td>орёл</td><td>The <strong>eagle</strong> flies over the mountains.</td></tr>
          <tr><td><strong>owl</strong></td><td>сова</td><td>The <strong>owl</strong> sleeps in the day.</td></tr>
          <tr><td><strong>bee</strong></td><td>пчела</td><td><strong>Bees</strong> make sweet honey.</td></tr>
          <tr><td><strong>butterfly</strong></td><td>бабочка</td><td>A <strong>butterfly</strong> landed on the flower.</td></tr>
          <tr><td><strong>spider</strong></td><td>паук</td><td>She is afraid of <strong>spiders</strong>.</td></tr>
          <tr><td><strong>squirrel</strong></td><td>белка</td><td>The <strong>squirrel</strong> is hiding some nuts.</td></tr>
          <tr><td><strong>hedgehog</strong></td><td>ёж</td><td>The <strong>hedgehog</strong> is hiding in the garden.</td></tr>
          <tr><td><strong>kangaroo</strong></td><td>кенгуру</td><td>We saw a <strong>kangaroo</strong> at the zoo.</td></tr>
          <tr><td><strong>camel</strong></td><td>верблюд</td><td><strong>Camels</strong> can live without water for days.</td></tr>
          <tr><td><strong>donkey</strong></td><td>осёл</td><td>The <strong>donkey</strong> carries heavy bags.</td></tr>
          <tr><td><strong>hamster</strong></td><td>хомяк</td><td>I have a little <strong>hamster</strong>.</td></tr>
          <tr><td><strong>paw</strong></td><td>лапа</td><td>The dog gave me its <strong>paw</strong>.</td></tr>
          <tr><td><strong>beak</strong></td><td>клюв</td><td>A bird uses its <strong>beak</strong> to eat.</td></tr>
          <tr><td><strong>horn</strong></td><td>рог</td><td>A goat has two <strong>horns</strong> on its head.</td></tr>
          <tr><td><strong>cage</strong></td><td>клетка</td><td>We keep our pet bird in a <strong>cage</strong>.</td></tr>
          <tr><td><strong>feather</strong></td><td>перо</td><td>The bird lost a <strong>feather</strong>.</td></tr>
          <tr><td><strong>puppy</strong></td><td>щенок</td><td>The <strong>puppy</strong> is chasing its tail.</td></tr>
          <tr><td><strong>kitten</strong></td><td>котёнок</td><td>The <strong>kitten</strong> is playing with a ball.</td></tr>
          <tr><td><strong>insect</strong></td><td>насекомое</td><td>A spider makes a web to catch <strong>insects</strong>.</td></tr>
          <tr><td><strong>sea</strong></td><td>море</td><td>Dolphins live in the <strong>sea</strong>.</td></tr>
          <tr><td><strong>honey</strong></td><td>мёд</td><td>Bees make sweet <strong>honey</strong>.</td></tr>
          <tr><td><strong>neck</strong></td><td>шея</td><td>The giraffe has a long <strong>neck</strong>.</td></tr>
          <tr><td><strong>web</strong></td><td>паутина</td><td>A spider makes a <strong>web</strong> to catch insects.</td></tr>
          <tr><td><strong>egg</strong></td><td>яйцо</td><td>Birds lay <strong>eggs</strong> in a nest.</td></tr>
          <tr><td><strong>slow</strong></td><td>медленный</td><td>A turtle is very <strong>slow</strong>.</td></tr>
          <tr><td><strong>water</strong></td><td>вода</td><td>A fish lives in the <strong>water</strong>.</td></tr>
          <tr><td><strong>bone</strong></td><td>кость</td><td>My dog loves to chew a <strong>bone</strong>.</td></tr>
          <tr><td><strong>stripes</strong></td><td>полосы</td><td>The zebra has black and white <strong>stripes</strong>.</td></tr>
          <tr><td><strong>pouch</strong></td><td>сумка (у кенгуру)</td><td>A kangaroo carries its baby in a <strong>pouch</strong>.</td></tr>
          <tr><td><strong>night</strong></td><td>ночь</td><td>Owls usually hunt at <strong>night</strong>.</td></tr>
          <tr><td><strong>wool</strong></td><td>шерсть (овечья)</td><td>The sheep gives us <strong>wool</strong>.</td></tr>
          <tr><td><strong>teeth</strong></td><td>зубы</td><td>A shark has very sharp <strong>teeth</strong>.</td></tr>
          <tr><td><strong>dangerous</strong></td><td>опасный</td><td>Don't touch that snake, it is <strong>dangerous</strong>!</td></tr>
          <tr><td><strong>small</strong></td><td>маленький</td><td>This puppy is very <strong>small</strong>, it is only two months old.</td></tr>
          <tr><td><strong>big</strong></td><td>большой</td><td>Elephants have <strong>big</strong> ears.</td></tr>
          <tr><td><strong>pond</strong></td><td>пруд</td><td>Ducks swim in the <strong>pond</strong>.</td></tr>
          <tr><td><strong>nuts</strong></td><td>орехи</td><td>The squirrel is hiding some <strong>nuts</strong>.</td></tr>
          <tr><td><strong>stable</strong></td><td>конюшня</td><td>A horse lives in a <strong>stable</strong>.</td></tr>
          <tr><td><strong>cold</strong></td><td>холодный</td><td>Penguins live in <strong>cold</strong> places.</td></tr>
          <tr><td><strong>forest</strong></td><td>лес</td><td>The wolf lives in the <strong>forest</strong>.</td></tr>
          <tr><td><strong>wild animal</strong></td><td>дикое животное</td><td>A lion is a <strong>wild animal</strong>.</td></tr>
          <tr><td><strong>banana</strong></td><td>банан</td><td>The monkey is eating a <strong>banana</strong>.</td></tr>
          <tr><td><strong>carrot</strong></td><td>морковь</td><td>The rabbit eats a <strong>carrot</strong>.</td></tr>
          <tr><td><strong>woof</strong></td><td>гав (лай собаки)</td><td>A cow says "moo" and a dog says "<strong>woof</strong>".</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What's your favourite animal?</strong> — какое твоё любимое животное?</li>
        <li><strong>Do you have any pets?</strong> — у тебя есть питомцы?</li>
        <li><strong>Animals need food and water.</strong> — животным нужна еда и вода.</li>
      </ul>
    `
  },
  "everyday-vocab": {
    title: "Бытовая лексика",
    topicIds: ["food-drinks", "animals"]
  },

  // ============================================================
  //  ГРАММАТИКА (продолжение): прилагательные и условные предложения
  // ============================================================

  "comparative-adjectives": {
    title: "Comparative Adjectives",
    questionsFile: "questions_comparative-adjectives.js",
    theoryHtml: `
      <p><strong>Comparative Adjectives</strong> — сравнительная степень прилагательных, которую используют, чтобы сравнить два предмета, человека или явления.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Короткие прилагательные (1 слог, иногда 2) получают окончание <strong>-er</strong>; длинные (2+ слога) используют <strong>more</strong> перед прилагательным. После сравнения часто добавляется <strong>than</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип прилагательного</th><th>Правило</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Короткое</strong></td><td>+ <strong>-er</strong></td><td>tall → <strong>taller</strong>, big → <strong>bigger</strong></td></tr>
          <tr><td><strong>Оканчивается на -y</strong></td><td>-y → <strong>-ier</strong></td><td>happy → <strong>happier</strong>, easy → <strong>easier</strong></td></tr>
          <tr><td><strong>Длинное (2+ слога)</strong></td><td><strong>more</strong> + прилагательное</td><td>interesting → <strong>more interesting</strong></td></tr>
          <tr><td><strong>Исключения</strong></td><td>меняются полностью</td><td>good → <strong>better</strong>, bad → <strong>worse</strong></td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Для прилагательных, оканчивающихся на согласную + одну гласную + согласную (CVC), последняя согласная удваивается: <strong>big → bigger</strong>, <strong>hot → hotter</strong>.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li>This book is <strong>more interesting than</strong> that one. <em>(Эта книга интереснее, чем та.)</em></li>
        <li>My brother is <strong>taller than</strong> me. <em>(Мой брат выше меня.)</em></li>
        <li>Today is <strong>colder than</strong> yesterday. <em>(Сегодня холоднее, чем вчера.)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>than</strong> (чем), <strong>-er</strong> (для коротких), <strong>more</strong> (для длинных).</p>
    `
  },
  "superlative-adjectives": {
    title: "Superlative Adjectives",
    questionsFile: "questions_superlative-adjectives.js",
    theoryHtml: `
      <p><strong>Superlative Adjectives</strong> — превосходная степень прилагательных, которую используют, чтобы сказать, что предмет обладает каким-то качеством в наивысшей степени среди всех остальных (минимум трёх).</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Короткие прилагательные получают окончание <strong>-est</strong> и артикль <strong>the</strong> перед собой; длинные используют <strong>the most</strong>.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип прилагательного</th><th>Правило</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Короткое</strong></td><td><strong>the</strong> + прилагательное + <strong>-est</strong></td><td>tall → <strong>the tallest</strong></td></tr>
          <tr><td><strong>Оканчивается на -y</strong></td><td>-y → <strong>the</strong> + <strong>-iest</strong></td><td>happy → <strong>the happiest</strong></td></tr>
          <tr><td><strong>Длинное (2+ слога)</strong></td><td><strong>the most</strong> + прилагательное</td><td>interesting → <strong>the most interesting</strong></td></tr>
          <tr><td><strong>Исключения</strong></td><td>меняются полностью</td><td>good → <strong>the best</strong>, bad → <strong>the worst</strong></td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Превосходная степень всегда идёт с артиклем <strong>the</strong>, потому что речь о чём-то уникальном — самом-самом среди всех.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li>Everest is <strong>the highest</strong> mountain in the world. <em>(Эверест — самая высокая гора в мире.)</em></li>
        <li>This is <strong>the most beautiful</strong> place I've ever seen. <em>(Это самое красивое место, которое я видел.)</em></li>
        <li>He is <strong>the best</strong> player on the team. <em>(Он лучший игрок в команде.)</em></li>
      </ul>
      <p>Слова-маркеры: <strong>the ...-est</strong>, <strong>the most ...</strong>, часто со словами <strong>in the world / in the class / of all</strong>.</p>
    `
  },
  "adjectives-comparison": {
    title: "Сравнение прилагательных",
    topicIds: ["comparative-adjectives", "superlative-adjectives"]
  },

  "zero-conditional": {
    title: "Zero Conditional",
    questionsFile: "questions_zero-conditional.js",
    theoryHtml: `
      <p><strong>Zero Conditional</strong> — используется для описания общеизвестных фактов, законов природы и вещей, которые всегда верны при определённом условии.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        <strong>If</strong> + Present Simple, ... Present Simple. Обе части предложения стоят в настоящем простом времени.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Часть</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>If-часть (условие)</strong></td><td><strong>If</strong> + Present Simple</td><td><strong>If you heat</strong> ice,</td></tr>
          <tr><td><strong>Главная часть (результат)</strong></td><td>Present Simple</td><td>it <strong>melts</strong>.</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Части предложения можно менять местами: <em>Ice melts if you heat it.</em> — смысл не меняется, запятая перед <strong>if</strong> в этом случае не нужна.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>If you heat</strong> water to 100°C, it <strong>boils</strong>. <em>(Если нагреть воду до 100°C, она закипает.)</em></li>
        <li><strong>If it rains</strong>, the ground <strong>gets</strong> wet. <em>(Если идёт дождь, земля становится мокрой.)</em></li>
        <li>Plants <strong>die</strong> <strong>if</strong> they <strong>don't get</strong> water. <em>(Растения гибнут, если не получают воду.)</em></li>
      </ul>
      <p>Используется для: научных фактов, законов природы, привычек и общих истин — того, что происходит ВСЕГДА при данном условии.</p>
    `
  },
  "first-conditional": {
    title: "First Conditional",
    questionsFile: "questions_first-conditional.js",
    theoryHtml: `
      <p><strong>First Conditional</strong> — используется для реальных, вероятных ситуаций в будущем и их вероятных последствий.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        <strong>If</strong> + Present Simple, ... <strong>will</strong> + глагол (начальная форма).
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Часть</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>If-часть (условие)</strong></td><td><strong>If</strong> + Present Simple</td><td><strong>If it rains</strong>,</td></tr>
          <tr><td><strong>Главная часть (результат)</strong></td><td><strong>will</strong> + глагол</td><td>we <strong>will stay</strong> home.</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> В If-части НИКОГДА не используется <strong>will</strong>, хотя речь и идёт о будущем — вместо этого ставится Present Simple. Это частая ошибка!</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>If it rains</strong>, we <strong>will stay</strong> home. <em>(Если пойдёт дождь, мы останемся дома.)</em></li>
        <li><strong>If you study</strong> hard, you <strong>will pass</strong> the exam. <em>(Если ты будешь усердно учиться, ты сдашь экзамен.)</em></li>
        <li>She <strong>will be</strong> upset <strong>if</strong> you <strong>don't call</strong> her. <em>(Она расстроится, если ты ей не позвонишь.)</em></li>
      </ul>
      <p>Используется для: реальных планов, предупреждений, обещаний и предсказаний, связанных с конкретным условием в будущем.</p>
    `
  },
  "conditionals": {
    title: "Условные предложения",
    topicIds: ["zero-conditional", "first-conditional"]
  },

  "there-is-are": {
    title: "There is / There are",
    questionsFile: "questions_there-is-are.js",
    theoryHtml: `
      <p><strong>There is / There are</strong> — конструкция, которая используется, чтобы сказать, что что-то существует или находится где-то.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        <strong>There is</strong> + существительное в единственном числе (или неисчисляемое); <strong>There are</strong> + существительное во множественном числе.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>(+)</strong></td><td><strong>There is/are</strong> + сущ.</td><td><strong>There is</strong> a book. / <strong>There are</strong> two books.</td></tr>
          <tr><td><strong>(−)</strong></td><td><strong>There isn't/aren't</strong> + сущ.</td><td><strong>There isn't</strong> any milk.</td></tr>
          <tr><td><strong>(?)</strong></td><td><strong>Is/Are there</strong> + сущ.?</td><td><strong>Is there</strong> a shop nearby?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Не путайте с обычным <strong>it is</strong> — <strong>there is/are</strong> сообщает о СУЩЕСТВОВАНИИ чего-то, а не описывает конкретный уже известный предмет.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>There is</strong> a cat on the roof. <em>(На крыше кошка.)</em></li>
        <li><strong>There aren't</strong> any eggs left. <em>(Яиц не осталось.)</em></li>
        <li><strong>Is there</strong> a bank near here? <em>(Здесь поблизости есть банк?)</em></li>
      </ul>
    `
  },
  "possessive-adjectives": {
    title: "Possessive Adjectives",
    questionsFile: "questions_possessive-adjectives.js",
    theoryHtml: `
      <p><strong>Possessive Adjectives</strong> — притяжательные местоимения (my, your, his...), которые показывают, кому что принадлежит, и всегда стоят перед существительным.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        У каждого личного местоимения — своя притяжательная форма, она не меняется по числам.
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th>Местоимение</th><th>Притяжательное</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td>I</td><td><strong>my</strong></td><td><strong>my</strong> book</td></tr>
          <tr><td>you</td><td><strong>your</strong></td><td><strong>your</strong> car</td></tr>
          <tr><td>he</td><td><strong>his</strong></td><td><strong>his</strong> dog</td></tr>
          <tr><td>she</td><td><strong>her</strong></td><td><strong>her</strong> phone</td></tr>
          <tr><td>it</td><td><strong>its</strong></td><td><strong>its</strong> tail</td></tr>
          <tr><td>we</td><td><strong>our</strong></td><td><strong>our</strong> house</td></tr>
          <tr><td>they</td><td><strong>their</strong></td><td><strong>their</strong> keys</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Не путайте <strong>its</strong> (притяжательное, без апострофа) с <strong>it's</strong> (сокращение от "it is").</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li>This is <strong>my</strong> bag. <em>(Это моя сумка.)</em></li>
        <li>She found <strong>her</strong> phone. <em>(Она нашла свой телефон.)</em></li>
        <li>The cat licked <strong>its</strong> paw. <em>(Кошка облизала свою лапу.)</em></li>
      </ul>
    `
  },
  "basic-grammar": {
    title: "Базовая грамматика",
    topicIds: ["there-is-are", "possessive-adjectives"]
  },

  "prepositions-place": {
    title: "Prepositions of Place",
    questionsFile: "questions_prepositions-place.js",
    theoryHtml: `
      <p><strong>Prepositions of Place</strong> — предлоги места, которые показывают, ГДЕ находится предмет относительно другого предмета.</p>

      <table class="grammar-table">
        <thead>
          <tr><th>Предлог</th><th>Значение</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>in</strong></td><td>внутри</td><td>The keys are <strong>in</strong> my bag.</td></tr>
          <tr><td><strong>on</strong></td><td>на (поверхности)</td><td>The lamp is <strong>on</strong> the desk.</td></tr>
          <tr><td><strong>under</strong></td><td>под</td><td>The cat is <strong>under</strong> the table.</td></tr>
          <tr><td><strong>next to</strong></td><td>рядом с</td><td>The shop is <strong>next to</strong> the bank.</td></tr>
          <tr><td><strong>between</strong></td><td>между (двумя)</td><td>She sat <strong>between</strong> her parents.</td></tr>
          <tr><td><strong>behind</strong></td><td>позади, за</td><td>There is a garden <strong>behind</strong> the house.</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> <strong>in</strong> используют для замкнутого пространства (коробка, комната, страна), <strong>on</strong> — для поверхности (стол, стена, пол), <strong>under</strong> — для того, что снизу.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li>There is milk <strong>in</strong> the fridge. <em>(В холодильнике есть молоко.)</em></li>
        <li>The picture is <strong>on</strong> the wall. <em>(Картина на стене.)</em></li>
        <li>The dog is sleeping <strong>under</strong> the bed. <em>(Собака спит под кроватью.)</em></li>
      </ul>
    `
  },
  "demonstratives": {
    title: "This / That / These / Those",
    questionsFile: "questions_demonstratives.js",
    theoryHtml: `
      <p><strong>Demonstratives</strong> — указательные местоимения, которые показывают, о каком предмете идёт речь: близком или далёком, одном или нескольких.</p>

      <blockquote>
        <strong>Главное правило</strong><br>
        Выбор слова зависит от ДВУХ вещей: расстояния (близко/далеко) и числа (один/несколько).
      </blockquote>

      <table class="grammar-table">
        <thead>
          <tr><th></th><th>Близко</th><th>Далеко</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Единственное число</strong></td><td><strong>this</strong></td><td><strong>that</strong></td></tr>
          <tr><td><strong>Множественное число</strong></td><td><strong>these</strong></td><td><strong>those</strong></td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> <strong>this/these</strong> — про предмет(ы) рядом с говорящим, <strong>that/those</strong> — про предмет(ы) на расстоянии.</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Базовый пример</h3>
      <ul>
        <li><strong>This</strong> is my phone <em>(вот этот, рядом)</em>.</li>
        <li><strong>These</strong> are my friends <em>(вот эти, рядом, их несколько)</em>.</li>
        <li><strong>That</strong> is a big house <em>(вон тот, вдалеке)</em>.</li>
        <li><strong>Those</strong> are beautiful mountains <em>(вон те, вдалеке, их несколько)</em>.</li>
      </ul>
    `
  },
  "basic-grammar-2": {
    title: "Предлоги места и указательные местоимения",
    topicIds: ["prepositions-place", "demonstratives"]
  },

  "more-vocab-3": {
    title: "Дом, работа и город",
    topicIds: ["house-furniture", "jobs", "city-places"]
  },

  "more-vocab-4": {
    title: "Здоровье и чувства",
    topicIds: ["body-health", "feelings"]
  },

  "more-vocab-5": {
    title: "Путешествия и сезоны",
    topicIds: ["travel-transport", "weather-seasons"]
  },

  // ============================================================
  //  ЛЕКСИКА (продолжение): семья и одежда
  // ============================================================

  "family": {
    title: "Family",
    questionsFile: "questions_family.js",
    theoryHtml: `
      <p><strong>Family</strong> — лексика о семье и родственниках, которая нужна почти в любом разговоре о себе.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>parents</strong></td><td>родители</td><td>My <strong>parents</strong> live in London.</td></tr>
          <tr><td><strong>siblings</strong></td><td>братья и сёстры</td><td>I have two <strong>siblings</strong>.</td></tr>
          <tr><td><strong>grandparents</strong></td><td>бабушка и дедушка</td><td>My <strong>grandparents</strong> are very kind.</td></tr>
          <tr><td><strong>cousin</strong></td><td>двоюродный брат</td><td>My <strong>cousin</strong> is my age.</td></tr>
          <tr><td><strong>uncle</strong></td><td>дядя</td><td>My <strong>uncle</strong> works as a doctor.</td></tr>
          <tr><td><strong>aunt</strong></td><td>тётя</td><td>My <strong>aunt</strong> lives nearby.</td></tr>
          <tr><td><strong>relatives</strong></td><td>родственники</td><td>All our <strong>relatives</strong> came to the wedding.</td></tr>
          <tr><td><strong>married</strong></td><td>женат</td><td>My parents got <strong>married</strong> twenty years ago.</td></tr>
          <tr><td><strong>single</strong></td><td>холост</td><td>He is still <strong>single</strong>, not married.</td></tr>
          <tr><td><strong>brother</strong></td><td>брат</td><td>This is my younger <strong>brother</strong>.</td></tr>
          <tr><td><strong>sister</strong></td><td>сестра</td><td>He has a twin <strong>sister</strong>.</td></tr>
          <tr><td><strong>mother</strong></td><td>мама</td><td>I take after my <strong>mother</strong>.</td></tr>
          <tr><td><strong>father</strong></td><td>папа</td><td>Is your <strong>father</strong> at home?</td></tr>
          <tr><td><strong>niece</strong></td><td>племянница</td><td>My brother's daughter is my <strong>niece</strong>.</td></tr>
          <tr><td><strong>nephew</strong></td><td>племянник</td><td>My brother's son is my <strong>nephew</strong>.</td></tr>
          <tr><td><strong>grandmother</strong></td><td>бабушка</td><td>My <strong>grandmother</strong> makes delicious apple pie.</td></tr>
          <tr><td><strong>grandfather</strong></td><td>дедушка</td><td>My <strong>grandfather</strong> tells funny stories.</td></tr>
          <tr><td><strong>grandson</strong></td><td>внук</td><td>My grandmother has one <strong>grandson</strong>.</td></tr>
          <tr><td><strong>granddaughter</strong></td><td>внучка</td><td>They have a little <strong>granddaughter</strong>.</td></tr>
          <tr><td><strong>husband</strong></td><td>муж</td><td>Her <strong>husband</strong> is a good cook.</td></tr>
          <tr><td><strong>wife</strong></td><td>жена</td><td>My dad's <strong>wife</strong> is my mother.</td></tr>
          <tr><td><strong>son</strong></td><td>сын</td><td>They have two <strong>sons</strong> and a daughter.</td></tr>
          <tr><td><strong>daughter</strong></td><td>дочь</td><td>She is her only <strong>daughter</strong>.</td></tr>
          <tr><td><strong>child</strong></td><td>ребёнок</td><td>My uncle has three <strong>children</strong>.</td></tr>
          <tr><td><strong>children</strong></td><td>дети</td><td>My uncle has three <strong>children</strong>.</td></tr>
          <tr><td><strong>baby</strong></td><td>младенец</td><td>My <strong>baby</strong> brother is one year old.</td></tr>
          <tr><td><strong>twin</strong></td><td>близнец</td><td>He has a <strong>twin</strong> sister.</td></tr>
          <tr><td><strong>widow</strong></td><td>вдова</td><td>A woman whose husband has died is a <strong>widow</strong>.</td></tr>
          <tr><td><strong>widower</strong></td><td>вдовец</td><td>A man whose wife has died is a <strong>widower</strong>.</td></tr>
          <tr><td><strong>bachelor</strong></td><td>холостяк</td><td>A man who is not married is a <strong>bachelor</strong>.</td></tr>
          <tr><td><strong>wedding</strong></td><td>свадьба</td><td>All our relatives came to the <strong>wedding</strong>.</td></tr>
          <tr><td><strong>marriage</strong></td><td>брак</td><td>They have a happy <strong>marriage</strong>.</td></tr>
          <tr><td><strong>divorced</strong></td><td>разведённый</td><td>His parents are <strong>divorced</strong>.</td></tr>
          <tr><td><strong>stepfather</strong></td><td>отчим</td><td>My <strong>stepfather</strong> is very kind.</td></tr>
          <tr><td><strong>stepmother</strong></td><td>мачеха</td><td>Her <strong>stepmother</strong> cooks well.</td></tr>
          <tr><td><strong>mother-in-law</strong></td><td>свекровь, тёща</td><td>My husband's mother is my <strong>mother-in-law</strong>.</td></tr>
          <tr><td><strong>father-in-law</strong></td><td>свёкор, тесть</td><td>My <strong>father-in-law</strong> is a doctor.</td></tr>
          <tr><td><strong>brother-in-law</strong></td><td>зять, шурин, деверь</td><td>My sister's husband is my <strong>brother-in-law</strong>.</td></tr>
          <tr><td><strong>family</strong></td><td>семья</td><td>I have a big <strong>family</strong>.</td></tr>
          <tr><td><strong>only child</strong></td><td>единственный ребёнок</td><td>I am an <strong>only child</strong>.</td></tr>
          <tr><td><strong>older</strong></td><td>старший (по возрасту)</td><td>My sister is <strong>older</strong> than me.</td></tr>
          <tr><td><strong>younger</strong></td><td>младший (по возрасту)</td><td>This is my <strong>younger</strong> brother.</td></tr>
          <tr><td><strong>youngest</strong></td><td>самый младший</td><td>I'm the <strong>youngest</strong> child. I have two older brothers.</td></tr>
          <tr><td><strong>oldest</strong></td><td>самый старший</td><td>He is the <strong>oldest</strong> of the three brothers.</td></tr>
          <tr><td><strong>relative</strong></td><td>родственник</td><td>Who is your favourite <strong>relative</strong>?</td></tr>
          <tr><td><strong>neighbour</strong></td><td>сосед</td><td>Our <strong>neighbours</strong> are like a second family.</td></tr>
          <tr><td><strong>friend</strong></td><td>друг</td><td>He is my best <strong>friend</strong> and my brother.</td></tr>
          <tr><td><strong>boyfriend</strong></td><td>парень (возлюбленный)</td><td>Her <strong>boyfriend</strong> plays the guitar.</td></tr>
          <tr><td><strong>girlfriend</strong></td><td>девушка (возлюбленная)</td><td>His <strong>girlfriend</strong> is a teacher.</td></tr>
          <tr><td><strong>dad</strong></td><td>папа (разговорное)</td><td>My <strong>dad</strong> drives me to school.</td></tr>
          <tr><td><strong>mum</strong></td><td>мама (разговорное)</td><td>My dad is tall and my <strong>mum</strong> is short.</td></tr>
          <tr><td><strong>grandchild</strong></td><td>внук или внучка</td><td>Each <strong>grandchild</strong> gets a present.</td></tr>
          <tr><td><strong>toddler</strong></td><td>малыш, который учится ходить</td><td>My little sister is only two. She is a <strong>toddler</strong>.</td></tr>
          <tr><td><strong>teenager</strong></td><td>подросток</td><td>My brother is a <strong>teenager</strong>.</td></tr>
          <tr><td><strong>adult</strong></td><td>взрослый</td><td>An <strong>adult</strong> can drive a car.</td></tr>
          <tr><td><strong>generation</strong></td><td>поколение</td><td>Three <strong>generations</strong> live in our house.</td></tr>
          <tr><td><strong>family tree</strong></td><td>семейное древо</td><td>We drew our <strong>family tree</strong> at school.</td></tr>
          <tr><td><strong>take after</strong></td><td>быть похожим на кого-то из родителей</td><td>I <strong>take after</strong> my mother.</td></tr>
          <tr><td><strong>close</strong></td><td>дружный, близкий</td><td>Our family is very <strong>close</strong>, we do everything together.</td></tr>
          <tr><td><strong>countryside</strong></td><td>сельская местность</td><td>My grandparents live in the <strong>countryside</strong>, far from the city.</td></tr>
          <tr><td><strong>daughter-in-law</strong></td><td>невестка</td><td>My son's wife is my <strong>daughter-in-law</strong>.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>How many people are there in your family?</strong> — сколько человек в твоей семье?</li>
        <li><strong>Do you have any brothers or sisters?</strong> — у тебя есть братья или сёстры?</li>
        <li><strong>I take after my mother.</strong> — я похож(а) на маму.</li>
      </ul>
    `
  },
  "clothes": {
    title: "Clothes",
    questionsFile: "questions_clothes.js",
    theoryHtml: `
      <p><strong>Clothes</strong> — лексика об одежде и обуви, которая пригодится при описании внешнего вида и в магазине.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>shirt</strong></td><td>рубашка</td><td>He is wearing a blue <strong>shirt</strong>.</td></tr>
          <tr><td><strong>trousers</strong></td><td>брюки</td><td>These <strong>trousers</strong> are too long.</td></tr>
          <tr><td><strong>dress</strong></td><td>платье</td><td>She bought a new <strong>dress</strong>.</td></tr>
          <tr><td><strong>jacket</strong></td><td>куртка</td><td>Take a <strong>jacket</strong>, it's cold outside.</td></tr>
          <tr><td><strong>shoes</strong></td><td>туфли</td><td>I need new <strong>shoes</strong> for school.</td></tr>
          <tr><td><strong>scarf</strong></td><td>шарф</td><td>She wears a warm <strong>scarf</strong> in winter.</td></tr>
          <tr><td><strong>size</strong></td><td>размер</td><td>What <strong>size</strong> do you wear?</td></tr>
          <tr><td><strong>try on</strong></td><td>примерять</td><td>Can I <strong>try on</strong> this jacket?</td></tr>
          <tr><td><strong>fit</strong></td><td>подходить по размеру</td><td>It <strong>fits</strong> me perfectly.</td></tr>
          <tr><td><strong>jeans</strong></td><td>джинсы</td><td>These <strong>jeans</strong> are too tight.</td></tr>
          <tr><td><strong>hat</strong></td><td>шапка</td><td>Put on your <strong>hat</strong> and gloves.</td></tr>
          <tr><td><strong>socks</strong></td><td>носки</td><td>Take off your wet <strong>socks</strong>.</td></tr>
          <tr><td><strong>coat</strong></td><td>пальто</td><td>I need a warm <strong>coat</strong> for winter.</td></tr>
          <tr><td><strong>skirt</strong></td><td>юбка</td><td>This <strong>skirt</strong> looks great on you.</td></tr>
          <tr><td><strong>sweater</strong></td><td>свитер</td><td>I love this soft <strong>sweater</strong>.</td></tr>
          <tr><td><strong>T-shirt</strong></td><td>футболка</td><td>The <strong>T-shirt</strong> is too small for me.</td></tr>
          <tr><td><strong>shorts</strong></td><td>шорты</td><td>We wear <strong>shorts</strong> in the summer.</td></tr>
          <tr><td><strong>boots</strong></td><td>ботинки, сапоги</td><td>My <strong>boots</strong> are by the door.</td></tr>
          <tr><td><strong>trainers</strong></td><td>кроссовки</td><td>I like your new <strong>trainers</strong>.</td></tr>
          <tr><td><strong>sandals</strong></td><td>сандалии</td><td>These <strong>sandals</strong> are very comfortable.</td></tr>
          <tr><td><strong>gloves</strong></td><td>перчатки</td><td>Put on your hat and <strong>gloves</strong>.</td></tr>
          <tr><td><strong>belt</strong></td><td>ремень</td><td>How much is this black <strong>belt</strong>?</td></tr>
          <tr><td><strong>tie</strong></td><td>галстук</td><td>He wears a suit and a <strong>tie</strong> to work.</td></tr>
          <tr><td><strong>suit</strong></td><td>костюм</td><td>My father wears a <strong>suit</strong> and tie to work.</td></tr>
          <tr><td><strong>uniform</strong></td><td>форма (одежда)</td><td>I don't like wearing a <strong>uniform</strong>.</td></tr>
          <tr><td><strong>pocket</strong></td><td>карман</td><td>He put his phone in his <strong>pocket</strong>.</td></tr>
          <tr><td><strong>button</strong></td><td>пуговица</td><td>A <strong>button</strong> came off my shirt.</td></tr>
          <tr><td><strong>collar</strong></td><td>воротник</td><td>My shirt has a white <strong>collar</strong> and two pockets.</td></tr>
          <tr><td><strong>sleeve</strong></td><td>рукав</td><td>My coat has long <strong>sleeves</strong>, so my arms are warm.</td></tr>
          <tr><td><strong>cap</strong></td><td>кепка</td><td>She wears a <strong>cap</strong> on her head to keep the sun out of her eyes.</td></tr>
          <tr><td><strong>pyjamas</strong></td><td>пижама</td><td>My <strong>pyjamas</strong> are on the bed.</td></tr>
          <tr><td><strong>swimsuit</strong></td><td>купальник</td><td>You wear a <strong>swimsuit</strong> at the swimming pool.</td></tr>
          <tr><td><strong>raincoat</strong></td><td>плащ-дождевик</td><td>Wear a <strong>raincoat</strong> when it rains.</td></tr>
          <tr><td><strong>hoodie</strong></td><td>толстовка с капюшоном</td><td>He is wearing a green <strong>hoodie</strong>.</td></tr>
          <tr><td><strong>slippers</strong></td><td>тапочки</td><td>At home I wear <strong>slippers</strong> on my feet.</td></tr>
          <tr><td><strong>handbag</strong></td><td>сумочка</td><td>She carries her things in a <strong>handbag</strong>.</td></tr>
          <tr><td><strong>glasses</strong></td><td>очки</td><td>He wears <strong>glasses</strong> to read.</td></tr>
          <tr><td><strong>necklace</strong></td><td>ожерелье</td><td>She is wearing a gold <strong>necklace</strong>.</td></tr>
          <tr><td><strong>ring</strong></td><td>кольцо</td><td>She wears a gold <strong>ring</strong>.</td></tr>
          <tr><td><strong>bracelet</strong></td><td>браслет</td><td>He gave her a silver <strong>bracelet</strong>.</td></tr>
          <tr><td><strong>earrings</strong></td><td>серьги</td><td>My mother is wearing her new <strong>earrings</strong>.</td></tr>
          <tr><td><strong>watch</strong></td><td>наручные часы</td><td>He wears a <strong>watch</strong> on his wrist to see the time.</td></tr>
          <tr><td><strong>wallet</strong></td><td>кошелёк</td><td>She keeps her money in a small <strong>wallet</strong>.</td></tr>
          <tr><td><strong>wear</strong></td><td>носить (одежду)</td><td>What size do you <strong>wear</strong>?</td></tr>
          <tr><td><strong>put on</strong></td><td>надевать</td><td><strong>Put on</strong> your hat and gloves.</td></tr>
          <tr><td><strong>take off</strong></td><td>снимать</td><td><strong>Take off</strong> your wet socks.</td></tr>
          <tr><td><strong>comfortable</strong></td><td>удобный</td><td>These shoes are very <strong>comfortable</strong>.</td></tr>
          <tr><td><strong>fashionable</strong></td><td>модный</td><td>I like this dress, it is very <strong>fashionable</strong>.</td></tr>
          <tr><td><strong>tight</strong></td><td>тесный, узкий</td><td>These jeans are too <strong>tight</strong>.</td></tr>
          <tr><td><strong>loose</strong></td><td>свободный, просторный</td><td>Your trousers are <strong>loose</strong>, you need a belt.</td></tr>
          <tr><td><strong>cotton</strong></td><td>хлопок</td><td>T-shirts are usually made of <strong>cotton</strong>.</td></tr>
          <tr><td><strong>leather</strong></td><td>кожа (материал)</td><td>I want a bag made of <strong>leather</strong>.</td></tr>
          <tr><td><strong>silk</strong></td><td>шёлк</td><td>Her dress is made of <strong>silk</strong>.</td></tr>
          <tr><td><strong>clothes</strong></td><td>одежда</td><td>The shop sells cheap <strong>clothes</strong>.</td></tr>
          <tr><td><strong>blouse</strong></td><td>блузка</td><td>She is wearing a short skirt and a <strong>blouse</strong>.</td></tr>
          <tr><td><strong>zip</strong></td><td>молния (на одежде)</td><td>The <strong>zip</strong> on my jacket is broken.</td></tr>
          <tr><td><strong>wool</strong></td><td>шерсть</td><td>This sweater is made of <strong>wool</strong>, so it is very warm.</td></tr>
          <tr><td><strong>sleeves</strong></td><td>рукава</td><td>My coat has long <strong>sleeves</strong>, so my arms are warm.</td></tr>
          <tr><td><strong>wearing</strong></td><td>одетый в</td><td>What are you <strong>wearing</strong> today?</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What are you wearing?</strong> — что на тебе надето?</li>
        <li><strong>Can I try this on?</strong> — можно это примерить?</li>
        <li><strong>It fits me well.</strong> — это мне хорошо подходит (по размеру).</li>
      </ul>
    `
  },
  "family-clothes": {
    title: "Семья и одежда",
    topicIds: ["family", "clothes"]
  },

  // ============================================================
  //  ЛЕКСИКА (продолжение): цвета, числа, части тела
  // ============================================================

  "colours": {
    title: "Colours",
    questionsFile: "questions_colours.js",
    theoryHtml: `
      <p><strong>Colours</strong> — базовая лексика о цветах, которая нужна для описания практически любого предмета.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>red</strong></td><td>красный</td><td>The apple is <strong>red</strong>.</td></tr>
          <tr><td><strong>blue</strong></td><td>синий</td><td>The sky is <strong>blue</strong>.</td></tr>
          <tr><td><strong>green</strong></td><td>зелёный</td><td>Grass is <strong>green</strong>.</td></tr>
          <tr><td><strong>yellow</strong></td><td>жёлтый</td><td>Bananas are <strong>yellow</strong>.</td></tr>
          <tr><td><strong>black</strong></td><td>чёрный</td><td>I need a <strong>black</strong> pen.</td></tr>
          <tr><td><strong>white</strong></td><td>белый</td><td>He painted the wall <strong>white</strong>.</td></tr>
          <tr><td><strong>orange</strong></td><td>оранжевый</td><td>I like the <strong>orange</strong> cat.</td></tr>
          <tr><td><strong>purple</strong></td><td>фиолетовый</td><td>My favourite colour is <strong>purple</strong>.</td></tr>
          <tr><td><strong>pink</strong></td><td>розовый</td><td>This <strong>pink</strong> dress is beautiful.</td></tr>
          <tr><td><strong>brown</strong></td><td>коричневый</td><td>Her eyes are <strong>brown</strong>.</td></tr>
          <tr><td><strong>grey</strong></td><td>серый</td><td>The pencil case is <strong>grey</strong>.</td></tr>
          <tr><td><strong>colour</strong></td><td>цвет</td><td>My favourite <strong>colour</strong> is blue.</td></tr>
          <tr><td><strong>favourite</strong></td><td>любимый</td><td>My <strong>favourite</strong> colour is blue.</td></tr>
          <tr><td><strong>gold</strong></td><td>золотой цвет, золото</td><td>The flag of Germany is black, red and <strong>gold</strong>.</td></tr>
          <tr><td><strong>silver</strong></td><td>серебро, серебряный</td><td>She has a <strong>silver</strong> necklace.</td></tr>
          <tr><td><strong>dark</strong></td><td>тёмный</td><td>He likes <strong>dark</strong> blue shirts.</td></tr>
          <tr><td><strong>light</strong></td><td>светлый (о цвете)</td><td>My room is <strong>light</strong> blue.</td></tr>
          <tr><td><strong>bright</strong></td><td>яркий</td><td>The dress is too <strong>bright</strong> for me.</td></tr>
          <tr><td><strong>pale</strong></td><td>бледный</td><td>Her face is <strong>pale</strong> because she is ill.</td></tr>
          <tr><td><strong>colourful</strong></td><td>разноцветный</td><td>I like <strong>colourful</strong> socks.</td></tr>
          <tr><td><strong>rainbow</strong></td><td>радуга</td><td>A <strong>rainbow</strong> has many colours.</td></tr>
          <tr><td><strong>paint</strong></td><td>краска</td><td>She bought red <strong>paint</strong> for the wall.</td></tr>
          <tr><td><strong>brush</strong></td><td>кисть</td><td>He is painting the wall with a <strong>brush</strong>.</td></tr>
          <tr><td><strong>crayon</strong></td><td>цветной мелок</td><td>Open the box of <strong>crayons</strong> and draw a picture.</td></tr>
          <tr><td><strong>beige</strong></td><td>бежевый</td><td>The wall is <strong>beige</strong> and the door is brown.</td></tr>
          <tr><td><strong>turquoise</strong></td><td>бирюзовый</td><td>The sea is <strong>turquoise</strong> today.</td></tr>
          <tr><td><strong>navy</strong></td><td>тёмно-синий</td><td>He wears a <strong>navy</strong> jacket.</td></tr>
          <tr><td><strong>ginger</strong></td><td>рыжий</td><td>He has <strong>ginger</strong> hair, like a carrot.</td></tr>
          <tr><td><strong>lemon</strong></td><td>лимон</td><td>A <strong>lemon</strong> is yellow.</td></tr>
          <tr><td><strong>tomato</strong></td><td>помидор</td><td>The <strong>tomato</strong> is red and round.</td></tr>
          <tr><td><strong>cherry</strong></td><td>вишня</td><td>A <strong>cherry</strong> is small and red.</td></tr>
          <tr><td><strong>banana</strong></td><td>банан</td><td>The <strong>banana</strong> is yellow.</td></tr>
          <tr><td><strong>snow</strong></td><td>снег</td><td><strong>Snow</strong> is white and cold.</td></tr>
          <tr><td><strong>sky</strong></td><td>небо</td><td>The <strong>sky</strong> is blue today.</td></tr>
          <tr><td><strong>sun</strong></td><td>солнце</td><td>Draw a yellow <strong>sun</strong>.</td></tr>
          <tr><td><strong>grass</strong></td><td>трава</td><td>The sky is blue and the <strong>grass</strong> is green.</td></tr>
          <tr><td><strong>sea</strong></td><td>море</td><td>The <strong>sea</strong> is turquoise today.</td></tr>
          <tr><td><strong>cloud</strong></td><td>облако</td><td>The <strong>clouds</strong> are grey today.</td></tr>
          <tr><td><strong>leaf</strong></td><td>лист</td><td>The <strong>leaves</strong> are red and yellow in autumn.</td></tr>
          <tr><td><strong>rose</strong></td><td>роза</td><td>A red <strong>rose</strong> is a symbol of love.</td></tr>
          <tr><td><strong>chocolate</strong></td><td>шоколад</td><td><strong>Chocolate</strong> is brown.</td></tr>
          <tr><td><strong>mix</strong></td><td>смешивать</td><td><strong>Mix</strong> blue and yellow to get green.</td></tr>
          <tr><td><strong>draw</strong></td><td>рисовать</td><td><strong>Draw</strong> a yellow sun.</td></tr>
          <tr><td><strong>stripe</strong></td><td>полоска</td><td>A tiger has orange and black <strong>stripes</strong>.</td></tr>
          <tr><td><strong>spot</strong></td><td>пятно, пятнышко</td><td>My cat is white with black <strong>spots</strong>.</td></tr>
          <tr><td><strong>shade</strong></td><td>оттенок</td><td>I like this <strong>shade</strong> of blue.</td></tr>
          <tr><td><strong>picture</strong></td><td>картина, рисунок</td><td>He painted a <strong>picture</strong> of a green tree.</td></tr>
          <tr><td><strong>carrot</strong></td><td>морковь</td><td>A <strong>carrot</strong> is orange.</td></tr>
          <tr><td><strong>panda</strong></td><td>панда</td><td>A <strong>panda</strong> is black and white.</td></tr>
          <tr><td><strong>flag</strong></td><td>флаг</td><td>The <strong>flag</strong> is red and white.</td></tr>
          <tr><td><strong>blonde</strong></td><td>светловолосый, блондин</td><td>Her hair is <strong>blonde</strong>.</td></tr>
          <tr><td><strong>metal</strong></td><td>металл</td><td>Silver is a grey and shiny <strong>metal</strong>.</td></tr>
          <tr><td><strong>prefer</strong></td><td>предпочитать</td><td>Which colour do you <strong>prefer</strong>, red or green?</td></tr>
          <tr><td><strong>spots</strong></td><td>пятнышки (мн. ч.)</td><td>My cat is white with black <strong>spots</strong>.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What colour is it?</strong> — какого это цвета?</li>
        <li><strong>What's your favourite colour?</strong> — какой твой любимый цвет?</li>
        <li><strong>It's my favourite colour.</strong> — это мой любимый цвет.</li>
      </ul>
    `
  },
  "numbers": {
    title: "Numbers",
    questionsFile: "questions_numbers.js",
    theoryHtml: `
      <p><strong>Numbers</strong> — числительные, без которых не обойтись в разговоре о возрасте, количестве, времени и ценах.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>one</strong></td><td>один</td><td>Count from <strong>one</strong> to ten.</td></tr>
          <tr><td><strong>two</strong></td><td>два</td><td>I have <strong>two</strong> brothers.</td></tr>
          <tr><td><strong>three</strong></td><td>три</td><td>Two plus <strong>three</strong> is five.</td></tr>
          <tr><td><strong>four</strong></td><td>четыре</td><td>I have <strong>four</strong> cats.</td></tr>
          <tr><td><strong>five</strong></td><td>пять</td><td>We need <strong>five</strong> more minutes.</td></tr>
          <tr><td><strong>six</strong></td><td>шесть</td><td>It is half past <strong>six</strong>.</td></tr>
          <tr><td><strong>seven</strong></td><td>семь</td><td>There are <strong>seven</strong> days in a week.</td></tr>
          <tr><td><strong>eight</strong></td><td>восемь</td><td>The match starts at <strong>eight</strong> o'clock.</td></tr>
          <tr><td><strong>nine</strong></td><td>девять</td><td>It is a quarter to <strong>nine</strong>.</td></tr>
          <tr><td><strong>ten</strong></td><td>десять</td><td>It costs <strong>ten</strong> euros.</td></tr>
          <tr><td><strong>twenty</strong></td><td>двадцать</td><td>Please open page <strong>twenty</strong>.</td></tr>
          <tr><td><strong>first</strong></td><td>первый</td><td>This is my <strong>first</strong> lesson.</td></tr>
          <tr><td><strong>second</strong></td><td>второй</td><td>She finished in <strong>second</strong> place.</td></tr>
          <tr><td><strong>zero</strong></td><td>ноль</td><td>The temperature is <strong>zero</strong> today.</td></tr>
          <tr><td><strong>eleven</strong></td><td>одиннадцать</td><td>He lives at number <strong>eleven</strong>.</td></tr>
          <tr><td><strong>twelve</strong></td><td>двенадцать</td><td>He is <strong>twelve</strong> years old.</td></tr>
          <tr><td><strong>thirteen</strong></td><td>тринадцать</td><td>I am <strong>thirteen</strong> years old.</td></tr>
          <tr><td><strong>fourteen</strong></td><td>четырнадцать</td><td>My sister is <strong>fourteen</strong>.</td></tr>
          <tr><td><strong>fifteen</strong></td><td>пятнадцать</td><td>The bus number is <strong>fifteen</strong>.</td></tr>
          <tr><td><strong>sixteen</strong></td><td>шестнадцать</td><td>My sister is <strong>sixteen</strong>.</td></tr>
          <tr><td><strong>seventeen</strong></td><td>семнадцать</td><td>He is <strong>seventeen</strong> years old.</td></tr>
          <tr><td><strong>eighteen</strong></td><td>восемнадцать</td><td>You can drive at <strong>eighteen</strong>.</td></tr>
          <tr><td><strong>nineteen</strong></td><td>девятнадцать</td><td>The number after <strong>nineteen</strong> is twenty.</td></tr>
          <tr><td><strong>thirty</strong></td><td>тридцать</td><td>There are <strong>thirty</strong> days in April.</td></tr>
          <tr><td><strong>forty</strong></td><td>сорок</td><td>My father is <strong>forty</strong>.</td></tr>
          <tr><td><strong>fifty</strong></td><td>пятьдесят</td><td>There are <strong>fifty</strong> states in the USA.</td></tr>
          <tr><td><strong>sixty</strong></td><td>шестьдесят</td><td>There are <strong>sixty</strong> minutes in an hour.</td></tr>
          <tr><td><strong>seventy</strong></td><td>семьдесят</td><td>My grandmother is <strong>seventy</strong>.</td></tr>
          <tr><td><strong>eighty</strong></td><td>восемьдесят</td><td>My grandmother is <strong>eighty</strong> years old.</td></tr>
          <tr><td><strong>ninety</strong></td><td>девяносто</td><td>The bus costs <strong>ninety</strong> cents.</td></tr>
          <tr><td><strong>hundred</strong></td><td>сто</td><td>I have a <strong>hundred</strong> stickers.</td></tr>
          <tr><td><strong>thousand</strong></td><td>тысяча</td><td>A <strong>thousand</strong> people came to the concert.</td></tr>
          <tr><td><strong>million</strong></td><td>миллион</td><td>One <strong>million</strong> dollars is a lot of money.</td></tr>
          <tr><td><strong>third</strong></td><td>третий</td><td>She finished in <strong>third</strong> place.</td></tr>
          <tr><td><strong>fourth</strong></td><td>четвёртый</td><td>We play on the <strong>fourth</strong> floor.</td></tr>
          <tr><td><strong>fifth</strong></td><td>пятый</td><td>My birthday is on the <strong>fifth</strong> of May.</td></tr>
          <tr><td><strong>sixth</strong></td><td>шестой</td><td>She lives on the <strong>sixth</strong> floor.</td></tr>
          <tr><td><strong>seventh</strong></td><td>седьмой</td><td>July is the <strong>seventh</strong> month.</td></tr>
          <tr><td><strong>eighth</strong></td><td>восьмой</td><td>August is the <strong>eighth</strong> month.</td></tr>
          <tr><td><strong>ninth</strong></td><td>девятый</td><td>September is the <strong>ninth</strong> month.</td></tr>
          <tr><td><strong>tenth</strong></td><td>десятый</td><td>October is the <strong>tenth</strong> month.</td></tr>
          <tr><td><strong>half</strong></td><td>половина</td><td>It is <strong>half</strong> past six.</td></tr>
          <tr><td><strong>quarter</strong></td><td>четверть</td><td>It is a <strong>quarter</strong> to nine.</td></tr>
          <tr><td><strong>twice</strong></td><td>дважды</td><td>I have been there <strong>twice</strong>.</td></tr>
          <tr><td><strong>once</strong></td><td>один раз</td><td>I read this book <strong>once</strong> — only one time.</td></tr>
          <tr><td><strong>dozen</strong></td><td>дюжина</td><td>She bought a <strong>dozen</strong> eggs.</td></tr>
          <tr><td><strong>pair</strong></td><td>пара</td><td>A <strong>pair</strong> is two things that go together, like shoes.</td></tr>
          <tr><td><strong>number</strong></td><td>число, номер</td><td>The bus <strong>number</strong> is fifteen.</td></tr>
          <tr><td><strong>plus</strong></td><td>плюс</td><td>Two <strong>plus</strong> three is five.</td></tr>
          <tr><td><strong>minus</strong></td><td>минус</td><td>Ten <strong>minus</strong> four is six.</td></tr>
          <tr><td><strong>count</strong></td><td>считать</td><td><strong>Count</strong> from one to ten.</td></tr>
          <tr><td><strong>twenty-four</strong></td><td>двадцать четыре</td><td>There are <strong>twenty-four</strong> hours in a day.</td></tr>
          <tr><td><strong>twenty-six</strong></td><td>двадцать шесть</td><td>There are <strong>twenty-six</strong> letters in the English alphabet.</td></tr>
          <tr><td><strong>ninety-nine</strong></td><td>девяносто девять</td><td>The number before one hundred is <strong>ninety-nine</strong>.</td></tr>
          <tr><td><strong>old</strong></td><td>лет, старый</td><td>How <strong>old</strong> are you?</td></tr>
          <tr><td><strong>how many</strong></td><td>сколько (со счётными)</td><td><strong>How many</strong> apples do you have?</td></tr>
        </tbody>
      </table>

      <p><em>Пояснение:</em> Количественные числительные (one, two, three) отвечают на вопрос «сколько?», а порядковые (first, second, third) — на вопрос «который по счёту?».</p>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>How old are you?</strong> — сколько тебе лет?</li>
        <li><strong>What's your phone number?</strong> — какой у тебя номер телефона?</li>
        <li><strong>How many...?</strong> — сколько (штук)...?</li>
      </ul>
    `
  },
  "body-parts": {
    title: "Body Parts",
    questionsFile: "questions_body-parts.js",
    theoryHtml: `
      <p><strong>Body Parts</strong> — лексика о частях тела, которая пригодится у врача, на зарядке и просто в описании внешности.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>head</strong></td><td>голова</td><td>My <strong>head</strong> hurts.</td></tr>
          <tr><td><strong>hand</strong></td><td>рука (кисть)</td><td>Wash your <strong>hands</strong>.</td></tr>
          <tr><td><strong>leg</strong></td><td>нога</td><td>He broke his <strong>leg</strong>.</td></tr>
          <tr><td><strong>eye</strong></td><td>глаз</td><td>Close your <strong>eyes</strong> please.</td></tr>
          <tr><td><strong>ear</strong></td><td>ухо</td><td>I can hear with my <strong>ears</strong>.</td></tr>
          <tr><td><strong>nose</strong></td><td>нос</td><td>Touch your <strong>nose</strong> with your finger.</td></tr>
          <tr><td><strong>mouth</strong></td><td>рот</td><td>Open your <strong>mouth</strong> and say aaa.</td></tr>
          <tr><td><strong>hair</strong></td><td>волосы</td><td>She has long <strong>hair</strong>.</td></tr>
          <tr><td><strong>finger</strong></td><td>палец (руки)</td><td>The baby has tiny <strong>fingers</strong>.</td></tr>
          <tr><td><strong>foot</strong></td><td>ступня</td><td>Stand on one <strong>foot</strong>.</td></tr>
          <tr><td><strong>tooth</strong></td><td>зуб</td><td>I brush my <strong>teeth</strong> twice a day.</td></tr>
          <tr><td><strong>shoulder</strong></td><td>плечо</td><td>He has big strong <strong>shoulders</strong>.</td></tr>
          <tr><td><strong>back</strong></td><td>спина</td><td>I have a pain in my <strong>back</strong>.</td></tr>
          <tr><td><strong>face</strong></td><td>лицо</td><td>Wash your <strong>face</strong> and hands.</td></tr>
          <tr><td><strong>neck</strong></td><td>шея</td><td>My <strong>neck</strong> hurts when I turn my head.</td></tr>
          <tr><td><strong>arm</strong></td><td>рука (от плеча до кисти)</td><td>Stretch your <strong>arms</strong> up high.</td></tr>
          <tr><td><strong>elbow</strong></td><td>локоть</td><td>Put your <strong>elbows</strong> on the table.</td></tr>
          <tr><td><strong>wrist</strong></td><td>запястье</td><td>She hurt her <strong>wrist</strong> playing tennis.</td></tr>
          <tr><td><strong>knee</strong></td><td>колено</td><td>Bend your <strong>knees</strong> and jump.</td></tr>
          <tr><td><strong>ankle</strong></td><td>лодыжка</td><td>I broke my <strong>ankle</strong> yesterday.</td></tr>
          <tr><td><strong>toe</strong></td><td>палец ноги</td><td>He has ten fingers and ten <strong>toes</strong>.</td></tr>
          <tr><td><strong>chin</strong></td><td>подбородок</td><td>He has a scar on his <strong>chin</strong>.</td></tr>
          <tr><td><strong>cheek</strong></td><td>щека</td><td>Her <strong>cheeks</strong> are red from the cold.</td></tr>
          <tr><td><strong>lip</strong></td><td>губа</td><td>She put some lipstick on her <strong>lips</strong>.</td></tr>
          <tr><td><strong>tongue</strong></td><td>язык (часть тела)</td><td>Show me your <strong>tongue</strong> please.</td></tr>
          <tr><td><strong>forehead</strong></td><td>лоб</td><td>He has a small scar on his <strong>forehead</strong>.</td></tr>
          <tr><td><strong>eyebrow</strong></td><td>бровь</td><td>Your <strong>eyebrows</strong> are very thick.</td></tr>
          <tr><td><strong>eyelash</strong></td><td>ресница</td><td>She has long dark <strong>eyelashes</strong>.</td></tr>
          <tr><td><strong>thumb</strong></td><td>большой палец руки</td><td>I have a cut on my <strong>thumb</strong>.</td></tr>
          <tr><td><strong>nail</strong></td><td>ноготь</td><td>Don't bite your <strong>nails</strong>.</td></tr>
          <tr><td><strong>palm</strong></td><td>ладонь</td><td>Your <strong>palm</strong> is the inside of your hand.</td></tr>
          <tr><td><strong>chest</strong></td><td>грудь</td><td>Your heart is in your <strong>chest</strong>.</td></tr>
          <tr><td><strong>stomach</strong></td><td>живот</td><td>My <strong>stomach</strong> hurts after dinner.</td></tr>
          <tr><td><strong>waist</strong></td><td>талия</td><td>A belt goes around your <strong>waist</strong>.</td></tr>
          <tr><td><strong>skin</strong></td><td>кожа</td><td>She has soft <strong>skin</strong>.</td></tr>
          <tr><td><strong>bone</strong></td><td>кость</td><td>He broke a <strong>bone</strong> in his arm.</td></tr>
          <tr><td><strong>muscle</strong></td><td>мышца</td><td>She has strong <strong>muscles</strong> because she goes to the gym.</td></tr>
          <tr><td><strong>heart</strong></td><td>сердце</td><td>A doctor listens to your <strong>heart</strong>.</td></tr>
          <tr><td><strong>brain</strong></td><td>мозг</td><td>I use my <strong>brain</strong> to think.</td></tr>
          <tr><td><strong>blood</strong></td><td>кровь</td><td>Your heart pumps <strong>blood</strong> around the body.</td></tr>
          <tr><td><strong>throat</strong></td><td>горло</td><td>Do you have a sore <strong>throat</strong>?</td></tr>
          <tr><td><strong>lungs</strong></td><td>лёгкие</td><td>We breathe with our <strong>lungs</strong>.</td></tr>
          <tr><td><strong>beard</strong></td><td>борода</td><td>My grandfather has a long <strong>beard</strong>.</td></tr>
          <tr><td><strong>moustache</strong></td><td>усы</td><td>A man with a <strong>moustache</strong> has hair above his lip.</td></tr>
          <tr><td><strong>heel</strong></td><td>пятка</td><td>The <strong>heel</strong> is the back part of your foot.</td></tr>
          <tr><td><strong>thigh</strong></td><td>бедро</td><td>The <strong>thigh</strong> is the part of your leg above the knee.</td></tr>
          <tr><td><strong>fist</strong></td><td>кулак</td><td>He clenched his <strong>fist</strong> in anger.</td></tr>
          <tr><td><strong>ribs</strong></td><td>рёбра</td><td>He hurt his <strong>ribs</strong> when he fell.</td></tr>
          <tr><td><strong>spine</strong></td><td>позвоночник</td><td>The <strong>spine</strong> is the long bone in your back.</td></tr>
          <tr><td><strong>jaw</strong></td><td>челюсть</td><td>My <strong>jaw</strong> hurts after the dentist.</td></tr>
          <tr><td><strong>teeth</strong></td><td>зубы</td><td>Brush your <strong>teeth</strong> twice a day.</td></tr>
          <tr><td><strong>eyelid</strong></td><td>веко</td><td>A small fly sat on his <strong>eyelid</strong>.</td></tr>
          <tr><td><strong>nostril</strong></td><td>ноздря</td><td>A baby has a tiny <strong>nostril</strong>.</td></tr>
          <tr><td><strong>sole</strong></td><td>подошва</td><td>There is a hole in the <strong>sole</strong> of my shoe.</td></tr>
          <tr><td><strong>armpit</strong></td><td>подмышка</td><td>He held the book under his <strong>armpit</strong>.</td></tr>
          <tr><td><strong>bald</strong></td><td>лысый</td><td>He has no hair on his head, he is <strong>bald</strong>.</td></tr>
          <tr><td><strong>feet</strong></td><td>ступни (мн. ч.)</td><td>Stand on one <strong>foot</strong>.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>My ... hurts.</strong> — у меня болит ...</li>
        <li><strong>Open/close your eyes.</strong> — открой/закрой глаза.</li>
        <li><strong>Touch your toes.</strong> — дотронься до пальцев ног.</li>
      </ul>
    `
  },
  "more-vocab": {
    title: "Цвета, числа и части тела",
    topicIds: ["colours", "numbers", "body-parts"]
  },

  // ============================================================
  //  ЛЕКСИКА (продолжение): погода, школа, календарь
  // ============================================================

  "weather": {
    title: "Weather",
    questionsFile: "questions_weather.js",
    theoryHtml: `
      <p><strong>Weather</strong> — лексика о погоде, без которой не обходится ни один small talk на английском.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>sunny</strong></td><td>солнечно</td><td>It's <strong>sunny</strong> today.</td></tr>
          <tr><td><strong>rainy</strong></td><td>дождливо</td><td>Take an umbrella, it's <strong>rainy</strong>.</td></tr>
          <tr><td><strong>cloudy</strong></td><td>облачно</td><td>The sky is <strong>cloudy</strong>.</td></tr>
          <tr><td><strong>windy</strong></td><td>ветрено</td><td>Hold onto your hat, it's <strong>windy</strong>!</td></tr>
          <tr><td><strong>snowy</strong></td><td>снежно</td><td>I love <strong>snowy</strong> winters.</td></tr>
          <tr><td><strong>hot</strong></td><td>жарко</td><td>It is <strong>hot</strong> in summer.</td></tr>
          <tr><td><strong>cold</strong></td><td>холодно</td><td>Is it <strong>cold</strong> outside?</td></tr>
          <tr><td><strong>warm</strong></td><td>тепло</td><td>It is not <strong>warm</strong> enough.</td></tr>
          <tr><td><strong>cool</strong></td><td>прохладно</td><td>It is <strong>cool</strong> in the evening.</td></tr>
          <tr><td><strong>storm</strong></td><td>шторм, буря</td><td>There is a <strong>storm</strong> coming.</td></tr>
          <tr><td><strong>weather</strong></td><td>погода</td><td>The <strong>weather</strong> is changing.</td></tr>
          <tr><td><strong>forecast</strong></td><td>прогноз</td><td>The weather <strong>forecast</strong> is wrong.</td></tr>
          <tr><td><strong>degree</strong></td><td>градус</td><td>The temperature is ten <strong>degrees</strong>.</td></tr>
          <tr><td><strong>foggy</strong></td><td>туманно</td><td>It is <strong>foggy</strong> this morning.</td></tr>
          <tr><td><strong>rain</strong></td><td>дождь</td><td>It is <strong>raining</strong> now.</td></tr>
          <tr><td><strong>snow</strong></td><td>снег</td><td>The <strong>snow</strong> is deep.</td></tr>
          <tr><td><strong>wind</strong></td><td>ветер</td><td>The <strong>wind</strong> is very strong.</td></tr>
          <tr><td><strong>cloud</strong></td><td>облако</td><td>There are no <strong>clouds</strong> in the sky.</td></tr>
          <tr><td><strong>sun</strong></td><td>солнце</td><td>The <strong>sun</strong> is shining.</td></tr>
          <tr><td><strong>thunder</strong></td><td>гром</td><td>There was <strong>thunder</strong> and lightning.</td></tr>
          <tr><td><strong>lightning</strong></td><td>молния (в небе)</td><td>There was thunder and <strong>lightning</strong>.</td></tr>
          <tr><td><strong>rainbow</strong></td><td>радуга</td><td>Look at the <strong>rainbow</strong>.</td></tr>
          <tr><td><strong>puddle</strong></td><td>лужа</td><td>Don't step in the <strong>puddle</strong>!</td></tr>
          <tr><td><strong>flood</strong></td><td>наводнение</td><td>Heavy rain caused a <strong>flood</strong> in the city.</td></tr>
          <tr><td><strong>drought</strong></td><td>засуха</td><td>There was no rain for months. It was a <strong>drought</strong>.</td></tr>
          <tr><td><strong>hail</strong></td><td>град</td><td>The <strong>hail</strong> broke the window.</td></tr>
          <tr><td><strong>ice</strong></td><td>лёд</td><td>The lake is covered with <strong>ice</strong>.</td></tr>
          <tr><td><strong>frost</strong></td><td>мороз, иней</td><td>There is <strong>frost</strong> on the grass.</td></tr>
          <tr><td><strong>freezing</strong></td><td>очень холодно</td><td>It is <strong>freezing</strong> outside.</td></tr>
          <tr><td><strong>humid</strong></td><td>влажный</td><td>It is very <strong>humid</strong> today.</td></tr>
          <tr><td><strong>dry</strong></td><td>сухой</td><td>The air is very <strong>dry</strong> in the desert.</td></tr>
          <tr><td><strong>wet</strong></td><td>мокрый</td><td>My clothes are <strong>wet</strong> from the rain.</td></tr>
          <tr><td><strong>mild</strong></td><td>мягкий (о климате)</td><td>The winter is <strong>mild</strong> here.</td></tr>
          <tr><td><strong>breeze</strong></td><td>лёгкий ветерок</td><td>A light <strong>breeze</strong> is blowing, it's pleasant.</td></tr>
          <tr><td><strong>thunderstorm</strong></td><td>гроза</td><td>We stayed home during the <strong>thunderstorm</strong>.</td></tr>
          <tr><td><strong>temperature</strong></td><td>температура</td><td>The <strong>temperature</strong> is ten degrees.</td></tr>
          <tr><td><strong>umbrella</strong></td><td>зонт</td><td>I forgot my <strong>umbrella</strong>.</td></tr>
          <tr><td><strong>raindrop</strong></td><td>капля дождя</td><td>A <strong>raindrop</strong> fell on my nose.</td></tr>
          <tr><td><strong>snowflake</strong></td><td>снежинка</td><td>Every <strong>snowflake</strong> is different.</td></tr>
          <tr><td><strong>snowman</strong></td><td>снеговик</td><td>We made a <strong>snowman</strong>.</td></tr>
          <tr><td><strong>sunshine</strong></td><td>солнечный свет</td><td>We enjoyed the <strong>sunshine</strong> on the beach.</td></tr>
          <tr><td><strong>sunglasses</strong></td><td>солнцезащитные очки</td><td>It is sunny today. Take your <strong>sunglasses</strong>.</td></tr>
          <tr><td><strong>sunscreen</strong></td><td>солнцезащитный крем</td><td>Put on <strong>sunscreen</strong> to protect your skin.</td></tr>
          <tr><td><strong>overcast</strong></td><td>пасмурный</td><td>It is <strong>overcast</strong> today.</td></tr>
          <tr><td><strong>clear</strong></td><td>ясный</td><td>There are no clouds. The sky is <strong>clear</strong>.</td></tr>
          <tr><td><strong>shower</strong></td><td>кратковременный дождь</td><td>There will be a <strong>shower</strong> this afternoon.</td></tr>
          <tr><td><strong>heatwave</strong></td><td>волна жары</td><td>The <strong>heatwave</strong> lasts a week.</td></tr>
          <tr><td><strong>climate</strong></td><td>климат</td><td>The <strong>climate</strong> here is warm.</td></tr>
          <tr><td><strong>season</strong></td><td>время года</td><td>Summer is my favourite <strong>season</strong>.</td></tr>
          <tr><td><strong>weather forecast</strong></td><td>прогноз погоды (два слова)</td><td>The <strong>weather forecast</strong> is wrong.</td></tr>
          <tr><td><strong>icy</strong></td><td>ледяной, скользкий</td><td>Walk carefully! The road is <strong>icy</strong>.</td></tr>
          <tr><td><strong>terrible</strong></td><td>ужасный</td><td>The weather was <strong>terrible</strong> last week.</td></tr>
          <tr><td><strong>lovely</strong></td><td>прекрасный</td><td>It's a <strong>lovely</strong> day.</td></tr>
          <tr><td><strong>great</strong></td><td>отличный</td><td>We had <strong>great</strong> weather on holiday.</td></tr>
          <tr><td><strong>to rain</strong></td><td>идти (о дожде)</td><td>It is <strong>raining</strong> now.</td></tr>
          <tr><td><strong>to snow</strong></td><td>идти (о снеге)</td><td>The <strong>snow</strong> is deep.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What's the weather like today?</strong> — какая сегодня погода?</li>
        <li><strong>It's ... degrees.</strong> — сейчас ... градусов.</li>
        <li><strong>Take an umbrella, it's raining.</strong> — возьми зонт, идёт дождь.</li>
      </ul>
    `
  },
  "school": {
    title: "School",
    questionsFile: "questions_school.js",
    theoryHtml: `
      <p><strong>School</strong> — лексика о школе: уроках, предметах и школьных принадлежностях.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>school</strong></td><td>школа</td><td><strong>School</strong> finishes at three.</td></tr>
          <tr><td><strong>teacher</strong></td><td>учитель</td><td>The <strong>teacher</strong> gave us homework.</td></tr>
          <tr><td><strong>pupil</strong></td><td>ученик</td><td>She is a very good <strong>pupil</strong>.</td></tr>
          <tr><td><strong>classroom</strong></td><td>класс (комната)</td><td>The <strong>classroom</strong> is clean and bright.</td></tr>
          <tr><td><strong>lesson</strong></td><td>урок</td><td>We have five <strong>lessons</strong> today.</td></tr>
          <tr><td><strong>homework</strong></td><td>домашнее задание</td><td>I do my <strong>homework</strong> after school.</td></tr>
          <tr><td><strong>textbook</strong></td><td>учебник</td><td>Open your <strong>textbooks</strong> to page ten.</td></tr>
          <tr><td><strong>pen</strong></td><td>ручка</td><td>I write with a <strong>pen</strong>.</td></tr>
          <tr><td><strong>pencil</strong></td><td>карандаш</td><td>I forgot my <strong>pencil</strong> case.</td></tr>
          <tr><td><strong>notebook</strong></td><td>тетрадь</td><td>Where is your <strong>notebook</strong>?</td></tr>
          <tr><td><strong>subject</strong></td><td>предмет</td><td>Maths is my favourite <strong>subject</strong>.</td></tr>
          <tr><td><strong>timetable</strong></td><td>расписание</td><td>Check the <strong>timetable</strong> for tomorrow.</td></tr>
          <tr><td><strong>break</strong></td><td>перемена</td><td>We have a <strong>break</strong> after this lesson.</td></tr>
          <tr><td><strong>student</strong></td><td>студент</td><td>He is the best <strong>student</strong> in our class.</td></tr>
          <tr><td><strong>desk</strong></td><td>парта</td><td>He is sitting at his <strong>desk</strong>.</td></tr>
          <tr><td><strong>board</strong></td><td>доска</td><td>The teacher is writing on the <strong>board</strong>.</td></tr>
          <tr><td><strong>chalk</strong></td><td>мел</td><td>The teacher writes with <strong>chalk</strong>.</td></tr>
          <tr><td><strong>marker</strong></td><td>маркер</td><td>Use a <strong>marker</strong> to write on the board.</td></tr>
          <tr><td><strong>rubber</strong></td><td>ластик</td><td>I erase mistakes with a <strong>rubber</strong>.</td></tr>
          <tr><td><strong>ruler</strong></td><td>линейка</td><td>I draw lines with a <strong>ruler</strong>.</td></tr>
          <tr><td><strong>bag</strong></td><td>портфель</td><td>I have a new school <strong>bag</strong>.</td></tr>
          <tr><td><strong>pencil case</strong></td><td>пенал</td><td>I forgot my <strong>pencil case</strong>.</td></tr>
          <tr><td><strong>sharpener</strong></td><td>точилка</td><td>I need a <strong>sharpener</strong> for my pencil.</td></tr>
          <tr><td><strong>scissors</strong></td><td>ножницы</td><td>Cut the paper with <strong>scissors</strong>.</td></tr>
          <tr><td><strong>glue</strong></td><td>клей</td><td>We use <strong>glue</strong> to make a picture.</td></tr>
          <tr><td><strong>calculator</strong></td><td>калькулятор</td><td>I use a <strong>calculator</strong> to do difficult sums.</td></tr>
          <tr><td><strong>dictionary</strong></td><td>словарь</td><td>A <strong>dictionary</strong> is a book with words and their meanings.</td></tr>
          <tr><td><strong>library</strong></td><td>библиотека</td><td>My school has a big <strong>library</strong>.</td></tr>
          <tr><td><strong>canteen</strong></td><td>столовая</td><td>We have lunch in the <strong>canteen</strong>.</td></tr>
          <tr><td><strong>playground</strong></td><td>школьный двор</td><td>They play football in the <strong>playground</strong>.</td></tr>
          <tr><td><strong>gym</strong></td><td>спортзал</td><td>We have PE in the <strong>gym</strong>.</td></tr>
          <tr><td><strong>headteacher</strong></td><td>директор школы</td><td>The <strong>headteacher</strong> is the person who runs the school.</td></tr>
          <tr><td><strong>exam</strong></td><td>экзамен</td><td>The <strong>exam</strong> is on Friday.</td></tr>
          <tr><td><strong>test</strong></td><td>контрольная работа</td><td>We have a Maths <strong>test</strong> tomorrow.</td></tr>
          <tr><td><strong>mark</strong></td><td>оценка</td><td>She got a good <strong>mark</strong> in Maths.</td></tr>
          <tr><td><strong>mistake</strong></td><td>ошибка</td><td>He made a <strong>mistake</strong> in the test.</td></tr>
          <tr><td><strong>answer</strong></td><td>ответ</td><td>Read the text and <strong>answer</strong> the questions.</td></tr>
          <tr><td><strong>question</strong></td><td>вопрос</td><td>I don't understand this <strong>question</strong>.</td></tr>
          <tr><td><strong>Maths</strong></td><td>математика</td><td>We have a <strong>Maths</strong> test tomorrow.</td></tr>
          <tr><td><strong>History</strong></td><td>история</td><td>We are learning about <strong>history</strong>.</td></tr>
          <tr><td><strong>Geography</strong></td><td>география</td><td>In <strong>Geography</strong> we study maps and countries.</td></tr>
          <tr><td><strong>Biology</strong></td><td>биология</td><td>My favourite subject is <strong>Biology</strong>.</td></tr>
          <tr><td><strong>Chemistry</strong></td><td>химия</td><td>In <strong>Chemistry</strong> we do experiments with substances.</td></tr>
          <tr><td><strong>Physics</strong></td><td>физика</td><td>In <strong>Physics</strong> we learn how the world works, for example gravity.</td></tr>
          <tr><td><strong>Art</strong></td><td>рисование</td><td>I like <strong>Art</strong> and Music.</td></tr>
          <tr><td><strong>Music</strong></td><td>музыка</td><td>I like Art and <strong>Music</strong>.</td></tr>
          <tr><td><strong>Literature</strong></td><td>литература</td><td>In <strong>Literature</strong> we read stories and poems.</td></tr>
          <tr><td><strong>uniform</strong></td><td>школьная форма</td><td>Pupils wear a <strong>uniform</strong> at my school.</td></tr>
          <tr><td><strong>revise</strong></td><td>повторять материал</td><td>I'm going to <strong>revise</strong> for the test tonight.</td></tr>
          <tr><td><strong>absent</strong></td><td>отсутствующий</td><td>Who is <strong>absent</strong> today?</td></tr>
          <tr><td><strong>correct</strong></td><td>исправлять</td><td>Please <strong>correct</strong> your mistakes.</td></tr>
          <tr><td><strong>open</strong></td><td>открывать</td><td><strong>Open</strong> your textbooks please.</td></tr>
          <tr><td><strong>talk</strong></td><td>разговаривать</td><td>Don't <strong>talk</strong> in the lesson. Listen to the teacher!</td></tr>
          <tr><td><strong>listen</strong></td><td>слушать</td><td>Please <strong>listen</strong> to the teacher.</td></tr>
          <tr><td><strong>excuse me</strong></td><td>извините</td><td><strong>Excuse me</strong>, may I come in?</td></tr>
          <tr><td><strong>late</strong></td><td>опоздавший, поздно</td><td>He is <strong>late</strong> for the lesson.</td></tr>
          <tr><td><strong>study</strong></td><td>учиться, изучать</td><td>I <strong>study</strong> hard for my exams.</td></tr>
          <tr><td><strong>pass</strong></td><td>сдать (экзамен)</td><td>She <strong>passed</strong> all her exams.</td></tr>
          <tr><td><strong>fail</strong></td><td>провалить (экзамен)</td><td>He <strong>failed</strong> the test, so he has to take it again.</td></tr>
          <tr><td><strong>hand</strong></td><td>рука</td><td>Raise your <strong>hand</strong> if you know the answer.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What's your favourite subject?</strong> — какой твой любимый предмет?</li>
        <li><strong>Can I borrow a pencil?</strong> — можно одолжить карандаш?</li>
        <li><strong>I forgot my textbook.</strong> — я забыл учебник.</li>
      </ul>
    `
  },
  "calendar": {
    title: "Days, Months & Seasons",
    questionsFile: "questions_calendar.js",
    theoryHtml: `
      <p><strong>Days, Months & Seasons</strong> — дни недели, месяцы и времена года: базовая лексика для разговора о датах и планах.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Monday</strong></td><td>понедельник</td><td>Which day comes after <strong>Monday</strong>?</td></tr>
          <tr><td><strong>Tuesday</strong></td><td>вторник</td><td>We have English on <strong>Tuesday</strong> and Thursday.</td></tr>
          <tr><td><strong>Wednesday</strong></td><td>среда</td><td>Thursday comes after <strong>Wednesday</strong>.</td></tr>
          <tr><td><strong>Thursday</strong></td><td>четверг</td><td>She has a lesson on <strong>Thursday</strong>.</td></tr>
          <tr><td><strong>Friday</strong></td><td>пятница</td><td>My favourite day is <strong>Friday</strong>.</td></tr>
          <tr><td><strong>Saturday</strong></td><td>суббота</td><td>I play football on <strong>Saturdays</strong>.</td></tr>
          <tr><td><strong>Sunday</strong></td><td>воскресенье</td><td>I never work on <strong>Sunday</strong>.</td></tr>
          <tr><td><strong>spring</strong></td><td>весна</td><td><strong>Spring</strong> comes after winter.</td></tr>
          <tr><td><strong>summer</strong></td><td>лето</td><td>It is hot in <strong>summer</strong>.</td></tr>
          <tr><td><strong>autumn</strong></td><td>осень</td><td>Leaves fall in <strong>autumn</strong>.</td></tr>
          <tr><td><strong>winter</strong></td><td>зима</td><td>Spring comes after <strong>winter</strong>.</td></tr>
          <tr><td><strong>month</strong></td><td>месяц</td><td>What <strong>month</strong> is it now?</td></tr>
          <tr><td><strong>year</strong></td><td>год</td><td>The new <strong>year</strong> starts in January.</td></tr>
          <tr><td><strong>January</strong></td><td>январь</td><td>It is cold in <strong>January</strong>.</td></tr>
          <tr><td><strong>February</strong></td><td>февраль</td><td><strong>February</strong> is the shortest month.</td></tr>
          <tr><td><strong>March</strong></td><td>март</td><td>Spring starts in <strong>March</strong>.</td></tr>
          <tr><td><strong>April</strong></td><td>апрель</td><td>My sister's birthday is in <strong>April</strong>.</td></tr>
          <tr><td><strong>May</strong></td><td>май</td><td>He was born on the second of <strong>May</strong>.</td></tr>
          <tr><td><strong>June</strong></td><td>июнь</td><td>School finishes in <strong>June</strong>.</td></tr>
          <tr><td><strong>July</strong></td><td>июль</td><td>We go to the sea in <strong>July</strong>.</td></tr>
          <tr><td><strong>August</strong></td><td>август</td><td>It is hot and sunny in <strong>August</strong>.</td></tr>
          <tr><td><strong>September</strong></td><td>сентябрь</td><td>School starts in <strong>September</strong>.</td></tr>
          <tr><td><strong>October</strong></td><td>октябрь</td><td>I was born in <strong>October</strong>.</td></tr>
          <tr><td><strong>November</strong></td><td>ноябрь</td><td><strong>November</strong> is a cold month.</td></tr>
          <tr><td><strong>December</strong></td><td>декабрь</td><td>It snows in <strong>December</strong>.</td></tr>
          <tr><td><strong>week</strong></td><td>неделя</td><td>The <strong>week</strong> has five school days.</td></tr>
          <tr><td><strong>day</strong></td><td>день</td><td>What <strong>day</strong> is it today?</td></tr>
          <tr><td><strong>weekend</strong></td><td>выходные</td><td>Saturday and Sunday are the <strong>weekend</strong>.</td></tr>
          <tr><td><strong>holiday</strong></td><td>праздник, каникулы</td><td>We have a <strong>holiday</strong> in summer.</td></tr>
          <tr><td><strong>birthday</strong></td><td>день рождения</td><td>My <strong>birthday</strong> is in June.</td></tr>
          <tr><td><strong>date</strong></td><td>дата</td><td>What is today's <strong>date</strong>?</td></tr>
          <tr><td><strong>season</strong></td><td>время года</td><td>What is your favourite <strong>season</strong>?</td></tr>
          <tr><td><strong>today</strong></td><td>сегодня</td><td>What is <strong>today</strong>'s date?</td></tr>
          <tr><td><strong>tomorrow</strong></td><td>завтра</td><td>Today is Thursday, and <strong>tomorrow</strong> is Friday.</td></tr>
          <tr><td><strong>yesterday</strong></td><td>вчера</td><td>Today is Tuesday, so <strong>yesterday</strong> was Monday.</td></tr>
          <tr><td><strong>morning</strong></td><td>утро</td><td>They arrive on Friday <strong>morning</strong>.</td></tr>
          <tr><td><strong>evening</strong></td><td>вечер</td><td>We have dinner in the <strong>evening</strong>.</td></tr>
          <tr><td><strong>night</strong></td><td>ночь</td><td>I go to bed at ten at <strong>night</strong>.</td></tr>
          <tr><td><strong>afternoon</strong></td><td>вторая половина дня</td><td>We have lunch in the <strong>afternoon</strong>.</td></tr>
          <tr><td><strong>weekday</strong></td><td>будний день</td><td>Monday is the first <strong>weekday</strong>.</td></tr>
          <tr><td><strong>calendar</strong></td><td>календарь</td><td>There is a <strong>calendar</strong> on the wall.</td></tr>
          <tr><td><strong>century</strong></td><td>век</td><td>A <strong>century</strong> is a hundred years.</td></tr>
          <tr><td><strong>decade</strong></td><td>десятилетие</td><td>A <strong>decade</strong> is a period of ten years.</td></tr>
          <tr><td><strong>leap year</strong></td><td>високосный год</td><td>February has 29 days in a <strong>leap year</strong>.</td></tr>
          <tr><td><strong>Christmas</strong></td><td>Рождество</td><td><strong>Christmas</strong> is on the twenty-fifth of December.</td></tr>
          <tr><td><strong>New Year</strong></td><td>Новый год</td><td>The <strong>new year</strong> starts in January.</td></tr>
          <tr><td><strong>Easter</strong></td><td>Пасха</td><td><strong>Easter</strong> is in spring.</td></tr>
          <tr><td><strong>midnight</strong></td><td>полночь</td><td>The clock strikes twelve at <strong>midnight</strong>.</td></tr>
          <tr><td><strong>noon</strong></td><td>полдень</td><td>We have lunch at <strong>noon</strong>.</td></tr>
          <tr><td><strong>daily</strong></td><td>ежедневный</td><td>I read the <strong>daily</strong> newspaper.</td></tr>
          <tr><td><strong>monthly</strong></td><td>ежемесячный</td><td>We pay the <strong>monthly</strong> bill.</td></tr>
          <tr><td><strong>twenty-nine</strong></td><td>двадцать девять</td><td>There are <strong>twenty-nine</strong> days in a leap-year February.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What day is it today?</strong> — какой сегодня день?</li>
        <li><strong>What's today's date?</strong> — какое сегодня число?</li>
        <li><strong>My favourite season is ...</strong> — моё любимое время года — ...</li>
      </ul>
    `
  },
  "more-vocab-2": {
    title: "Погода, школа и календарь",
    topicIds: ["weather", "school", "calendar"]
  },

  // ============================================================
  //  ЛЕКСИКА (продолжение): темы подключены в index.html —
  //  блоки <details> в разделе "Лексика", группы more-vocab-3/4/5.
  // ============================================================

  "house-furniture": {
    title: "House & Furniture",
    questionsFile: "questions_house-furniture.js",
    theoryHtml: `
      <p><strong>House & Furniture</strong> — дом, комнаты и мебель: что где стоит и чем мы пользуемся каждый день.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>kitchen</strong></td><td>кухня</td><td>The <strong>kitchen</strong> is very clean.</td></tr>
          <tr><td><strong>bedroom</strong></td><td>спальня</td><td>My <strong>bedroom</strong> is upstairs.</td></tr>
          <tr><td><strong>bathroom</strong></td><td>ванная</td><td>Where is the <strong>bathroom</strong>?</td></tr>
          <tr><td><strong>living room</strong></td><td>гостиная</td><td>We have a cosy <strong>living room</strong>.</td></tr>
          <tr><td><strong>sofa</strong></td><td>диван</td><td>The <strong>sofa</strong> is very comfortable.</td></tr>
          <tr><td><strong>fridge</strong></td><td>холодильник</td><td>The <strong>fridge</strong> is full of food.</td></tr>
          <tr><td><strong>wardrobe</strong></td><td>шкаф для одежды</td><td>I keep my clothes in the <strong>wardrobe</strong>.</td></tr>
          <tr><td><strong>curtains</strong></td><td>шторы</td><td>I like my new <strong>curtains</strong>.</td></tr>
          <tr><td><strong>floor</strong></td><td>пол</td><td>Our house has two <strong>floors</strong>.</td></tr>
          <tr><td><strong>stairs</strong></td><td>лестница</td><td>Go up the <strong>stairs</strong> and turn left.</td></tr>
          <tr><td><strong>table</strong></td><td>стол</td><td>The lamp is on the <strong>table</strong>.</td></tr>
          <tr><td><strong>chair</strong></td><td>стул</td><td>I sit on a <strong>chair</strong> when I eat.</td></tr>
          <tr><td><strong>bed</strong></td><td>кровать</td><td>Please make your <strong>bed</strong>.</td></tr>
          <tr><td><strong>desk</strong></td><td>письменный стол</td><td>I do my homework at my <strong>desk</strong>.</td></tr>
          <tr><td><strong>shelf</strong></td><td>полка</td><td>Put the books on the <strong>shelf</strong>.</td></tr>
          <tr><td><strong>armchair</strong></td><td>кресло</td><td>The cat is sleeping on the <strong>armchair</strong>.</td></tr>
          <tr><td><strong>carpet</strong></td><td>ковёр</td><td>There is a <strong>carpet</strong> on the floor.</td></tr>
          <tr><td><strong>mirror</strong></td><td>зеркало</td><td>There is a <strong>mirror</strong> on the wall.</td></tr>
          <tr><td><strong>lamp</strong></td><td>лампа</td><td>The <strong>lamp</strong> is on the table.</td></tr>
          <tr><td><strong>window</strong></td><td>окно</td><td>Please close the <strong>window</strong>.</td></tr>
          <tr><td><strong>door</strong></td><td>дверь</td><td>The <strong>door</strong> is open.</td></tr>
          <tr><td><strong>wall</strong></td><td>стена</td><td>We painted the <strong>walls</strong> white.</td></tr>
          <tr><td><strong>ceiling</strong></td><td>потолок</td><td>The <strong>ceiling</strong> is the top of a room.</td></tr>
          <tr><td><strong>roof</strong></td><td>крыша</td><td>He is repairing the <strong>roof</strong>.</td></tr>
          <tr><td><strong>garden</strong></td><td>сад</td><td>We have a small <strong>garden</strong>.</td></tr>
          <tr><td><strong>garage</strong></td><td>гараж</td><td>We park the car in the <strong>garage</strong>.</td></tr>
          <tr><td><strong>balcony</strong></td><td>балкон</td><td>Is there a <strong>balcony</strong> in your flat?</td></tr>
          <tr><td><strong>attic</strong></td><td>чердак</td><td>The <strong>attic</strong> is a small room under the roof.</td></tr>
          <tr><td><strong>basement</strong></td><td>подвал</td><td>The <strong>basement</strong> is a room under the house.</td></tr>
          <tr><td><strong>cooker</strong></td><td>плита</td><td>We cook dinner on the <strong>cooker</strong>.</td></tr>
          <tr><td><strong>oven</strong></td><td>духовка</td><td>The <strong>oven</strong> is very hot.</td></tr>
          <tr><td><strong>sink</strong></td><td>раковина</td><td>Wash your hands in the <strong>sink</strong>.</td></tr>
          <tr><td><strong>bath</strong></td><td>ванна</td><td>I take a <strong>bath</strong> in the evening.</td></tr>
          <tr><td><strong>shower</strong></td><td>душ</td><td>He is having a <strong>shower</strong>.</td></tr>
          <tr><td><strong>toilet</strong></td><td>туалет</td><td>The <strong>toilet</strong> is next to the bathroom.</td></tr>
          <tr><td><strong>washing machine</strong></td><td>стиральная машина</td><td>There is a <strong>washing machine</strong> in the bathroom.</td></tr>
          <tr><td><strong>dishwasher</strong></td><td>посудомоечная машина</td><td>Put the plates in the <strong>dishwasher</strong>.</td></tr>
          <tr><td><strong>microwave</strong></td><td>микроволновка</td><td>Heat the soup in the <strong>microwave</strong>.</td></tr>
          <tr><td><strong>cupboard</strong></td><td>шкафчик, буфет</td><td>The plates are in the <strong>cupboard</strong>.</td></tr>
          <tr><td><strong>drawer</strong></td><td>выдвижной ящик</td><td>Put the knives and forks in the <strong>drawer</strong>.</td></tr>
          <tr><td><strong>pillow</strong></td><td>подушка</td><td>My head is on the <strong>pillow</strong>.</td></tr>
          <tr><td><strong>blanket</strong></td><td>одеяло</td><td>I'm cold. Can I have a <strong>blanket</strong>?</td></tr>
          <tr><td><strong>towel</strong></td><td>полотенце</td><td>The <strong>towels</strong> are in the bathroom.</td></tr>
          <tr><td><strong>furniture</strong></td><td>мебель</td><td>We bought new <strong>furniture</strong> for the flat.</td></tr>
          <tr><td><strong>flat</strong></td><td>квартира</td><td>There are three rooms in our <strong>flat</strong>.</td></tr>
          <tr><td><strong>house</strong></td><td>дом</td><td>Our <strong>house</strong> has two floors.</td></tr>
          <tr><td><strong>lift</strong></td><td>лифт</td><td>Use the <strong>lift</strong> to go to the top floor of a high building.</td></tr>
          <tr><td><strong>key</strong></td><td>ключ</td><td>Don't forget your <strong>keys</strong> when you leave home.</td></tr>
          <tr><td><strong>yard</strong></td><td>двор</td><td>The children play in the <strong>yard</strong>.</td></tr>
          <tr><td><strong>fence</strong></td><td>забор</td><td>There is a <strong>fence</strong> around the garden.</td></tr>
          <tr><td><strong>bookcase</strong></td><td>книжный шкаф</td><td>There is a <strong>bookcase</strong> in my room.</td></tr>
          <tr><td><strong>stool</strong></td><td>табурет</td><td>You can sit on the <strong>stool</strong> in the kitchen.</td></tr>
          <tr><td><strong>tap</strong></td><td>кран</td><td>The <strong>tap</strong> in the bathroom is leaking.</td></tr>
          <tr><td><strong>vase</strong></td><td>ваза</td><td>She put the flowers in a <strong>vase</strong>.</td></tr>
          <tr><td><strong>room</strong></td><td>комната</td><td>I love my <strong>room</strong>.</td></tr>
          <tr><td><strong>cosy</strong></td><td>уютный</td><td>We have a <strong>cosy</strong> living room.</td></tr>
          <tr><td><strong>neighbourhood</strong></td><td>район</td><td>We live in a quiet <strong>neighbourhood</strong>.</td></tr>
          <tr><td><strong>make the bed</strong></td><td>застилать кровать</td><td>Please <strong>make the bed</strong> in the morning.</td></tr>
          <tr><td><strong>wash the dishes</strong></td><td>мыть посуду</td><td>Please <strong>wash the dishes</strong>.</td></tr>
          <tr><td><strong>clean</strong></td><td>убирать</td><td>She is <strong>cleaning</strong> the floor.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>Where is the bathroom?</strong> — где ванная?</li>
        <li><strong>There is a sofa in the living room.</strong> — в гостиной есть диван.</li>
        <li><strong>My bedroom is upstairs.</strong> — моя спальня наверху.</li>
      </ul>
    `
  },
  "jobs": {
    title: "Jobs & Professions",
    questionsFile: "questions_jobs.js",
    theoryHtml: `
      <p><strong>Jobs & Professions</strong> — профессии и рабочая лексика: кем работают люди и что говорят о работе.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>engineer</strong></td><td>инженер</td><td>My father is an <strong>engineer</strong>.</td></tr>
          <tr><td><strong>lawyer</strong></td><td>юрист</td><td>She is a <strong>lawyer</strong> in a big company.</td></tr>
          <tr><td><strong>nurse</strong></td><td>медсестра</td><td>She is a <strong>nurse</strong> at a big hospital.</td></tr>
          <tr><td><strong>chef</strong></td><td>шеф-повар</td><td>He is a very good <strong>chef</strong>.</td></tr>
          <tr><td><strong>farmer</strong></td><td>фермер</td><td>The <strong>farmer</strong> works on a farm.</td></tr>
          <tr><td><strong>driver</strong></td><td>водитель</td><td>He works as a <strong>driver</strong>.</td></tr>
          <tr><td><strong>salary</strong></td><td>зарплата</td><td>She earns a good <strong>salary</strong>.</td></tr>
          <tr><td><strong>boss</strong></td><td>начальник</td><td>His <strong>boss</strong> is very kind.</td></tr>
          <tr><td><strong>colleague</strong></td><td>коллега</td><td>My <strong>colleague</strong> is on holiday.</td></tr>
          <tr><td><strong>interview</strong></td><td>собеседование</td><td>He has a job <strong>interview</strong> today.</td></tr>
          <tr><td><strong>doctor</strong></td><td>врач</td><td>My mother is a <strong>doctor</strong>.</td></tr>
          <tr><td><strong>teacher</strong></td><td>учитель</td><td>She wants to be a <strong>teacher</strong>.</td></tr>
          <tr><td><strong>dentist</strong></td><td>стоматолог</td><td>My aunt is a <strong>dentist</strong>.</td></tr>
          <tr><td><strong>pilot</strong></td><td>пилот</td><td>My uncle is a <strong>pilot</strong>.</td></tr>
          <tr><td><strong>police officer</strong></td><td>полицейский</td><td>He is a <strong>police officer</strong>.</td></tr>
          <tr><td><strong>firefighter</strong></td><td>пожарный</td><td>A <strong>firefighter</strong> puts out fires.</td></tr>
          <tr><td><strong>waiter</strong></td><td>официант</td><td>The <strong>waiter</strong> brought our dinner.</td></tr>
          <tr><td><strong>baker</strong></td><td>пекарь</td><td>The <strong>baker</strong> gets up at four in the morning.</td></tr>
          <tr><td><strong>butcher</strong></td><td>мясник</td><td>A <strong>butcher</strong> sells meat in a shop.</td></tr>
          <tr><td><strong>builder</strong></td><td>строитель</td><td>The <strong>builder</strong> is repairing the roof.</td></tr>
          <tr><td><strong>electrician</strong></td><td>электрик</td><td>An <strong>electrician</strong> fixes lights and cables.</td></tr>
          <tr><td><strong>plumber</strong></td><td>сантехник</td><td>A <strong>plumber</strong> fixes pipes and taps.</td></tr>
          <tr><td><strong>mechanic</strong></td><td>автомеханик</td><td>My neighbour is a <strong>mechanic</strong>.</td></tr>
          <tr><td><strong>scientist</strong></td><td>учёный</td><td>I want to be a <strong>scientist</strong>.</td></tr>
          <tr><td><strong>journalist</strong></td><td>журналист</td><td>I'd like to work as a <strong>journalist</strong>.</td></tr>
          <tr><td><strong>artist</strong></td><td>художник</td><td>I dream of becoming an <strong>artist</strong>.</td></tr>
          <tr><td><strong>singer</strong></td><td>певец</td><td>She is a famous <strong>singer</strong>.</td></tr>
          <tr><td><strong>actor</strong></td><td>актёр</td><td>My brother is an <strong>actor</strong>.</td></tr>
          <tr><td><strong>programmer</strong></td><td>программист</td><td>A <strong>programmer</strong> works with computers and writes code.</td></tr>
          <tr><td><strong>accountant</strong></td><td>бухгалтер</td><td>An <strong>accountant</strong> looks after the company's money.</td></tr>
          <tr><td><strong>secretary</strong></td><td>секретарь</td><td>The <strong>secretary</strong> answers the phone.</td></tr>
          <tr><td><strong>manager</strong></td><td>управляющий</td><td>They hired a new <strong>manager</strong>.</td></tr>
          <tr><td><strong>cashier</strong></td><td>кассир</td><td>A <strong>cashier</strong> works at the checkout and takes your money.</td></tr>
          <tr><td><strong>hairdresser</strong></td><td>парикмахер</td><td>My sister works as a <strong>hairdresser</strong>.</td></tr>
          <tr><td><strong>vet</strong></td><td>ветеринар</td><td>I'd like to be a <strong>vet</strong>.</td></tr>
          <tr><td><strong>photographer</strong></td><td>фотограф</td><td>A <strong>photographer</strong> takes photos at weddings.</td></tr>
          <tr><td><strong>architect</strong></td><td>архитектор</td><td>He is an <strong>architect</strong> and designs houses.</td></tr>
          <tr><td><strong>judge</strong></td><td>судья</td><td>A <strong>judge</strong> decides who is guilty in court.</td></tr>
          <tr><td><strong>soldier</strong></td><td>солдат</td><td>He is a <strong>soldier</strong>, he fights in the army.</td></tr>
          <tr><td><strong>sailor</strong></td><td>моряк</td><td>My dad is a <strong>sailor</strong>, he works on a ship.</td></tr>
          <tr><td><strong>postman</strong></td><td>почтальон</td><td>A <strong>postman</strong> delivers letters and parcels.</td></tr>
          <tr><td><strong>cleaner</strong></td><td>уборщик</td><td>The <strong>cleaner</strong> comes every Friday.</td></tr>
          <tr><td><strong>gardener</strong></td><td>садовник</td><td>Our <strong>gardener</strong> plants flowers.</td></tr>
          <tr><td><strong>job</strong></td><td>профессия, работа</td><td>He is looking for a <strong>job</strong>.</td></tr>
          <tr><td><strong>career</strong></td><td>карьера</td><td>She has a successful <strong>career</strong>.</td></tr>
          <tr><td><strong>office</strong></td><td>офис</td><td>They work in the same <strong>office</strong>.</td></tr>
          <tr><td><strong>factory</strong></td><td>завод</td><td>My dad works at a <strong>factory</strong>.</td></tr>
          <tr><td><strong>company</strong></td><td>компания</td><td>She is a lawyer in a big <strong>company</strong>.</td></tr>
          <tr><td><strong>employee</strong></td><td>работник</td><td>Every <strong>employee</strong> gets a holiday.</td></tr>
          <tr><td><strong>hire</strong></td><td>нанимать</td><td>They <strong>hired</strong> a new manager.</td></tr>
          <tr><td><strong>earn</strong></td><td>зарабатывать</td><td>She <strong>earns</strong> a good salary.</td></tr>
          <tr><td><strong>part-time</strong></td><td>неполный рабочий день</td><td>She works <strong>part-time</strong>.</td></tr>
          <tr><td><strong>retire</strong></td><td>уйти на пенсию</td><td>He <strong>retired</strong> last year.</td></tr>
          <tr><td><strong>painter</strong></td><td>художник, маляр</td><td>A <strong>painter</strong> paints pictures.</td></tr>
          <tr><td><strong>shop assistant</strong></td><td>продавец</td><td>She works as a <strong>shop assistant</strong>.</td></tr>
          <tr><td><strong>full-time</strong></td><td>полный рабочий день</td><td>I work from nine to five. It's a <strong>full-time</strong> job.</td></tr>
          <tr><td><strong>candidate</strong></td><td>кандидат</td><td>A <strong>candidate</strong> is a person who is looking for a job.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What do you do?</strong> — кем ты работаешь?</li>
        <li><strong>I work as a nurse.</strong> — я работаю медсестрой.</li>
        <li><strong>She has a job interview today.</strong> — у неё сегодня собеседование.</li>
      </ul>
    `
  },
  "body-health": {
    title: "Body & Health",
    questionsFile: "questions_body-health.js",
    theoryHtml: `
      <p><strong>Body & Health</strong> — здоровье и болезни: жалобы, лекарства и советы врача.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>headache</strong></td><td>головная боль</td><td>I have a terrible <strong>headache</strong>.</td></tr>
          <tr><td><strong>stomach</strong></td><td>живот</td><td>My <strong>stomach</strong> hurts because I ate too much.</td></tr>
          <tr><td><strong>throat</strong></td><td>горло</td><td>I have a sore <strong>throat</strong>.</td></tr>
          <tr><td><strong>back</strong></td><td>спина</td><td>My <strong>back</strong> hurts a lot.</td></tr>
          <tr><td><strong>fever</strong></td><td>жар</td><td>She has a high <strong>fever</strong>.</td></tr>
          <tr><td><strong>cold</strong></td><td>простуда</td><td>I have a bad <strong>cold</strong>.</td></tr>
          <tr><td><strong>medicine</strong></td><td>лекарство</td><td>Take this <strong>medicine</strong> twice a day.</td></tr>
          <tr><td><strong>healthy</strong></td><td>здоровый</td><td>He is <strong>healthy</strong> and strong.</td></tr>
          <tr><td><strong>arm</strong></td><td>рука</td><td>I broke my <strong>arm</strong> yesterday.</td></tr>
          <tr><td><strong>leg</strong></td><td>нога</td><td>He hurt his <strong>leg</strong> playing football.</td></tr>
          <tr><td><strong>toothache</strong></td><td>зубная боль</td><td>He has a <strong>toothache</strong>.</td></tr>
          <tr><td><strong>cough</strong></td><td>кашель</td><td>He has a bad <strong>cough</strong>.</td></tr>
          <tr><td><strong>sneeze</strong></td><td>чихать</td><td>He <strong>sneezes</strong> all the time.</td></tr>
          <tr><td><strong>flu</strong></td><td>грипп</td><td>My little brother has the <strong>flu</strong>.</td></tr>
          <tr><td><strong>pain</strong></td><td>боль</td><td>I can't sleep because of the <strong>pain</strong>.</td></tr>
          <tr><td><strong>ill</strong></td><td>больной</td><td>He is <strong>ill</strong> and stays in bed.</td></tr>
          <tr><td><strong>sick</strong></td><td>тошнит, болен</td><td>I feel <strong>sick</strong>. I think I'm going to be sick.</td></tr>
          <tr><td><strong>hospital</strong></td><td>больница</td><td>The patient is in <strong>hospital</strong>.</td></tr>
          <tr><td><strong>pharmacy</strong></td><td>аптека</td><td>I need to go to the <strong>pharmacy</strong>.</td></tr>
          <tr><td><strong>pill</strong></td><td>таблетка</td><td>Don't forget to take your <strong>pills</strong>.</td></tr>
          <tr><td><strong>injection</strong></td><td>укол</td><td>The nurse gave me an <strong>injection</strong>.</td></tr>
          <tr><td><strong>bandage</strong></td><td>бинт</td><td>She <strong>bandaged</strong> my hand.</td></tr>
          <tr><td><strong>plaster</strong></td><td>пластырь</td><td>Put a <strong>plaster</strong> on the cut.</td></tr>
          <tr><td><strong>thermometer</strong></td><td>градусник</td><td>The doctor measured my temperature with a <strong>thermometer</strong>.</td></tr>
          <tr><td><strong>temperature</strong></td><td>температура</td><td>The nurse is taking my <strong>temperature</strong>.</td></tr>
          <tr><td><strong>appointment</strong></td><td>приём (запись) у врача</td><td>I have an <strong>appointment</strong> at four.</td></tr>
          <tr><td><strong>patient</strong></td><td>пациент</td><td>The <strong>patient</strong> is in hospital.</td></tr>
          <tr><td><strong>ambulance</strong></td><td>скорая помощь</td><td>The <strong>ambulance</strong> arrived quickly.</td></tr>
          <tr><td><strong>bruise</strong></td><td>синяк</td><td>He has a <strong>bruise</strong> on his arm.</td></tr>
          <tr><td><strong>burn</strong></td><td>ожог</td><td>Don't touch the <strong>burn</strong>.</td></tr>
          <tr><td><strong>allergy</strong></td><td>аллергия</td><td>She has an <strong>allergy</strong> to cats.</td></tr>
          <tr><td><strong>vitamin</strong></td><td>витамин</td><td>My grandfather takes <strong>vitamins</strong> every day.</td></tr>
          <tr><td><strong>diet</strong></td><td>диета</td><td>I'm on a <strong>diet</strong>. I eat only healthy food.</td></tr>
          <tr><td><strong>exercise</strong></td><td>физическое упражнение</td><td>It is important to do <strong>exercise</strong>.</td></tr>
          <tr><td><strong>rest</strong></td><td>отдых</td><td><strong>Rest</strong> and drink hot tea.</td></tr>
          <tr><td><strong>recover</strong></td><td>выздоравливать</td><td>It takes a week to <strong>recover</strong> from the flu.</td></tr>
          <tr><td><strong>hurt</strong></td><td>болеть, ушибить</td><td>My back <strong>hurts</strong> a lot.</td></tr>
          <tr><td><strong>bleed</strong></td><td>кровоточить</td><td>I cut my finger and it is <strong>bleeding</strong>.</td></tr>
          <tr><td><strong>dizzy</strong></td><td>испытывающий головокружение</td><td>I feel <strong>dizzy</strong>, the room is spinning.</td></tr>
          <tr><td><strong>weak</strong></td><td>слабый</td><td>After the illness she was very <strong>weak</strong>.</td></tr>
          <tr><td><strong>strong</strong></td><td>сильный</td><td>He is healthy and <strong>strong</strong>.</td></tr>
          <tr><td><strong>fit</strong></td><td>в хорошей форме</td><td>He runs every day to stay <strong>fit</strong>.</td></tr>
          <tr><td><strong>dentist</strong></td><td>стоматолог</td><td>I'm going to the <strong>dentist</strong> tomorrow.</td></tr>
          <tr><td><strong>surgeon</strong></td><td>хирург</td><td>The <strong>surgeon</strong> did the operation yesterday.</td></tr>
          <tr><td><strong>operation</strong></td><td>операция</td><td>My grandfather has an <strong>operation</strong> next week.</td></tr>
          <tr><td><strong>X-ray</strong></td><td>рентген</td><td>The doctor took an <strong>X-ray</strong> of my arm.</td></tr>
          <tr><td><strong>crutches</strong></td><td>костыли</td><td>He walks on <strong>crutches</strong> after the accident.</td></tr>
          <tr><td><strong>wheelchair</strong></td><td>инвалидная коляска</td><td>She uses a <strong>wheelchair</strong>.</td></tr>
          <tr><td><strong>prescription</strong></td><td>рецепт врача</td><td>The doctor wrote me a <strong>prescription</strong>.</td></tr>
          <tr><td><strong>symptom</strong></td><td>симптом</td><td>A cough is a <strong>symptom</strong> of a cold.</td></tr>
          <tr><td><strong>doctor</strong></td><td>врач</td><td>They called a <strong>doctor</strong>.</td></tr>
          <tr><td><strong>allergic</strong></td><td>имеющий аллергию</td><td>She is <strong>allergic</strong> to cats.</td></tr>
          <tr><td><strong>health</strong></td><td>здоровье</td><td>Sleep is very important for <strong>health</strong>.</td></tr>
          <tr><td><strong>walk</strong></td><td>ходить</td><td>My leg hurts. I can't <strong>walk</strong>.</td></tr>
          <tr><td><strong>stay up</strong></td><td>не ложиться спать</td><td>You shouldn't <strong>stay up</strong> so late. Go to bed earlier!</td></tr>
          <tr><td><strong>stay</strong></td><td>оставаться</td><td>He is ill and <strong>stays</strong> in bed.</td></tr>
          <tr><td><strong>matter</strong></td><td>дело, проблема (What's the matter?)</td><td>What's the <strong>matter</strong> with you?</td></tr>
          <tr><td><strong>feel</strong></td><td>чувствовать себя</td><td>I <strong>feel</strong> much better today.</td></tr>
          <tr><td><strong>sore</strong></td><td>больной, воспалённый (о горле)</td><td>I have a <strong>sore</strong> throat.</td></tr>
          <tr><td><strong>runny nose</strong></td><td>насморк</td><td>She has a <strong>runny nose</strong>.</td></tr>
          <tr><td><strong>cover</strong></td><td>закрывать</td><td>You need to <strong>cover</strong> the cut with a bandage.</td></tr>
          <tr><td><strong>tooth</strong></td><td>зуб</td><td>She went to the dentist to have a <strong>tooth</strong> filled.</td></tr>
          <tr><td><strong>water</strong></td><td>вода</td><td>Drink a lot of <strong>water</strong>.</td></tr>
          <tr><td><strong>eat</strong></td><td>есть, питаться</td><td>You should <strong>eat</strong> more vegetables.</td></tr>
          <tr><td><strong>see a doctor</strong></td><td>обратиться к врачу</td><td>You should <strong>see a doctor</strong>.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>I have a headache.</strong> — у меня болит голова.</li>
        <li><strong>You should see a doctor.</strong> — тебе стоит обратиться к врачу.</li>
        <li><strong>Get well soon!</strong> — выздоравливай!</li>
      </ul>
    `
  },
  "city-places": {
    title: "City & Places",
    questionsFile: "questions_city-places.js",
    theoryHtml: `
      <p><strong>City & Places</strong> — места в городе: что где находится и как спросить дорогу.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>street</strong></td><td>улица</td><td>The <strong>street</strong> is full of cars.</td></tr>
          <tr><td><strong>bridge</strong></td><td>мост</td><td>We walk across the <strong>bridge</strong>.</td></tr>
          <tr><td><strong>library</strong></td><td>библиотека</td><td>Where is the <strong>library</strong>?</td></tr>
          <tr><td><strong>hospital</strong></td><td>больница</td><td>The <strong>hospital</strong> is on the right.</td></tr>
          <tr><td><strong>supermarket</strong></td><td>супермаркет</td><td>There is a <strong>supermarket</strong> on the corner.</td></tr>
          <tr><td><strong>museum</strong></td><td>музей</td><td>The <strong>museum</strong> opens at nine.</td></tr>
          <tr><td><strong>bus stop</strong></td><td>автобусная остановка</td><td>My school is near the <strong>bus stop</strong>.</td></tr>
          <tr><td><strong>square</strong></td><td>площадь</td><td>Let's meet in the <strong>square</strong>.</td></tr>
          <tr><td><strong>park</strong></td><td>парк</td><td>The <strong>park</strong> is very quiet.</td></tr>
          <tr><td><strong>bank</strong></td><td>банк</td><td>Where is the nearest <strong>bank</strong>?</td></tr>
          <tr><td><strong>cinema</strong></td><td>кинотеатр</td><td>Let's go to the <strong>cinema</strong> tonight.</td></tr>
          <tr><td><strong>theatre</strong></td><td>театр</td><td>The <strong>theatre</strong> is in the old town.</td></tr>
          <tr><td><strong>restaurant</strong></td><td>ресторан</td><td>The <strong>restaurant</strong> is on the first floor.</td></tr>
          <tr><td><strong>cafe</strong></td><td>кафе</td><td>She works in a small <strong>cafe</strong>.</td></tr>
          <tr><td><strong>school</strong></td><td>школа</td><td>The library is opposite the <strong>school</strong>.</td></tr>
          <tr><td><strong>university</strong></td><td>университет</td><td>Students study at <strong>university</strong>.</td></tr>
          <tr><td><strong>church</strong></td><td>церковь</td><td>The <strong>church</strong> is very old.</td></tr>
          <tr><td><strong>post office</strong></td><td>почта</td><td>Is there a <strong>post office</strong> near here?</td></tr>
          <tr><td><strong>police station</strong></td><td>полицейский участок</td><td>The <strong>police station</strong> is near the bank.</td></tr>
          <tr><td><strong>fire station</strong></td><td>пожарная часть</td><td>Firefighters work at the <strong>fire station</strong>.</td></tr>
          <tr><td><strong>train station</strong></td><td>железнодорожный вокзал</td><td>We take a train at the <strong>train station</strong>.</td></tr>
          <tr><td><strong>airport</strong></td><td>аэропорт</td><td>The bus goes to the <strong>airport</strong>.</td></tr>
          <tr><td><strong>shopping centre</strong></td><td>торговый центр</td><td>She works in a big <strong>shopping centre</strong>.</td></tr>
          <tr><td><strong>market</strong></td><td>рынок</td><td>I live near the <strong>market</strong>.</td></tr>
          <tr><td><strong>bakery</strong></td><td>пекарня</td><td>I buy fresh bread at the <strong>bakery</strong>.</td></tr>
          <tr><td><strong>pharmacy</strong></td><td>аптека</td><td>Where can I find a <strong>pharmacy</strong>?</td></tr>
          <tr><td><strong>hotel</strong></td><td>гостиница</td><td>The <strong>hotel</strong> is next to the station.</td></tr>
          <tr><td><strong>zoo</strong></td><td>зоопарк</td><td>Our city has a big <strong>zoo</strong>.</td></tr>
          <tr><td><strong>stadium</strong></td><td>стадион</td><td>We go to the <strong>stadium</strong> on Saturdays.</td></tr>
          <tr><td><strong>swimming pool</strong></td><td>бассейн</td><td>The <strong>swimming pool</strong> is open every day.</td></tr>
          <tr><td><strong>factory</strong></td><td>завод</td><td>My father works at a <strong>factory</strong>.</td></tr>
          <tr><td><strong>castle</strong></td><td>замок</td><td>Tourists love our old <strong>castle</strong>.</td></tr>
          <tr><td><strong>tower</strong></td><td>башня</td><td>We climbed the old <strong>tower</strong>.</td></tr>
          <tr><td><strong>fountain</strong></td><td>фонтан</td><td>There is a <strong>fountain</strong> in the square.</td></tr>
          <tr><td><strong>statue</strong></td><td>статуя</td><td>There is a <strong>statue</strong> of a famous writer in the square.</td></tr>
          <tr><td><strong>road</strong></td><td>дорога</td><td>Cross the <strong>road</strong> at the crossing.</td></tr>
          <tr><td><strong>pavement</strong></td><td>тротуар</td><td>Walk on the <strong>pavement</strong>, not on the road.</td></tr>
          <tr><td><strong>traffic light</strong></td><td>светофор</td><td>Stop at the red <strong>traffic light</strong>.</td></tr>
          <tr><td><strong>crossing</strong></td><td>пешеходный переход</td><td>Cross the road at the <strong>crossing</strong>.</td></tr>
          <tr><td><strong>corner</strong></td><td>угол</td><td>There is a supermarket on the <strong>corner</strong>.</td></tr>
          <tr><td><strong>building</strong></td><td>здание</td><td>There are tall <strong>buildings</strong> in the city.</td></tr>
          <tr><td><strong>skyscraper</strong></td><td>небоскрёб</td><td>The <strong>skyscraper</strong> is a very tall building.</td></tr>
          <tr><td><strong>village</strong></td><td>деревня</td><td>The <strong>village</strong> is far from the city.</td></tr>
          <tr><td><strong>capital</strong></td><td>столица</td><td>He lives in the <strong>capital</strong>.</td></tr>
          <tr><td><strong>city centre</strong></td><td>центр города</td><td>The cinema is in the <strong>city centre</strong>.</td></tr>
          <tr><td><strong>traffic</strong></td><td>дорожное движение</td><td>Turn right at the <strong>traffic</strong> lights.</td></tr>
          <tr><td><strong>tourist</strong></td><td>турист</td><td><strong>Tourists</strong> love our old castle.</td></tr>
          <tr><td><strong>town hall</strong></td><td>ратуша</td><td>The wedding is at the <strong>town hall</strong>.</td></tr>
          <tr><td><strong>harbour</strong></td><td>гавань</td><td>The ships are in the <strong>harbour</strong>.</td></tr>
          <tr><td><strong>car park</strong></td><td>парковка</td><td>Put your car in the <strong>car park</strong>.</td></tr>
          <tr><td><strong>city</strong></td><td>город</td><td>Our <strong>city</strong> has a big zoo.</td></tr>
          <tr><td><strong>metro</strong></td><td>метро</td><td>Where is the nearest <strong>metro</strong> station?</td></tr>
          <tr><td><strong>crowded</strong></td><td>многолюдный</td><td>It's very <strong>crowded</strong> in the city. There are lots of people.</td></tr>
          <tr><td><strong>left</strong></td><td>налево, левый</td><td>Go straight and turn <strong>left</strong>.</td></tr>
          <tr><td><strong>right</strong></td><td>направо, правый</td><td>The hospital is on the <strong>right</strong>.</td></tr>
          <tr><td><strong>along</strong></td><td>вдоль, по</td><td>Walk <strong>along</strong> this road for two minutes.</td></tr>
          <tr><td><strong>next to</strong></td><td>рядом с</td><td>The museum is <strong>next to</strong> the park.</td></tr>
          <tr><td><strong>opposite</strong></td><td>напротив</td><td>The library is <strong>opposite</strong> the school.</td></tr>
          <tr><td><strong>turning</strong></td><td>поворот</td><td>Take the first <strong>turning</strong> on the left.</td></tr>
          <tr><td><strong>station</strong></td><td>станция, вокзал</td><td>How do I get to the <strong>station</strong>?</td></tr>
          <tr><td><strong>get to</strong></td><td>добраться до</td><td>How do I <strong>get to</strong> the station?</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>Where is the nearest bank?</strong> — где ближайший банк?</li>
        <li><strong>Turn left at the traffic lights.</strong> — поверни налево у светофора.</li>
        <li><strong>How do I get to the station?</strong> — как добраться до вокзала?</li>
      </ul>
    `
  },
  "travel-transport": {
    title: "Travel & Transport",
    questionsFile: "questions_travel-transport.js",
    theoryHtml: `
      <p><strong>Travel & Transport</strong> — путешествия и транспорт: билеты, багаж, аэропорт и вокзал.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>ticket</strong></td><td>билет</td><td>Buy your <strong>tickets</strong> online.</td></tr>
          <tr><td><strong>passport</strong></td><td>паспорт</td><td>Don't forget your <strong>passport</strong>.</td></tr>
          <tr><td><strong>luggage</strong></td><td>багаж</td><td>My <strong>luggage</strong> is lost.</td></tr>
          <tr><td><strong>airport</strong></td><td>аэропорт</td><td>We arrived at the <strong>airport</strong> early.</td></tr>
          <tr><td><strong>platform</strong></td><td>платформа</td><td>The train leaves from <strong>platform</strong> two.</td></tr>
          <tr><td><strong>flight</strong></td><td>рейс</td><td>Our <strong>flight</strong> is at six o'clock.</td></tr>
          <tr><td><strong>journey</strong></td><td>поездка</td><td>It was a long and tiring <strong>journey</strong>.</td></tr>
          <tr><td><strong>hotel</strong></td><td>гостиница</td><td>Did you book a <strong>hotel</strong>?</td></tr>
          <tr><td><strong>train</strong></td><td>поезд</td><td>Our <strong>train</strong> is delayed.</td></tr>
          <tr><td><strong>delay</strong></td><td>задержка</td><td>Our train is <strong>delayed</strong>.</td></tr>
          <tr><td><strong>plane</strong></td><td>самолёт</td><td>The <strong>plane</strong> takes off at noon.</td></tr>
          <tr><td><strong>bus</strong></td><td>автобус</td><td>The <strong>bus</strong> is late again.</td></tr>
          <tr><td><strong>tram</strong></td><td>трамвай</td><td>The <strong>tram</strong> stops in front of my house.</td></tr>
          <tr><td><strong>metro</strong></td><td>метро</td><td>Where is the nearest <strong>metro</strong> station?</td></tr>
          <tr><td><strong>taxi</strong></td><td>такси</td><td>She is waiting for a <strong>taxi</strong>.</td></tr>
          <tr><td><strong>bicycle</strong></td><td>велосипед</td><td>My brother goes to work by <strong>bicycle</strong>.</td></tr>
          <tr><td><strong>ship</strong></td><td>корабль</td><td>The <strong>ship</strong> goes to the island.</td></tr>
          <tr><td><strong>ferry</strong></td><td>паром</td><td>The <strong>ferry</strong> leaves at noon.</td></tr>
          <tr><td><strong>boat</strong></td><td>лодка</td><td>A rowing <strong>boat</strong> is a small boat with oars.</td></tr>
          <tr><td><strong>car</strong></td><td>автомобиль</td><td>We rented a <strong>car</strong> for the weekend.</td></tr>
          <tr><td><strong>motorbike</strong></td><td>мотоцикл</td><td>Always wear a helmet when you ride a <strong>motorbike</strong>.</td></tr>
          <tr><td><strong>helicopter</strong></td><td>вертолёт</td><td>A <strong>helicopter</strong> can take off and land in a small space.</td></tr>
          <tr><td><strong>station</strong></td><td>вокзал, станция</td><td>We walked to the <strong>station</strong>.</td></tr>
          <tr><td><strong>suitcase</strong></td><td>чемодан</td><td>I packed my <strong>suitcase</strong> last night.</td></tr>
          <tr><td><strong>backpack</strong></td><td>рюкзак</td><td>She has a heavy <strong>backpack</strong>.</td></tr>
          <tr><td><strong>map</strong></td><td>карта</td><td>Can you show me the <strong>map</strong>?</td></tr>
          <tr><td><strong>guide</strong></td><td>гид</td><td>The <strong>guide</strong> speaks three languages.</td></tr>
          <tr><td><strong>tourist</strong></td><td>турист</td><td>The <strong>tourists</strong> are visiting the castle.</td></tr>
          <tr><td><strong>passenger</strong></td><td>пассажир</td><td>The pilot welcomed the <strong>passengers</strong>.</td></tr>
          <tr><td><strong>pilot</strong></td><td>лётчик</td><td>The <strong>pilot</strong> welcomed the passengers.</td></tr>
          <tr><td><strong>captain</strong></td><td>капитан</td><td>The person in charge of a ship is the <strong>captain</strong>.</td></tr>
          <tr><td><strong>seat</strong></td><td>место (сиденье)</td><td>Is this <strong>seat</strong> free?</td></tr>
          <tr><td><strong>boarding pass</strong></td><td>посадочный талон</td><td>Each passenger has a seat number on the <strong>boarding pass</strong>.</td></tr>
          <tr><td><strong>customs</strong></td><td>таможня</td><td>The <strong>customs</strong> at the airport checks your bags.</td></tr>
          <tr><td><strong>visa</strong></td><td>виза</td><td>You need a <strong>visa</strong> to enter some countries.</td></tr>
          <tr><td><strong>souvenir</strong></td><td>сувенир</td><td>She bought a <strong>souvenir</strong> for her friend.</td></tr>
          <tr><td><strong>sightseeing</strong></td><td>осмотр достопримечательностей</td><td>We love <strong>sightseeing</strong> — we visit all the famous places.</td></tr>
          <tr><td><strong>trip</strong></td><td>поездка (короткая)</td><td>We took a lot of photos on our <strong>trip</strong>.</td></tr>
          <tr><td><strong>holiday</strong></td><td>отпуск</td><td>We are going on <strong>holiday</strong> next week.</td></tr>
          <tr><td><strong>abroad</strong></td><td>за границей</td><td>They travel <strong>abroad</strong> every summer.</td></tr>
          <tr><td><strong>arrive</strong></td><td>прибывать</td><td>My train <strong>arrives</strong> at midnight.</td></tr>
          <tr><td><strong>depart</strong></td><td>отправляться</td><td>The train <strong>departs</strong> at 9:15 and arrives at 11:40.</td></tr>
          <tr><td><strong>cancel</strong></td><td>отменять</td><td>I'm sorry, the flight is <strong>cancelled</strong> because of the fog.</td></tr>
          <tr><td><strong>reservation</strong></td><td>бронирование</td><td>I have a <strong>reservation</strong> at the hotel.</td></tr>
          <tr><td><strong>timetable</strong></td><td>расписание</td><td>Check the train <strong>timetable</strong>.</td></tr>
          <tr><td><strong>one-way ticket</strong></td><td>билет в один конец</td><td>A <strong>one-way ticket</strong> is only for going there.</td></tr>
          <tr><td><strong>return ticket</strong></td><td>билет туда и обратно</td><td>I want a <strong>return ticket</strong> please.</td></tr>
          <tr><td><strong>check in</strong></td><td>регистрироваться</td><td>He is <strong>checking in</strong> at the airport.</td></tr>
          <tr><td><strong>helmet</strong></td><td>шлем</td><td>Always wear a <strong>helmet</strong> when you ride a motorbike.</td></tr>
          <tr><td><strong>traffic jam</strong></td><td>пробка</td><td>We were late because of a <strong>traffic jam</strong>.</td></tr>
          <tr><td><strong>petrol</strong></td><td>бензин</td><td>The car needs some <strong>petrol</strong>.</td></tr>
          <tr><td><strong>rowing boat</strong></td><td>гребная лодка</td><td>A <strong>rowing boat</strong> is a small boat with oars.</td></tr>
          <tr><td><strong>check out</strong></td><td>выписываться (из отеля)</td><td>We must <strong>check out</strong> of the hotel before noon.</td></tr>
          <tr><td><strong>window seat</strong></td><td>место у окна</td><td>I would like a <strong>window seat</strong>.</td></tr>
          <tr><td><strong>road</strong></td><td>дорога</td><td>The bus stop is across the <strong>road</strong>.</td></tr>
          <tr><td><strong>fast</strong></td><td>быстро</td><td>You mustn't drive too <strong>fast</strong> in the city.</td></tr>
          <tr><td><strong>rent</strong></td><td>арендовать</td><td>We <strong>rented</strong> a car for the weekend.</td></tr>
          <tr><td><strong>travel</strong></td><td>путешествовать</td><td>I like <strong>travelling</strong> by train.</td></tr>
          <tr><td><strong>book</strong></td><td>бронировать</td><td>Did you <strong>book</strong> a hotel?</td></tr>
          <tr><td><strong>driver</strong></td><td>водитель</td><td>The <strong>driver</strong> drives the bus.</td></tr>
          <tr><td><strong>one-way</strong></td><td>в один конец</td><td>A <strong>one-way</strong> ticket is only for going there.</td></tr>
          <tr><td><strong>return</strong></td><td>обратный</td><td>I want a <strong>return</strong> ticket please.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>One return ticket, please.</strong> — один билет туда и обратно, пожалуйста.</li>
        <li><strong>What time does the train leave?</strong> — во сколько отправляется поезд?</li>
        <li><strong>Our flight is delayed.</strong> — наш рейс задерживается.</li>
      </ul>
    `
  },
  "feelings": {
    title: "Feelings & Emotions",
    questionsFile: "questions_feelings.js",
    theoryHtml: `
      <p><strong>Feelings & Emotions</strong> — чувства и эмоции: как рассказать, что ты чувствуешь.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>happy</strong></td><td>счастливый</td><td>I am very <strong>happy</strong> today.</td></tr>
          <tr><td><strong>sad</strong></td><td>грустный</td><td>He looks <strong>sad</strong> today.</td></tr>
          <tr><td><strong>angry</strong></td><td>сердитый</td><td>He is <strong>angry</strong> with his brother.</td></tr>
          <tr><td><strong>tired</strong></td><td>уставший</td><td>Why are you so <strong>tired</strong>?</td></tr>
          <tr><td><strong>nervous</strong></td><td>нервничающий</td><td>Everybody feels <strong>nervous</strong> sometimes.</td></tr>
          <tr><td><strong>excited</strong></td><td>взволнованный</td><td>I am <strong>excited</strong> about the trip.</td></tr>
          <tr><td><strong>bored</strong></td><td>скучающий</td><td>I feel <strong>bored</strong> at home.</td></tr>
          <tr><td><strong>scared</strong></td><td>испуганный</td><td>Are you <strong>scared</strong> of spiders?</td></tr>
          <tr><td><strong>surprised</strong></td><td>удивлённый</td><td>She was <strong>surprised</strong> to see me.</td></tr>
          <tr><td><strong>proud</strong></td><td>гордый</td><td>I am <strong>proud</strong> of you.</td></tr>
          <tr><td><strong>afraid</strong></td><td>боящийся (чего-либо)</td><td>My sister is <strong>afraid</strong> of the dark.</td></tr>
          <tr><td><strong>worried</strong></td><td>обеспокоенный</td><td>I am <strong>worried</strong> about my grandmother.</td></tr>
          <tr><td><strong>lonely</strong></td><td>одинокий</td><td>She feels sad and <strong>lonely</strong>.</td></tr>
          <tr><td><strong>shy</strong></td><td>застенчивый</td><td>He was too <strong>shy</strong> to speak.</td></tr>
          <tr><td><strong>jealous</strong></td><td>ревнивый, завидующий</td><td>She is <strong>jealous</strong> of her friend.</td></tr>
          <tr><td><strong>embarrassed</strong></td><td>смущённый</td><td>She felt <strong>embarrassed</strong> in front of everyone.</td></tr>
          <tr><td><strong>disappointed</strong></td><td>разочарованный</td><td>We were <strong>disappointed</strong> with the result.</td></tr>
          <tr><td><strong>confused</strong></td><td>растерянный</td><td>She is <strong>confused</strong> because everything is new here.</td></tr>
          <tr><td><strong>relaxed</strong></td><td>расслабленный</td><td>I feel calm and <strong>relaxed</strong>.</td></tr>
          <tr><td><strong>stressed</strong></td><td>напряжённый</td><td>He is <strong>stressed</strong> because of work.</td></tr>
          <tr><td><strong>exhausted</strong></td><td>измученный</td><td>He looks <strong>exhausted</strong>, he didn't sleep well.</td></tr>
          <tr><td><strong>cheerful</strong></td><td>жизнерадостный</td><td>She is very <strong>cheerful</strong> in the morning.</td></tr>
          <tr><td><strong>calm</strong></td><td>спокойный</td><td>I feel <strong>calm</strong> and relaxed.</td></tr>
          <tr><td><strong>upset</strong></td><td>расстроенный</td><td>He was <strong>upset</strong> about the news.</td></tr>
          <tr><td><strong>delighted</strong></td><td>в восторге</td><td>He was <strong>delighted</strong> when he heard the good news.</td></tr>
          <tr><td><strong>pleased</strong></td><td>довольный</td><td>I'm <strong>pleased</strong> with my new phone. It is great!</td></tr>
          <tr><td><strong>glad</strong></td><td>рад</td><td>I'm so <strong>glad</strong> to see you.</td></tr>
          <tr><td><strong>hungry</strong></td><td>голодный</td><td>I'm <strong>hungry</strong>, let's have lunch.</td></tr>
          <tr><td><strong>thirsty</strong></td><td>испытывающий жажду</td><td>I'm <strong>thirsty</strong>, can I have some water?</td></tr>
          <tr><td><strong>sleepy</strong></td><td>сонный</td><td>The baby is <strong>sleepy</strong>.</td></tr>
          <tr><td><strong>annoyed</strong></td><td>раздражённый</td><td>She was <strong>annoyed</strong> because he was late.</td></tr>
          <tr><td><strong>shocked</strong></td><td>потрясённый</td><td>I was <strong>shocked</strong> by the news.</td></tr>
          <tr><td><strong>curious</strong></td><td>любопытный</td><td>The children are <strong>curious</strong> about the new toy.</td></tr>
          <tr><td><strong>brave</strong></td><td>смелый</td><td>The firefighter is very <strong>brave</strong>.</td></tr>
          <tr><td><strong>careful</strong></td><td>осторожный</td><td>Be <strong>careful</strong> with the hot soup.</td></tr>
          <tr><td><strong>kind</strong></td><td>добрый</td><td>My teacher is <strong>kind</strong> to everyone.</td></tr>
          <tr><td><strong>mood</strong></td><td>настроение</td><td>He is in a good <strong>mood</strong> today.</td></tr>
          <tr><td><strong>feeling</strong></td><td>чувство</td><td>I have a strange <strong>feeling</strong> about this.</td></tr>
          <tr><td><strong>emotion</strong></td><td>эмоция</td><td>Joy is a happy <strong>emotion</strong>.</td></tr>
          <tr><td><strong>smile</strong></td><td>улыбка</td><td>She has a beautiful <strong>smile</strong>.</td></tr>
          <tr><td><strong>laugh</strong></td><td>смеяться</td><td>He is good at making people <strong>laugh</strong>.</td></tr>
          <tr><td><strong>cry</strong></td><td>плакать</td><td>She <strong>cried</strong> because she was sad.</td></tr>
          <tr><td><strong>shout</strong></td><td>кричать</td><td>He <strong>shouted</strong> because he was angry.</td></tr>
          <tr><td><strong>love</strong></td><td>любовь</td><td>Their <strong>love</strong> is very strong.</td></tr>
          <tr><td><strong>hate</strong></td><td>ненавидеть</td><td>I <strong>hate</strong> waiting in a queue.</td></tr>
          <tr><td><strong>fear</strong></td><td>страх</td><td>He shook with <strong>fear</strong>.</td></tr>
          <tr><td><strong>joy</strong></td><td>радость</td><td>She jumped for <strong>joy</strong>.</td></tr>
          <tr><td><strong>anger</strong></td><td>гнев</td><td>His face was red with <strong>anger</strong>.</td></tr>
          <tr><td><strong>lazy</strong></td><td>ленивый</td><td>My cat is very <strong>lazy</strong>.</td></tr>
          <tr><td><strong>grateful</strong></td><td>благодарный</td><td>I am <strong>grateful</strong> for your help.</td></tr>
          <tr><td><strong>patient</strong></td><td>терпеливый</td><td>A good teacher is <strong>patient</strong>.</td></tr>
          <tr><td><strong>furious</strong></td><td>взбешённый</td><td>He was <strong>furious</strong> about the broken window.</td></tr>
          <tr><td><strong>sorry</strong></td><td>сожалеющий, виноватый</td><td>I am <strong>sorry</strong> that I am late.</td></tr>
          <tr><td><strong>boring</strong></td><td>скучный</td><td>The film was very <strong>boring</strong>.</td></tr>
          <tr><td><strong>interesting</strong></td><td>интересный</td><td>Space is very <strong>interesting</strong>.</td></tr>
          <tr><td><strong>interested</strong></td><td>заинтересованный</td><td>I am <strong>interested</strong> in music.</td></tr>
          <tr><td><strong>exciting</strong></td><td>захватывающий</td><td>It was an <strong>exciting</strong> day.</td></tr>
          <tr><td><strong>scary</strong></td><td>страшный</td><td>The horror film was very <strong>scary</strong>.</td></tr>
          <tr><td><strong>amazing</strong></td><td>удивительный</td><td>The exam results were <strong>amazing</strong>, so I was very happy.</td></tr>
          <tr><td><strong>annoying</strong></td><td>раздражающий</td><td>It's <strong>annoying</strong> to wait for two hours in a queue.</td></tr>
          <tr><td><strong>annoy</strong></td><td>раздражать</td><td>Don't <strong>annoy</strong> me, I'm trying to study.</td></tr>
          <tr><td><strong>feel</strong></td><td>чувствовать</td><td>Everybody <strong>feels</strong> nervous sometimes.</td></tr>
          <tr><td><strong>count</strong></td><td>считать</td><td>When I'm angry, I <strong>count</strong> to ten.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>How do you feel today?</strong> — как ты себя чувствуешь сегодня?</li>
        <li><strong>I'm proud of you.</strong> — я горжусь тобой.</li>
        <li><strong>She looks very tired.</strong> — она выглядит очень уставшей.</li>
      </ul>
    `
  },
  "weather-seasons": {
    title: "Weather & Seasons",
    questionsFile: "questions_weather-seasons.js",
    theoryHtml: `
      <p><strong>Weather & Seasons</strong> — погода и времена года: как описать погоду и что делают в разные сезоны.</p>

      <table class="grammar-table vocab-table">
        <thead>
          <tr><th>Слово</th><th>Перевод</th><th>Пример</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>sunny</strong></td><td>солнечный</td><td>I love <strong>sunny</strong> days.</td></tr>
          <tr><td><strong>cloudy</strong></td><td>облачный</td><td>It is <strong>cloudy</strong> and grey today.</td></tr>
          <tr><td><strong>rainy</strong></td><td>дождливый</td><td>It is windy and <strong>rainy</strong>.</td></tr>
          <tr><td><strong>windy</strong></td><td>ветреный</td><td>It is <strong>windy</strong> and rainy.</td></tr>
          <tr><td><strong>foggy</strong></td><td>туманный</td><td>It is <strong>foggy</strong> in the morning.</td></tr>
          <tr><td><strong>storm</strong></td><td>гроза</td><td>There was a <strong>storm</strong> last night.</td></tr>
          <tr><td><strong>temperature</strong></td><td>температура</td><td>The <strong>temperature</strong> is going down.</td></tr>
          <tr><td><strong>forecast</strong></td><td>прогноз погоды</td><td>The <strong>forecast</strong> says it will rain.</td></tr>
          <tr><td><strong>umbrella</strong></td><td>зонт</td><td>It is raining so I take my <strong>umbrella</strong>.</td></tr>
          <tr><td><strong>freezing</strong></td><td>очень холодный</td><td>It was <strong>freezing</strong> last night.</td></tr>
          <tr><td><strong>spring</strong></td><td>весна</td><td>Flowers grow in <strong>spring</strong>.</td></tr>
          <tr><td><strong>summer</strong></td><td>лето</td><td><strong>Summer</strong> is my favourite season.</td></tr>
          <tr><td><strong>autumn</strong></td><td>осень</td><td>Leaves fall in <strong>autumn</strong>.</td></tr>
          <tr><td><strong>winter</strong></td><td>зима</td><td>It snows in <strong>winter</strong>.</td></tr>
          <tr><td><strong>season</strong></td><td>время года</td><td>Summer is my favourite <strong>season</strong>.</td></tr>
          <tr><td><strong>harvest</strong></td><td>урожай</td><td>Farmers collect the <strong>harvest</strong> in autumn.</td></tr>
          <tr><td><strong>blossom</strong></td><td>цветение</td><td>The trees are covered with white <strong>blossom</strong> in spring.</td></tr>
          <tr><td><strong>snowflake</strong></td><td>снежинка</td><td>Every <strong>snowflake</strong> is different.</td></tr>
          <tr><td><strong>sunrise</strong></td><td>восход</td><td>The <strong>sunrise</strong> is the time when the sun comes up in the morning.</td></tr>
          <tr><td><strong>sunset</strong></td><td>закат</td><td>The <strong>sunset</strong> is when the sun goes down.</td></tr>
          <tr><td><strong>daylight</strong></td><td>дневной свет</td><td>In winter there is less <strong>daylight</strong>.</td></tr>
          <tr><td><strong>shade</strong></td><td>тень</td><td>We sit in the <strong>shade</strong> under the tree.</td></tr>
          <tr><td><strong>heat</strong></td><td>жара (сильная)</td><td>It's cold. Turn on the <strong>heating</strong>.</td></tr>
          <tr><td><strong>chill</strong></td><td>холодок, озноб</td><td>There is a <strong>chill</strong> in the air.</td></tr>
          <tr><td><strong>breeze</strong></td><td>лёгкий ветерок</td><td>A light <strong>breeze</strong> comes from the sea.</td></tr>
          <tr><td><strong>fog</strong></td><td>туман</td><td>Thick <strong>fog</strong> makes it hard to see far.</td></tr>
          <tr><td><strong>mist</strong></td><td>дымка</td><td>There is <strong>mist</strong> over the lake.</td></tr>
          <tr><td><strong>hurricane</strong></td><td>ураган</td><td>The <strong>hurricane</strong> is a very strong tropical storm.</td></tr>
          <tr><td><strong>tornado</strong></td><td>торнадо</td><td>A <strong>tornado</strong> is a violent, rotating column of air.</td></tr>
          <tr><td><strong>frost</strong></td><td>мороз</td><td>In the morning there was <strong>frost</strong> on the grass.</td></tr>
          <tr><td><strong>ice</strong></td><td>лёд</td><td>The pond was covered with <strong>ice</strong>.</td></tr>
          <tr><td><strong>puddle</strong></td><td>лужа</td><td>The child jumps in a <strong>puddle</strong>.</td></tr>
          <tr><td><strong>rainbow</strong></td><td>радуга</td><td>We saw a <strong>rainbow</strong> after the rain.</td></tr>
          <tr><td><strong>thunder</strong></td><td>гром</td><td>I hear <strong>thunder</strong>.</td></tr>
          <tr><td><strong>lightning</strong></td><td>молния</td><td><strong>Lightning</strong> lit up the sky.</td></tr>
          <tr><td><strong>sunscreen</strong></td><td>крем от загара</td><td>Put on <strong>sunscreen</strong> to protect your skin from the sun.</td></tr>
          <tr><td><strong>sunglasses</strong></td><td>солнечные очки</td><td>Wear <strong>sunglasses</strong> in the sun.</td></tr>
          <tr><td><strong>kite</strong></td><td>воздушный змей</td><td>He likes to fly a <strong>kite</strong> on windy days.</td></tr>
          <tr><td><strong>sledge</strong></td><td>санки</td><td>The kids ride a <strong>sledge</strong> down the hill.</td></tr>
          <tr><td><strong>skates</strong></td><td>коньки</td><td>The lake is frozen in winter, so we can <strong>skate</strong>.</td></tr>
          <tr><td><strong>skis</strong></td><td>лыжи</td><td>He puts on his <strong>skis</strong>.</td></tr>
          <tr><td><strong>snowman</strong></td><td>снеговик</td><td>We make a <strong>snowman</strong> when there is snow.</td></tr>
          <tr><td><strong>snowball</strong></td><td>снежок</td><td>The boys throw a <strong>snowball</strong>.</td></tr>
          <tr><td><strong>picnic</strong></td><td>пикник</td><td>We have a <strong>picnic</strong> in spring.</td></tr>
          <tr><td><strong>beach</strong></td><td>пляж</td><td>We are going to the <strong>beach</strong> next week.</td></tr>
          <tr><td><strong>holiday</strong></td><td>каникулы</td><td>Winter <strong>holidays</strong> are great.</td></tr>
          <tr><td><strong>mushroom</strong></td><td>гриб</td><td>Autumn is the best season for <strong>mushrooms</strong>.</td></tr>
          <tr><td><strong>leaf</strong></td><td>лист</td><td><strong>Leaves</strong> fall in autumn.</td></tr>
          <tr><td><strong>bud</strong></td><td>почка (на дереве)</td><td>There is a <strong>bud</strong> on the tree.</td></tr>
          <tr><td><strong>sun</strong></td><td>солнце</td><td>The <strong>sun</strong> rises early in summer.</td></tr>
          <tr><td><strong>wind</strong></td><td>ветер</td><td>The <strong>wind</strong> is so strong that I can't open my umbrella.</td></tr>
          <tr><td><strong>cloud</strong></td><td>облако</td><td>Look at the grey <strong>clouds</strong>! It is going to rain.</td></tr>
          <tr><td><strong>snow</strong></td><td>снег</td><td>It <strong>snows</strong> in winter.</td></tr>
          <tr><td><strong>sunbathe</strong></td><td>загорать</td><td>We lie on the beach and <strong>sunbathe</strong> in summer.</td></tr>
          <tr><td><strong>air conditioning</strong></td><td>кондиционер</td><td>It's so hot that we need <strong>air conditioning</strong>.</td></tr>
          <tr><td><strong>heating</strong></td><td>отопление</td><td>It's cold. Turn on the <strong>heating</strong>.</td></tr>
          <tr><td><strong>frozen</strong></td><td>замёрзший</td><td>They are skating on the <strong>frozen</strong> lake.</td></tr>
          <tr><td><strong>changeable</strong></td><td>переменчивый</td><td>The weather is <strong>changeable</strong> in spring: sunny, then rainy.</td></tr>
          <tr><td><strong>fresh</strong></td><td>свежий</td><td>I love the <strong>fresh</strong> smell of the air after rain.</td></tr>
          <tr><td><strong>strong</strong></td><td>сильный</td><td>The hurricane is a very <strong>strong</strong> tropical storm.</td></tr>
          <tr><td><strong>clear</strong></td><td>ясный</td><td>It was a <strong>clear</strong> night with lots of stars.</td></tr>
          <tr><td><strong>cancel</strong></td><td>отменять</td><td>We'll <strong>cancel</strong> the picnic if it rains.</td></tr>
          <tr><td><strong>hot</strong></td><td>жаркий</td><td>It is very <strong>hot</strong> in July.</td></tr>
          <tr><td><strong>cold</strong></td><td>холодный</td><td>I don't like <strong>cold</strong> weather.</td></tr>
          <tr><td><strong>dry</strong></td><td>сухой</td><td>Summers in Spain are very hot and <strong>dry</strong>.</td></tr>
          <tr><td><strong>warm</strong></td><td>тёплый</td><td>Take a <strong>warm</strong> jacket.</td></tr>
        </tbody>
      </table>

      <hr style="border: none; border-top: 1px solid var(--gray); margin: 16px 0;">

      <h3>Полезные фразы</h3>
      <ul>
        <li><strong>What's the weather like today?</strong> — какая сегодня погода?</li>
        <li><strong>It's too windy for a picnic.</strong> — слишком ветрено для пикника.</li>
        <li><strong>The forecast says it will rain.</strong> — по прогнозу будет дождь.</li>
      </ul>
    `
  }
};
