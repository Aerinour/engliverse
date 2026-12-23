// ============================================================
//  ВОПРОСЫ: Present Simple
// ------------------------------------------------------------
//  Этот файл можно свободно редактировать: добавлять, удалять
//  или менять вопросы. Логика игры (path.html) ничего не знает
//  про конкретные вопросы — она просто читает эти массивы.
//
//  ФОРМАТЫ СТРОК:
//
//  mcData (выбор одного варианта из нескольких):
//    ["Текст вопроса с ___ пропуском", ["вариант1","вариант2","вариант3"], индексПравильного]
//    индексПравильного — это номер правильного варианта в массиве, начиная с 0.
//
//  buildData (собери предложение из слов):
//    [["слово1","слово2","слово3", ...], "Правильное предложение целиком"]
//
//  inputData (впиши ответ текстом):
//    ["Текст вопроса с (подсказкой в скобках)", "правильный ответ"]
//
//  controlData (вопросы для КОНТРОЛЬНОЙ РАБОТЫ — каждый 10-й
//  уровень дорожки). Тут вопросы разных типов лежат в одном
//  списке, поэтому у каждой строки первым элементом стоит тип:
//    ["mc", "текст с ___", ["вар1","вар2","вар3"], индексПравильного]
//    ["build", ["слово1","слово2", ...], "Правильное предложение"]
//    ["input", "текст с (подсказкой)", "правильный ответ"]
//
//  Всего сейчас: 150 обычных вопросов (50+50+50) и 10 контрольных.
//  Можно смело добавлять ещё — дорожка бесконечна и будет
//  просто заново перемешивать и переиспользовать вопросы.
// ============================================================

var mcData = [
  ["I ___ a student.", ["am", "is", "are"], 0],
  ["She ___ coffee every morning.", ["drink", "drinks", "is drink"], 1],
  ["They ___ in a big house near the park.", ["lives", "living", "live"], 2],
  ["My brother ___ like spicy food.", ["doesn't", "don't", "isn't"], 0],
  ["___ you speak English fluently?", ["Does", "Are", "Do"], 2],
  ["He ___ tennis on Sundays.", ["plays", "playes", "play"], 0],
  ["We ___ eat fast food; we prefer healthy meals.", ["doesn't", "don't", "not"], 1],
  ["___ your sister work at a hospital?", ["Do", "Is", "Does"], 2],
  ["The sun ___ in the east.", ["rise", "rises", "rising"], 1],
  ["I ___ early on weekdays.", ["usually wake up", "wake usually up", "wakes usually"], 0],
  ["Mark ___ his teeth twice a day.", ["brush", "brushs", "brushes"], 2],
  ["Cats ___ water.", ["doesn't like", "don't like", "don't likes"], 1],
  ["Where ___ they buy their groceries?", ["do", "does", "are"], 0],
  ["Anna ___ French at university.", ["studys", "study", "studies"], 2],
  ["It ___ very often in this desert.", ["doesn't rain", "doesn't rains", "don't rain"], 0],
  ["What time ___ the train leave?", ["do", "does", "is"], 1],
  ["My parents ___ TV in the evening.", ["watches", "watch", "watchs"], 1],
  ["He ___ late for work.", ["is never", "never is", "does never"], 0],
  ["___ Tom and Jerry live together?", ["Does", "Do", "Are"], 1],
  ["She always ___ her keys at home.", ["forget", "forgets", "forgetes"], 1],
  ["We ___ have a car, so we walk.", ["doesn't", "aren't", "don't"], 2],
  ["___ it cost a lot of money?", ["Does", "Do", "Is"], 0],
  ["The teacher ___ new grammar rules clearly.", ["explain", "explains", "does explain"], 1],
  ["I ___ meat because I am a vegetarian.", ["doesn't eat", "don't eat", "not eat"], 1],
  ["Why ___ you always arrive late?", ["do", "does", "are"], 0],
  ["The baby ___ loudly at night.", ["crys", "cries", "cry"], 1],
  ["They ___ their grandparents every weekend.", ["visits", "visiting", "visit"], 2],
  ["He ___ wash the dishes after dinner.", ["don't", "doesn't", "isn't"], 1],
  ["___ Sarah have a pet cat?", ["Do", "Is", "Does"], 2],
  ["Birds ___ south for the winter.", ["fly", "flies", "flys"], 0],
  ["My dad ___ delicious pasta.", ["cook", "cooks", "is cook"], 1],
  ["I ___ understand this question.", ["don't", "doesn't", "am not"], 0],
  ["When ___ you usually do your homework?", ["do", "does", "are"], 0],
  ["Emily ___ to music while running.", ["listen", "listens", "listents"], 1],
  ["A mechanic ___ cars in a garage.", ["fixes", "fixs", "fix"], 0],
  ["The shops ___ at 9 PM on Fridays.", ["closes", "close", "closing"], 1],
  ["___ your friends like football?", ["Do", "Does", "Are"], 0],
  ["He never ___ his room.", ["clean", "cleans", "is clean"], 1],
  ["I ___ know the answer.", ["not", "doesn't", "don't"], 2],
  ["How often ___ she go to the gym?", ["do", "does", "is"], 1],
  ["Water ___ at 100 degrees Celsius.", ["boil", "boils", "boiling"], 1],
  ["My dog always ___ at strangers.", ["bark", "barks", "barking"], 1],
  ["___ you want some tea?", ["Are", "Does", "Do"], 2],
  ["She ___ wear dresses very often.", ["doesn't", "don't", "not"], 0],
  ["They ___ a lot of books every month.", ["read", "reads", "reading"], 0],
  ["What ___ he do for a living?", ["do", "does", "is"], 1],
  ["The museum ___ on Mondays.", ["don't open", "doesn't open", "isn't open"], 1],
  ["My sister and I ___ best friends.", ["am", "is", "are"], 2],
  ["He ___ carefully when it rains.", ["drive", "drives", "drivs"], 1],
  ["___ it snow in your country?", ["Do", "Does", "Is"], 1]
];

var buildData = [
  [["tea", "drinks", "she", "afternoon", "every"], "She drinks tea every afternoon"],
  [["not", "do", "we", "downtown", "live"], "We do not live downtown"],
  [["he", "play", "does", "guitar", "the", "?"], "Does he play the guitar"],
  [["always", "breakfast", "I", "eat", "8 AM", "at"], "I always eat breakfast at 8 AM"],
  [["work", "they", "on", "don't", "Saturdays"], "They don't work on Saturdays"],
  [["to", "listens", "music", "Tom", "never"], "Tom never listens to music"],
  [["in", "do", "live", "you", "London", "?"], "Do you live in London"],
  [["read", "books", "doesn't", "my", "sister"], "My sister doesn't read books"],
  [["cat", "sleeps", "the", "sofa", "on", "the"], "The cat sleeps on the sofa"],
  [["often", "how", "travel", "you", "do", "?"], "How often do you travel"],
  [["go", "cinema", "to", "we", "the", "sometimes"], "We sometimes go to the cinema"],
  [["swimming", "he", "like", "doesn't"], "He doesn't like swimming"],
  [["they", "English", "speak", "well", "very"], "They speak English very well"],
  [["does", "arrive", "train", "when", "the", "?"], "When does the train arrive"],
  [["work", "by", "goes", "bus", "to", "she"], "She goes to work by bus"],
  [["don't", "coffee", "I", "at", "drink", "night"], "I don't drink coffee at night"],
  [["a", "dog", "have", "does", "Mike", "?"], "Does Mike have a dog"],
  [["lunch", "have", "at", "they", "1 PM"], "They have lunch at 1 PM"],
  [["speak", "French", "doesn't", "he"], "He doesn't speak French"],
  [["you", "why", "late", "are", "always", "?"], "Why are you always late"],
  [["football", "boys", "the", "school", "after", "play"], "The boys play football after school"],
  [["cook", "doesn't", "dinner", "on", "she", "Fridays"], "She doesn't cook dinner on Fridays"],
  [["do", "what", "want", "you", "?"], "What do you want"],
  [["teeth", "brushes", "his", "he", "morning", "every"], "He brushes his teeth every morning"],
  [["live", "parents", "my", "country", "the", "in"], "My parents live in the country"],
  [["water", "cats", "like", "don't"], "Cats don't like water"],
  [["does", "she", "where", "work", "?"], "Where does she work"],
  [["always", "weather", "changes", "the", "spring", "in"], "The weather always changes in spring"],
  [["we", "watch", "don't", "horror", "movies"], "We don't watch horror movies"],
  [["brother", "goes", "bed", "my", "late", "to"], "My brother goes to bed late"],
  [["do", "know", "answer", "the", "you", "?"], "Do you know the answer"],
  [["eat", "vegetables", "children", "usually", "don't"], "Children usually don't eat vegetables"],
  [["piano", "every", "practices", "day", "Anna", "the"], "Anna practices the piano every day"],
  [["it", "snow", "does", "here", "winter", "in", "?"], "Does it snow here in winter"],
  [["supermarket", "at", "shop", "weekends", "we", "the", "at"], "We shop at the supermarket at weekends"],
  [["fast", "very", "drives", "father", "my"], "My father drives very fast"],
  [["you", "do", "weekend", "the", "what", "do", "on", "?"], "What do you do on the weekend"],
  [["apples", "doesn't", "she", "like", "green"], "She doesn't like green apples"],
  [["friends", "my", "play", "games", "computer", "often"], "My friends often play computer games"],
  [["much", "cost", "does", "ticket", "a", "how", "?"], "How much does a ticket cost"],
  [["a", "take", "shower", "I", "morning", "the", "in"], "I take a shower in the morning"],
  [["work", "finish", "doesn't", "5 PM", "at", "he"], "He doesn't finish work at 5 PM"],
  [["teacher", "our", "gives", "homework", "us", "lot", "of", "a"], "Our teacher gives us a lot of homework"],
  [["play", "tennis", "do", "Tuesdays", "on", "they", "?"], "Do they play tennis on Tuesdays"],
  [["in", "sun", "shines", "summer", "the", "brightly", "the"], "The sun shines brightly in the summer"],
  [["doesn't", "phone", "ring", "her", "often", "very"], "Her phone doesn't ring very often"],
  [["understand", "rule", "do", "this", "you", "?"], "Do you understand this rule"],
  [["never", "I", "sugar", "my", "in", "put", "tea"], "I never put sugar in my tea"],
  [["grandmother", "bakes", "cakes", "my", "delicious"], "My grandmother bakes delicious cakes"],
  [["time", "what", "wake", "you", "do", "up", "?"], "What time do you wake up"]
];

var inputData = [
  ["(+) She (work) at a bank in the city center.", "works"],
  ["(-) I (not / drink) green tea.", "don't drink"],
  ["(?) (you / know) the correct answer?", "Do you know"],
  ["(+) He (catch) the bus at 7:30 every morning.", "catches"],
  ["(-) Mark (not / live) with his parents anymore.", "doesn't live"],
  ["(?) Where (she / go) after school?", "does she go"],
  ["(+) The earth (move) around the sun.", "moves"],
  ["(-) We (not / have) classes on Sundays.", "don't have"],
  ["(?) (he / like) classical music?", "Does he like"],
  ["(+) My sister (wash) her hair every two days.", "washes"],
  ["(-) They (not / watch) television very often.", "don't watch"],
  ["(+) Alex (try) to learn five new words every day.", "tries"],
  ["(?) What time (the lesson / start)?", "does the lesson start"],
  ["(-) It (not / snow) in summer here.", "doesn't snow"],
  ["(+) The flight to Madrid (leave) at 10:00 AM.", "leaves"],
  ["(+) He always (carry) a heavy backpack.", "carries"],
  ["(?) (they / play) board games on weekends?", "Do they play"],
  ["(-) My friend (not / speak) Spanish.", "doesn't speak"],
  ["(+) Bees (make) honey.", "make"],
  ["(?) Why (you / wake up) so early on Sundays?", "do you wake up"],
  ["(+) She (teach) English to young children.", "teaches"],
  ["(-) We (not / need) any help with this task.", "don't need"],
  ["(?) (David / do) his homework every evening?", "Does David do"],
  ["(+) He (miss) his family when he travels.", "misses"],
  ["(-) I (not / remember) his phone number.", "don't remember"],
  ["(+) Water (boil) at 100 degrees Celsius.", "boils"],
  ["(?) How often (your father / wash) the car?", "does your father wash"],
  ["(-) She (not / eat) bread or sweets.", "doesn't eat"],
  ["(+) The store (open) at eight o'clock every day.", "opens"],
  ["(?) (you / understand) this rule now?", "Do you understand"],
  ["(+) My mother (cook) dinner for the whole family.", "cooks"],
  ["(-) John (not / play) the piano very well.", "doesn't play"],
  ["(?) (it / rain) a lot in autumn?", "Does it rain"],
  ["(+) Birds (build) nests in the trees.", "build"],
  ["(-) The children (not / sleep) during the day.", "don't sleep"],
  ["(?) When (you / finish) work on Fridays?", "do you finish"],
  ["(+) My uncle (fix) cars in his garage.", "fixes"],
  ["(-) The dog (not / bark) at night.", "doesn't bark"],
  ["(?) (she / visit) her grandmother on weekends?", "Does she visit"],
  ["(+) We (enjoy) walking in the park.", "enjoy"],
  ["(-) He (not / study) on weekends.", "doesn't study"],
  ["(?) What (they / want) for lunch?", "do they want"],
  ["(+) The train (stop) at every station.", "stops"],
  ["(-) My parents (not / travel) by plane.", "don't travel"],
  ["(?) (the supermarket / close) at 10 PM?", "Does the supermarket close"],
  ["(+) I always (agree) with my best friend.", "agree"],
  ["(-) This laptop (not / work) properly.", "doesn't work"],
  ["(?) How (you / spell) your last name?", "do you spell"],
  ["(+) She (dry) her hair with a towel.", "dries"],
  ["(-) We (not / believe) in ghosts.", "don't believe"]
];

var controlData = [
  ["mc", "My father ___ breakfast at 7 every morning.", ["cook", "cooks", "cooking"], 1],
  ["mc", "___ she like tea?", ["Do", "Does", "Is"], 1],
  ["mc", "We ___ have enough time to finish this.", ["doesn't", "don't", "isn't"], 1],
  ["mc", "The Earth ___ around the Sun.", ["move", "moves", "moving"], 1],
  ["build", ["always", "late", "he", "is", "for", "school"], "He is always late for school"],
  ["build", ["not", "like", "I", "horror", "movies", "do"], "I do not like horror movies"],
  ["build", ["work", "does", "she", "where", "?"], "Where does she work"],
  ["input", "(+) The shop (close) at 9 PM.", "closes"],
  ["input", "(-) He (not / eat) meat.", "doesn't eat"],
  ["input", "(?) (you / play) chess?", "Do you play"]
];
