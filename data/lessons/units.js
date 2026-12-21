// Авторские материалы English Space; темы и порядок сверены по Fourth Edition (2015).
const courseUnits = [
  {
    "n": 1,
    "title": "am/is/are",
    "topic": "Глагол to be",
    "rule": "В настоящем времени be связывает человека или предмет с описанием, местом, возрастом или профессией. I → am; he/she/it и один предмет → is; you/we/they и несколько предметов → are. Для отрицания добавляем not; сокращаем I am → I'm, she is → she's, they are → they're, is not → isn't, are not → aren't. С that's, there's, here's употребляется is. Вопросы изучаются в Unit 2.",
    "items": [
      {
        "pre": "I ",
        "correct": "am",
        "wrong": "is",
        "post": " ready for the trip.",
        "ru": "Я готов к поездке.",
        "note": "",
        "why": "I — первое лицо единственного числа; с ним употребляется только am."
      },
      {
        "pre": "My neighbours ",
        "correct": "are",
        "wrong": "is",
        "post": " friendly.",
        "ru": "Мои соседи дружелюбные.",
        "note": "",
        "why": "My neighbours означает нескольких соседей, то есть they; с ними нужна are."
      },
      {
        "pre": "The room ",
        "correct": "is",
        "wrong": "are",
        "post": " bright.",
        "ru": "",
        "note": "",
        "why": "The room — одна комната, поэтому is, а не are."
      },
      {
        "pre": "You ",
        "correct": "are",
        "wrong": "am",
        "post": " early.",
        "ru": "",
        "note": "",
        "why": "You требует are независимо от числа собеседников."
      },
      {
        "pre": "She ",
        "correct": "is not",
        "wrong": "are not",
        "post": " at work.",
        "ru": "",
        "note": "",
        "why": "She требует is; not ставится после него: is not."
      },
      {
        "pre": "The windows ",
        "correct": "are",
        "wrong": "is",
        "post": " clean.",
        "ru": "",
        "note": "",
        "why": "The windows — множественное число, поэтому are."
      },
      {
        "pre": "I ",
        "correct": "am",
        "wrong": "are",
        "post": " a designer.",
        "ru": "",
        "note": "",
        "why": "С I употребляется am."
      },
      {
        "pre": "His phone ",
        "correct": "is",
        "wrong": "are",
        "post": " in the kitchen.",
        "ru": "",
        "note": "",
        "why": "His phone — один предмет, поэтому is."
      },
      {
        "pre": "The students ",
        "correct": "are",
        "wrong": "is",
        "post": " in the hall.",
        "ru": "",
        "note": "",
        "why": "Students — несколько человек, поэтому are."
      },
      {
        "pre": "It ",
        "correct": "is",
        "wrong": "are",
        "post": " hot today.",
        "ru": "",
        "note": "",
        "why": "О погоде говорим It is."
      },
      {
        "pre": "I ",
        "correct": "am not",
        "wrong": "is not",
        "post": " nervous.",
        "ru": "",
        "note": "",
        "why": "С I отрицание образуется через am not."
      },
      {
        "pre": "You ",
        "correct": "aren't",
        "wrong": "isn't",
        "post": " late.",
        "ru": "",
        "note": "",
        "why": "С you отрицание are not сокращается до aren’t."
      },
      {
        "pre": "These chairs ",
        "correct": "aren't",
        "wrong": "isn't",
        "post": " comfortable.",
        "ru": "",
        "note": "",
        "why": "Chairs — множественное число, поэтому aren’t."
      },
      {
        "pre": "She's ",
        "correct": "not",
        "wrong": "no",
        "post": " a doctor.",
        "ru": "",
        "note": "",
        "why": "После she’s отрицание образуется частицей not."
      },
      {
        "pre": "We ",
        "correct": "are not",
        "wrong": "is not",
        "post": " ready.",
        "ru": "",
        "note": "",
        "why": "С we нужна форма are not."
      },
      {
        "pre": "My name ",
        "correct": "is",
        "wrong": "are",
        "post": " Oliver.",
        "ru": "",
        "note": "",
        "why": "Name — единственное число, поэтому is."
      },
      {
        "pre": "",
        "correct": "That's",
        "wrong": "That're",
        "post": " a good idea.",
        "ru": "",
        "note": "",
        "why": "That’s означает that is."
      },
      {
        "pre": "",
        "correct": "Here's",
        "wrong": "Here are",
        "post": " your receipt.",
        "ru": "",
        "note": "",
        "why": "Один чек — here is, сокращённо here’s."
      },
      {
        "pre": "",
        "correct": "There's",
        "wrong": "There are",
        "post": " Tom at the door.",
        "ru": "",
        "note": "",
        "why": "Tom — один человек, поэтому there’s."
      },
      {
        "pre": "Emma and I ",
        "correct": "are",
        "wrong": "am",
        "post": " colleagues.",
        "ru": "",
        "note": "",
        "why": "Emma and I означает we, поэтому are."
      },
      {
        "pre": "The coffee ",
        "correct": "isn't",
        "wrong": "aren't",
        "post": " warm.",
        "ru": "",
        "note": "",
        "why": "Coffee здесь неисчисляемое, поэтому isn’t."
      },
      {
        "pre": "",
        "correct": "I'm",
        "wrong": "I'm is",
        "post": " from Madrid.",
        "ru": "",
        "note": "",
        "why": "I’m уже содержит am, второе is лишнее."
      },
      {
        "pre": "",
        "correct": "They're",
        "wrong": "Their",
        "post": " at the cinema.",
        "ru": "",
        "note": "",
        "why": "They’re означает they are. Their означает «их»."
      },
      {
        "pre": "",
        "correct": "He's",
        "wrong": "He are",
        "post": " an engineer.",
        "ru": "",
        "note": "",
        "why": "He’s здесь сокращает he is."
      }
    ],
    "details": [
      [
        "Когда нужен be",
        "В русском обычно говорим «Я дизайнер», «Мне 25 лет», «Она дома» без отдельного глагола. В английском требуется форма be, даже если на русский она не переводится. Возраст: I am + число + years old; происхождение: I am from + место; профессия: I am a/an + профессия."
      ],
      [
        "Утверждения и сокращения",
        "I am → I'm; he is → he's; she is → she's; it is → it's; we are → we're; you are → you're; they are → they're. С одним существительным используем is (my bag is), с несколькими — are (my bags are)."
      ],
      [
        "Отрицания",
        "I am not → I'm not; he/she/it is not → isn't или 's not; we/you/they are not → aren't или 're not. В стандартной речи не используем amn't."
      ],
      [
        "Особые сокращения",
        "That's = that is; there's = there is; here's = here is. Например, Here's your ticket. — Вот ваш билет. They're — сокращение they are, а their — «их». It's — it is (или it has в других темах), its без апострофа означает принадлежность."
      ],
      [
        "Граница урока",
        "В этом юните тренируем утверждения, отрицания и краткие формы be. Порядок слов в вопросе, вопросительные слова и короткие ответы будут отдельно в Unit 2. Артикли изучаются подробно в Unit 65."
      ]
    ],
    "examples": [
      [
        "I am a photographer.",
        "Я фотограф."
      ],
      [
        "I'm from Portugal.",
        "Я из Португалии."
      ],
      [
        "My sister is 28 years old.",
        "Моей сестре 28 лет."
      ],
      [
        "Her office is near the park.",
        "Её офис рядом с парком."
      ],
      [
        "Our neighbours are very quiet.",
        "Наши соседи очень тихие."
      ],
      [
        "I'm not busy today.",
        "Я сегодня не занят."
      ],
      [
        "The lights aren't on.",
        "Свет не включён."
      ],
      [
        "It's sunny, but it isn't warm.",
        "Солнечно, но не тепло."
      ],
      [
        "That's my jacket.",
        "Это моя куртка."
      ],
      [
        "Here's your coffee.",
        "Вот твой кофе."
      ]
    ],
    "mistakes": [
      [
        "He are an architect.",
        "He is an architect.",
        "He требует is."
      ],
      [
        "I from Spain.",
        "I am from Spain.",
        "Нельзя пропускать be."
      ],
      [
        "These book is new.",
        "These books are new.",
        "These и множественное books требуют are."
      ],
      [
        "She isn't tired not.",
        "She isn't tired.",
        "Одного not достаточно."
      ]
    ]
  },
  {
    "n": 2,
    "title": "am/is/are (questions)",
    "topic": "Глагол to be",
    "rule": "В вопросе с be сначала ставим am/is/are, затем подлежащее. Вопросительное слово стоит перед be. В кратком утвердительном ответе полная форма: Yes, she is; в отрицательном возможны сокращения. Вместо Where is, Who is, What is часто говорим Where's, Who's, What's.",
    "items": [
      {
        "pre": "",
        "correct": "Is",
        "wrong": "Are",
        "post": " the library open?",
        "ru": "Библиотека открыта?",
        "note": "",
        "why": "The library — единственное число; в вопросе Is ставится перед подлежащим."
      },
      {
        "pre": "Where ",
        "correct": "are",
        "wrong": "is",
        "post": " your gloves?",
        "ru": "Где твои перчатки?",
        "note": "",
        "why": "Your gloves — множественное число; после Where нужна форма are."
      },
      {
        "pre": "",
        "correct": "Am",
        "wrong": "Is",
        "post": " I on the list?",
        "ru": "",
        "note": "",
        "why": "В вопросе с I используется Am I, без is."
      },
      {
        "pre": "How old ",
        "correct": "is",
        "wrong": "are",
        "post": " your cousin?",
        "ru": "",
        "note": "",
        "why": "Your cousin — один человек, поэтому is."
      },
      {
        "pre": "Is he ready? — Yes, he ",
        "correct": "is",
        "wrong": "he's",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "В кратком положительном ответе после Yes, he нужна полная форма is, а не сокращение."
      },
      {
        "pre": "",
        "correct": "Are you",
        "wrong": "You are",
        "post": " thirsty?",
        "ru": "",
        "note": "",
        "why": "В прямом вопросе be переносится перед you: Are you ...?"
      },
      {
        "pre": "",
        "correct": "Are",
        "wrong": "Is",
        "post": " your parents at home?",
        "ru": "",
        "note": "",
        "why": "Parents — множественное число, поэтому Are."
      },
      {
        "pre": "",
        "correct": "Is",
        "wrong": "Are",
        "post": " the meeting today?",
        "ru": "",
        "note": "",
        "why": "Meeting — одно событие, поэтому Is."
      },
      {
        "pre": "Why ",
        "correct": "are you",
        "wrong": "you are",
        "post": " upset?",
        "ru": "",
        "note": "",
        "why": "После why ставим are перед you."
      },
      {
        "pre": "How much ",
        "correct": "is",
        "wrong": "are",
        "post": " this bag?",
        "ru": "",
        "note": "",
        "why": "Bag — один предмет, поэтому is."
      },
      {
        "pre": "Where ",
        "correct": "is Nina",
        "wrong": "Nina is",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "В прямом вопросе is ставится перед Nina."
      },
      {
        "pre": "Who ",
        "correct": "is",
        "wrong": "are",
        "post": " that person?",
        "ru": "",
        "note": "",
        "why": "That person — один человек, поэтому is."
      },
      {
        "pre": "",
        "correct": "What's",
        "wrong": "What are",
        "post": " your address?",
        "ru": "",
        "note": "",
        "why": "Address — единственное число, поэтому What is сокращается до What’s."
      },
      {
        "pre": "",
        "correct": "Where's",
        "wrong": "Where are",
        "post": " the bus stop?",
        "ru": "",
        "note": "",
        "why": "Bus stop — одно место, поэтому Where’s."
      },
      {
        "pre": "",
        "correct": "Are we",
        "wrong": "We are",
        "post": " early?",
        "ru": "",
        "note": "",
        "why": "В вопросе are предшествует we."
      },
      {
        "pre": "Is it sunny? — No, it ",
        "correct": "isn't",
        "wrong": "aren't",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "С it отрицание is not сокращается до isn’t."
      },
      {
        "pre": "Are they in town? — Yes, they ",
        "correct": "are",
        "wrong": "they're",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Краткий утвердительный ответ заканчивается полной формой are."
      },
      {
        "pre": "Am I right? — Yes, you ",
        "correct": "are",
        "wrong": "am",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "В ответе на Am I …? обращаемся к собеседнику через you are."
      },
      {
        "pre": "How ",
        "correct": "is",
        "wrong": "are",
        "post": " your sister?",
        "ru": "",
        "note": "",
        "why": "Sister — один человек, поэтому is."
      },
      {
        "pre": "",
        "correct": "Are",
        "wrong": "Is",
        "post": " these your shoes?",
        "ru": "",
        "note": "",
        "why": "These shoes — множественное число, поэтому Are."
      }
    ],
    "details": [
      [
        "Общий вопрос",
        "В утверждении She is ready; в вопросе Is she ready? Переставляем be, а остальная часть не меняется. Не добавляем do/does."
      ],
      [
        "Специальные вопросы",
        "Where — где/откуда (where ... from); what — что/какой; who — кто; how — как; why — почему. Формула: question word + am/is/are + подлежащее + остальное? How old — сколько лет; how much — сколько стоит."
      ],
      [
        "Краткие ответы",
        "Yes, I am / Yes, she is / Yes, they are. В утвердительном ответе нельзя закончить на I'm, she's, they're. В отрицательном можно No, I'm not, No, she isn't, No, they aren't."
      ],
      [
        "Сокращения вопросительных слов",
        "What's = what is; who's = who is; where's = where is; how's = how is. Вопросительное слово не меняет согласование: Where are your shoes?"
      ]
    ],
    "examples": [
      [
        "Are you at home?",
        "Ты дома?"
      ],
      [
        "Is your brother a teacher?",
        "Твой брат учитель?"
      ],
      [
        "Where is the cafe?",
        "Где кафе?"
      ],
      [
        "How old is your sister?",
        "Сколько лет твоей сестре?"
      ],
      [
        "Why are the shops closed?",
        "Почему магазины закрыты?"
      ],
      [
        "Are they happy? — Yes, they are.",
        "Они счастливы? — Да."
      ],
      [
        "Is this your room? — No, it isn't.",
        "Это твоя комната? — Нет."
      ]
    ],
    "mistakes": [
      [
        "You are ready?",
        "Are you ready?",
        "В стандартном общем вопросе be перед подлежащим."
      ],
      [
        "Where she is?",
        "Where is she?",
        "В прямом вопросе после where стоит is."
      ],
      [
        "Is she here? — Yes, she's.",
        "Is she here? — Yes, she is.",
        "В кратком положительном ответе полная форма."
      ]
    ]
  },
  {
    "n": 3,
    "title": "I am doing (present continuous)",
    "topic": "Present Continuous",
    "rule": "Present Continuous описывает то, что происходит сейчас: am/is/are + глагол с -ing. В отрицании not стоит после be. При добавлении -ing конечное немое e обычно исчезает, а конечная согласная после короткой ударной гласной часто удваивается.",
    "items": [
      {
        "pre": "Mia ",
        "correct": "is painting",
        "wrong": "paints",
        "post": " now.",
        "ru": "Мия сейчас рисует.",
        "note": "",
        "why": "Now указывает на процесс сейчас: Mia + is + painting."
      },
      {
        "pre": "We ",
        "correct": "are waiting",
        "wrong": "is waiting",
        "post": " for the lift.",
        "ru": "Мы ждём лифт.",
        "note": "",
        "why": "We требует are; waiting обозначает действие в процессе."
      },
      {
        "pre": "The baby ",
        "correct": "is sleeping",
        "wrong": "is sleep",
        "post": " now.",
        "ru": "",
        "note": "",
        "why": "Baby — единственное число; для процесса нужны is и sleeping, а не sleep."
      },
      {
        "pre": "I ",
        "correct": "am not working",
        "wrong": "not working",
        "post": " today.",
        "ru": "",
        "note": "",
        "why": "В Present Continuous нельзя опускать am даже в отрицании; not идёт после am."
      },
      {
        "pre": "He is ",
        "correct": "writing",
        "wrong": "writeing",
        "post": " an email.",
        "ru": "",
        "note": "",
        "why": "У write немая конечная e исчезает перед -ing: writing."
      },
      {
        "pre": "The dog ",
        "correct": "is running",
        "wrong": "is runing",
        "post": " in the garden.",
        "ru": "",
        "note": "",
        "why": "В run короткая ударная гласная перед n; n удваивается: running."
      }
    ]
  },
  {
    "n": 4,
    "title": "are you doing? (present continuous questions)",
    "topic": "Present Continuous",
    "rule": "Вопрос Present Continuous строится как am/is/are + подлежащее + -ing. Вопросительное слово идёт впереди; краткий ответ использует be без повторения смыслового глагола.",
    "items": [
      {
        "pre": "",
        "correct": "Are you",
        "wrong": "You are",
        "post": " listening?",
        "ru": "Ты слушаешь?",
        "note": "",
        "why": "В прямом вопросе Present Continuous are ставится перед you."
      },
      {
        "pre": "What ",
        "correct": "is Leo doing",
        "wrong": "Leo is doing",
        "post": " now?",
        "ru": "Что сейчас делает Лео?",
        "note": "",
        "why": "После What идёт is + Leo + doing, а не прямой порядок утверждения."
      },
      {
        "pre": "",
        "correct": "Is",
        "wrong": "Are",
        "post": " she cooking?",
        "ru": "",
        "note": "",
        "why": "She — единственное число, поэтому Is she cooking?"
      },
      {
        "pre": "Why ",
        "correct": "are they laughing",
        "wrong": "they are laughing",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "В вопросе с why сначала идут are и подлежащее they."
      },
      {
        "pre": "Are you waiting? — Yes, I ",
        "correct": "am",
        "wrong": "am waiting yes",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Краткий ответ на Are you ...? с I: Yes, I am."
      },
      {
        "pre": "",
        "correct": "Is it",
        "wrong": "It is",
        "post": " raining?",
        "ru": "",
        "note": "",
        "why": "It требует is, а вопрос начинается с Is it."
      }
    ]
  },
  {
    "n": 5,
    "title": "I do/work/like etc. (present simple)",
    "topic": "Present Simple",
    "rule": "Present Simple сообщает о привычках, фактах, предпочтениях. После I/you/we/they ставим базовую форму, после he/she/it добавляем -s/-es. Study → studies, go → goes, have → has. Здесь отрабатываем утверждения.",
    "items": [
      {
        "pre": "Anna ",
        "correct": "works",
        "wrong": "work",
        "post": " near the station.",
        "ru": "Анна работает рядом со станцией.",
        "note": "",
        "why": "Anna = she; в Present Simple к work добавляется -s."
      },
      {
        "pre": "We ",
        "correct": "visit",
        "wrong": "visits",
        "post": " our friends on Fridays.",
        "ru": "Мы навещаем друзей по пятницам.",
        "note": "",
        "why": "We — множественное лицо, поэтому visit без -s."
      },
      {
        "pre": "He ",
        "correct": "goes",
        "wrong": "gos",
        "post": " to the gym.",
        "ru": "",
        "note": "",
        "why": "Go в третьем лице единственного числа получает -es: goes."
      },
      {
        "pre": "My sister ",
        "correct": "studies",
        "wrong": "studys",
        "post": " French.",
        "ru": "",
        "note": "",
        "why": "Study оканчивается согласной + y; с she меняем y на -ies."
      },
      {
        "pre": "The shop ",
        "correct": "opens",
        "wrong": "open",
        "post": " at nine.",
        "ru": "",
        "note": "",
        "why": "The shop — единственное число, поэтому opens."
      },
      {
        "pre": "Jack ",
        "correct": "has",
        "wrong": "have",
        "post": " a bicycle.",
        "ru": "",
        "note": "",
        "why": "Have с Jack (= he) имеет особую форму has."
      }
    ]
  },
  {
    "n": 6,
    "title": "I don't ... (present simple negative)",
    "topic": "Present Simple",
    "rule": "В отрицании Present Simple I/you/we/they + don't, he/she/it + doesn't; после вспомогательного глагола всегда базовая форма без -s. Don't и doesn't — сокращения do not и does not.",
    "items": [
      {
        "pre": "I ",
        "correct": "don't eat",
        "wrong": "doesn't eat",
        "post": " meat.",
        "ru": "Я не ем мясо.",
        "note": "",
        "why": "I требует don't (do not), затем начальная форма eat."
      },
      {
        "pre": "She ",
        "correct": "doesn't drive",
        "wrong": "don't drive",
        "post": " to work.",
        "ru": "Она не ездит на работу на машине.",
        "note": "",
        "why": "She требует doesn't; drive остаётся в базовой форме."
      },
      {
        "pre": "It doesn't ",
        "correct": "snow",
        "wrong": "snows",
        "post": " here often.",
        "ru": "",
        "note": "",
        "why": "Doesn't уже выражает третье лицо; после него snow без -s."
      },
      {
        "pre": "They ",
        "correct": "don't know",
        "wrong": "doesn't know",
        "post": " the answer.",
        "ru": "",
        "note": "",
        "why": "They требует don't, а не doesn't."
      },
      {
        "pre": "My dad ",
        "correct": "doesn't watch",
        "wrong": "doesn't watches",
        "post": " TV.",
        "ru": "",
        "note": "",
        "why": "После doesn't смысловой глагол watch не получает -es."
      },
      {
        "pre": "We ",
        "correct": "don't need",
        "wrong": "not need",
        "post": " a taxi.",
        "ru": "",
        "note": "",
        "why": "С We в отрицании Present Simple нужен вспомогательный do: don't need."
      }
    ]
  },
  {
    "n": 7,
    "title": "Do you ...? (present simple questions)",
    "topic": "Present Simple",
    "rule": "Для общего вопроса Present Simple используем Do/Does + подлежащее + начальная форма. Do — с I/you/we/they, does — с he/she/it. После what/where/how often порядок такой же; краткие ответы Yes, I do / No, she doesn't.",
    "items": [
      {
        "pre": "",
        "correct": "Do",
        "wrong": "Does",
        "post": " you work nearby?",
        "ru": "Ты работаешь рядом?",
        "note": "",
        "why": "You требует do, не does."
      },
      {
        "pre": "Where ",
        "correct": "does Ben live",
        "wrong": "Ben lives",
        "post": "?",
        "ru": "Где живёт Бен?",
        "note": "",
        "why": "Ben = he; вопрос Where does Ben live? требует does перед подлежащим."
      },
      {
        "pre": "Does she ",
        "correct": "like",
        "wrong": "likes",
        "post": " tea?",
        "ru": "",
        "note": "",
        "why": "Does уже выражает третье лицо, поэтому like без -s."
      },
      {
        "pre": "",
        "correct": "Do",
        "wrong": "Does",
        "post": " your friends speak English?",
        "ru": "",
        "note": "",
        "why": "Your friends — множественное число, поэтому Do."
      },
      {
        "pre": "How often ",
        "correct": "do you walk",
        "wrong": "you walk",
        "post": " to work?",
        "ru": "",
        "note": "",
        "why": "How often ставится перед do + you + walk."
      },
      {
        "pre": "Does it work? — Yes, it ",
        "correct": "does",
        "wrong": "do",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "В коротком ответе на Does it ...? повторяем does."
      }
    ]
  },
  {
    "n": 8,
    "title": "I am doing (present continuous) and I do (present simple)",
    "topic": "Present Simple и Present Continuous",
    "rule": "Present Simple — привычка или постоянное состояние; Present Continuous — действие в процессе или временная ситуация. Слова now, at the moment обычно подсказывают процесс, every day — привычку. Know, want, like обычно не употребляются в Continuous.",
    "items": [
      {
        "pre": "He usually ",
        "correct": "walks",
        "wrong": "is walk",
        "post": " to work.",
        "ru": "Обычно он ходит на работу пешком.",
        "note": "",
        "why": "Usually указывает на привычку, поэтому Present Simple walks."
      },
      {
        "pre": "Look! It ",
        "correct": "is snowing",
        "wrong": "snows",
        "post": " outside.",
        "ru": "Смотри, на улице идёт снег.",
        "note": "",
        "why": "Look! подразумевает процесс сейчас: is snowing."
      },
      {
        "pre": "I ",
        "correct": "know",
        "wrong": "am knowing",
        "post": " his name.",
        "ru": "",
        "note": "",
        "why": "Know обозначает состояние знания, обычно используется в Present Simple."
      },
      {
        "pre": "She ",
        "correct": "is staying",
        "wrong": "is stay",
        "post": " with us this week.",
        "ru": "",
        "note": "",
        "why": "This week описывает временное пребывание; форма is staying."
      },
      {
        "pre": "We often ",
        "correct": "eat",
        "wrong": "is eating",
        "post": " at home.",
        "ru": "",
        "note": "",
        "why": "Often описывает обычное действие; с we употребляется eat."
      },
      {
        "pre": "Listen! Someone ",
        "correct": "is playing",
        "wrong": "plays",
        "post": " the piano.",
        "ru": "",
        "note": "",
        "why": "Listen! указывает на звучащую сейчас музыку, поэтому is playing."
      }
    ]
  },
  {
    "n": 9,
    "title": "I have ... and I've got ...",
    "topic": "have и have got",
    "rule": "Для обладания в настоящем подходят have/has и have/has got. Вопросы: Do you have ...? или Have you got ...? Отрицания: don't have или haven't got. Не смешивай схемы; got здесь не означает прошлое.",
    "items": [
      {
        "pre": "I ",
        "correct": "have got",
        "wrong": "has got",
        "post": " a new desk.",
        "ru": "У меня новый стол.",
        "note": "",
        "why": "I требует have, поэтому have got."
      },
      {
        "pre": "",
        "correct": "Has",
        "wrong": "Does",
        "post": " she got a passport?",
        "ru": "У неё есть паспорт?",
        "note": "",
        "why": "В конструкции have got вопрос строится перестановкой has перед she."
      },
      {
        "pre": "He ",
        "correct": "has",
        "wrong": "have",
        "post": " two sisters.",
        "ru": "",
        "note": "",
        "why": "He требует особую форму has."
      },
      {
        "pre": "We ",
        "correct": "haven't got",
        "wrong": "doesn't got",
        "post": " a car.",
        "ru": "",
        "note": "",
        "why": "We требует haven't got; doesn't сочетается с базовой формой have, а не got."
      },
      {
        "pre": "Do they ",
        "correct": "have",
        "wrong": "has",
        "post": " a garden?",
        "ru": "",
        "note": "",
        "why": "После Do нужен have, а не has."
      },
      {
        "pre": "She ",
        "correct": "has got",
        "wrong": "have got",
        "post": " a camera.",
        "ru": "",
        "note": "",
        "why": "She требует has got."
      }
    ]
  },
  {
    "n": 10,
    "title": "was/were",
    "topic": "was / were",
    "rule": "Was и were — прошлые формы be. I/he/she/it → was; you/we/they → were. Отрицания wasn't/weren't; в вопросе was/were перед подлежащим без did.",
    "items": [
      {
        "pre": "I ",
        "correct": "was",
        "wrong": "were",
        "post": " at the museum yesterday.",
        "ru": "Вчера я был в музее.",
        "note": "",
        "why": "I в прошедшем времени be требует was."
      },
      {
        "pre": "The streets ",
        "correct": "were",
        "wrong": "was",
        "post": " empty last night.",
        "ru": "Прошлой ночью улицы были пустыми.",
        "note": "",
        "why": "The streets — множественное число, поэтому were."
      },
      {
        "pre": "",
        "correct": "Were",
        "wrong": "Was",
        "post": " you busy?",
        "ru": "",
        "note": "",
        "why": "You в прошлом требует were; в вопросе Were you ...?"
      },
      {
        "pre": "It ",
        "correct": "wasn't",
        "wrong": "weren't",
        "post": " cold.",
        "ru": "",
        "note": "",
        "why": "It требует was; отрицание wasn't."
      },
      {
        "pre": "My keys ",
        "correct": "were",
        "wrong": "was",
        "post": " on the desk.",
        "ru": "",
        "note": "",
        "why": "My keys — множественное число, поэтому were."
      },
      {
        "pre": "Where ",
        "correct": "was",
        "wrong": "were",
        "post": " Nina yesterday?",
        "ru": "",
        "note": "",
        "why": "Nina — один человек; в вопросе Where was Nina ...?"
      }
    ]
  },
  {
    "n": 11,
    "title": "worked/got/went etc. (past simple)",
    "topic": "Past Simple",
    "rule": "Past Simple описывает законченные события прошлого. У правильных глаголов добавляем -ed, у неправильных учим отдельную форму. Study → studied; stop → stopped. В этом юните тренируем утверждения.",
    "items": [
      {
        "pre": "We ",
        "correct": "visited",
        "wrong": "visit",
        "post": " the gallery last Saturday.",
        "ru": "Мы посетили галерею в прошлую субботу.",
        "note": "",
        "why": "Last Saturday — законченный момент прошлого; visit получает -ed."
      },
      {
        "pre": "Tom ",
        "correct": "bought",
        "wrong": "buyed",
        "post": " a jacket yesterday.",
        "ru": "Том вчера купил куртку.",
        "note": "",
        "why": "Buy — неправильный глагол; Past Simple bought."
      },
      {
        "pre": "She ",
        "correct": "studied",
        "wrong": "studyed",
        "post": " last night.",
        "ru": "",
        "note": "",
        "why": "Study оканчивается на согласную + y, поэтому studied."
      },
      {
        "pre": "I ",
        "correct": "went",
        "wrong": "goed",
        "post": " home early.",
        "ru": "",
        "note": "",
        "why": "Go имеет неправильную вторую форму went."
      },
      {
        "pre": "They ",
        "correct": "stopped",
        "wrong": "stoped",
        "post": " at the cafe.",
        "ru": "",
        "note": "",
        "why": "В stop короткая ударная гласная; удваиваем p: stopped."
      },
      {
        "pre": "He ",
        "correct": "saw",
        "wrong": "seed",
        "post": " a fox.",
        "ru": "",
        "note": "",
        "why": "See имеет неправильную вторую форму saw."
      }
    ]
  },
  {
    "n": 12,
    "title": "I didn't ... Did you ...? (past simple negative and questions)",
    "topic": "Past Simple",
    "rule": "Для отрицания и вопроса Past Simple нужен did: didn't + начальная форма, Did + подлежащее + начальная форма? Did уже сообщает о прошлом, поэтому после него не ставят V2.",
    "items": [
      {
        "pre": "I ",
        "correct": "didn't see",
        "wrong": "didn't saw",
        "post": " your message.",
        "ru": "Я не видел твоё сообщение.",
        "note": "",
        "why": "После didn't употребляем базовую see, не saw: did уже обозначает прошлое."
      },
      {
        "pre": "",
        "correct": "Did you find",
        "wrong": "Did you found",
        "post": " your bag?",
        "ru": "Ты нашёл сумку?",
        "note": "",
        "why": "Did уже обозначает прошлое, поэтому find, не found."
      },
      {
        "pre": "She didn't ",
        "correct": "buy",
        "wrong": "bought",
        "post": " tickets.",
        "ru": "",
        "note": "",
        "why": "После didn't — базовая buy."
      },
      {
        "pre": "When ",
        "correct": "did he leave",
        "wrong": "did he left",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "Вопрос When did he ...? требует leave, не left."
      },
      {
        "pre": "We ",
        "correct": "didn't go",
        "wrong": "don't went",
        "post": " out yesterday.",
        "ru": "",
        "note": "",
        "why": "Yesterday — прошлое; отрицание didn't go."
      },
      {
        "pre": "Did they ",
        "correct": "arrive",
        "wrong": "arrived",
        "post": " on time?",
        "ru": "",
        "note": "",
        "why": "После did употребляется начальная arrive."
      }
    ]
  },
  {
    "n": 13,
    "title": "I was doing (past continuous)",
    "topic": "Past Continuous и Past Simple",
    "rule": "Past Continuous = was/were + -ing. Так описывают то, что было в процессе в определённый момент прошлого. В отрицании not после was/were, в вопросе was/were перед подлежащим.",
    "items": [
      {
        "pre": "I ",
        "correct": "was drawing",
        "wrong": "was draw",
        "post": " at six yesterday.",
        "ru": "Вчера в шесть я рисовал.",
        "note": "",
        "why": "В шесть вчера действие было в процессе: was + drawing."
      },
      {
        "pre": "They ",
        "correct": "were eating",
        "wrong": "was eating",
        "post": " at noon.",
        "ru": "В полдень они ели.",
        "note": "",
        "why": "They требует were и форму eating."
      },
      {
        "pre": "She ",
        "correct": "wasn't sleeping",
        "wrong": "wasn't sleep",
        "post": " at ten.",
        "ru": "",
        "note": "",
        "why": "После wasn't в Continuous нужен sleeping, а не sleep."
      },
      {
        "pre": "",
        "correct": "Were",
        "wrong": "Was",
        "post": " you studying at eight?",
        "ru": "",
        "note": "",
        "why": "You в прошедшем be требует were; вопрос Were you studying?"
      },
      {
        "pre": "The children ",
        "correct": "were playing",
        "wrong": "was playing",
        "post": " in the yard.",
        "ru": "",
        "note": "",
        "why": "The children — множественное число, поэтому were playing."
      },
      {
        "pre": "What ",
        "correct": "was he doing",
        "wrong": "he was doing",
        "post": " at midnight?",
        "ru": "",
        "note": "",
        "why": "В вопросе What was he doing? was стоит перед he."
      }
    ]
  },
  {
    "n": 14,
    "title": "I was doing (past continuous) and I did (past simple)",
    "topic": "Past Continuous и Past Simple",
    "rule": "Past Continuous показывает процесс или фон; Past Simple — завершённое событие. When часто вводит событие, while — процесс; выбор зависит от смысла.",
    "items": [
      {
        "pre": "I was walking home when I ",
        "correct": "saw",
        "wrong": "was seeing",
        "post": " Max.",
        "ru": "Я шёл домой, когда увидел Макса.",
        "note": "",
        "why": "Walking — фон процесса; saw — отдельное завершённое событие."
      },
      {
        "pre": "While I ",
        "correct": "was cooking",
        "wrong": "was cook",
        "post": ", the phone rang.",
        "ru": "Пока я готовил, зазвонил телефон.",
        "note": "",
        "why": "После while здесь длительный процесс was cooking, включая -ing."
      },
      {
        "pre": "She ",
        "correct": "was reading",
        "wrong": "was read",
        "post": " when the lights went out.",
        "ru": "",
        "note": "",
        "why": "Чтение было в процессе, когда погас свет: was reading."
      },
      {
        "pre": "He was running when he ",
        "correct": "fell",
        "wrong": "was fall",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Падение — завершённое событие; fall в Past Simple → fell."
      },
      {
        "pre": "While we ",
        "correct": "were driving",
        "wrong": "were drove",
        "post": ", it started to snow.",
        "ru": "",
        "note": "",
        "why": "Длительное вождение — were driving, а не were + V2."
      },
      {
        "pre": "I ",
        "correct": "dropped",
        "wrong": "was drop",
        "post": " my cup while I was washing it.",
        "ru": "",
        "note": "",
        "why": "Падение чашки — завершённое действие: dropped."
      }
    ]
  },
  {
    "n": 15,
    "title": "I have done (present perfect 1)",
    "topic": "Present Perfect",
    "rule": "Present Perfect = have/has + третья форма. Важен нынешний результат прошлого события, а не указание завершённой даты. У неправильных глаголов третья форма может отличаться от второй.",
    "items": [
      {
        "pre": "I ",
        "correct": "have lost",
        "wrong": "have lose",
        "post": " my ticket.",
        "ru": "Я потерял билет (его сейчас нет).",
        "note": "",
        "why": "Have + V3; третья форма lose — lost."
      },
      {
        "pre": "She ",
        "correct": "has broken",
        "wrong": "has broke",
        "post": " her glasses.",
        "ru": "Она сломала очки.",
        "note": "",
        "why": "She требует has; третья форма break — broken."
      },
      {
        "pre": "The train ",
        "correct": "has arrived",
        "wrong": "have arrived",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "The train — единственное число, поэтому has arrived."
      },
      {
        "pre": "We ",
        "correct": "have finished",
        "wrong": "has finished",
        "post": " the report.",
        "ru": "",
        "note": "",
        "why": "We требует have, а не has."
      },
      {
        "pre": "He ",
        "correct": "has forgotten",
        "wrong": "has forgot",
        "post": " his password.",
        "ru": "",
        "note": "",
        "why": "Третья форма forget — forgotten, не forgot."
      },
      {
        "pre": "They ",
        "correct": "have left",
        "wrong": "have leave",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После have нужна третья форма left, не leave."
      }
    ]
  },
  {
    "n": 16,
    "title": "I've just ... I've already ... I haven't ... yet (present perfect 2)",
    "topic": "Present Perfect",
    "rule": "Just — только что, already — уже; обычно ставятся между have/has и V3. Yet — ещё/уже в вопросах и отрицаниях, чаще в конце предложения. Здесь отрабатываем Present Perfect.",
    "items": [
      {
        "pre": "I have ",
        "correct": "just",
        "wrong": "justly",
        "post": " sent the file.",
        "ru": "Я только что отправил файл.",
        "note": "",
        "why": "Just означает «только что» и ставится между have и sent."
      },
      {
        "pre": "She hasn't paid ",
        "correct": "yet",
        "wrong": "already",
        "post": ".",
        "ru": "Она ещё не заплатила.",
        "note": "",
        "why": "Отрицание hasn't paid ещё не завершено; yet обычно стоит в конце."
      },
      {
        "pre": "He ",
        "correct": "has just arrived",
        "wrong": "has arrive just",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Just стоит между has и третьей формой arrived."
      },
      {
        "pre": "Have you packed ",
        "correct": "yet",
        "wrong": "ever yesterday",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "Yet в конце вопроса спрашивает, произошло ли действие к этому моменту."
      },
      {
        "pre": "We ",
        "correct": "have already booked",
        "wrong": "have already book",
        "post": " a room.",
        "ru": "",
        "note": "",
        "why": "Have already + V3; book — booked."
      },
      {
        "pre": "They haven't finished ",
        "correct": "yet",
        "wrong": "just",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Yet употребляется в конце отрицания со значением «ещё не»."
      }
    ]
  },
  {
    "n": 17,
    "title": "Have you ever ...? (present perfect 3)",
    "topic": "Present Perfect",
    "rule": "Present Perfect с ever/never описывает жизненный опыт без точной даты. Ever чаще в вопросах, never уже выражает отрицание. Been to означает, что человек побывал и вернулся.",
    "items": [
      {
        "pre": "Have you ",
        "correct": "ever",
        "wrong": "never not",
        "post": " tried kayaking?",
        "ru": "Ты когда-нибудь пробовал каякинг?",
        "note": "",
        "why": "Ever в вопросе означает «когда-либо»."
      },
      {
        "pre": "I've ",
        "correct": "never",
        "wrong": "not never",
        "post": " flown in a helicopter.",
        "ru": "Я никогда не летал на вертолёте.",
        "note": "",
        "why": "Never уже содержит отрицание; not never не нужно."
      },
      {
        "pre": "Has she ever ",
        "correct": "been",
        "wrong": "was",
        "post": " to Canada?",
        "ru": "",
        "note": "",
        "why": "После has нужна третья форма been, не was."
      },
      {
        "pre": "We ",
        "correct": "have never seen",
        "wrong": "never have saw",
        "post": " snow here.",
        "ru": "",
        "note": "",
        "why": "Never между have и V3; see → seen."
      },
      {
        "pre": "He has ",
        "correct": "been",
        "wrong": "went",
        "post": " to Rome twice.",
        "ru": "",
        "note": "",
        "why": "Been to означает опыт посещения; went — V2, после has нужен V3."
      },
      {
        "pre": "",
        "correct": "Have you ever met",
        "wrong": "Did you ever met",
        "post": " a famous writer?",
        "ru": "",
        "note": "",
        "why": "В вопросе об опыте Have you ever + V3 met; did требует базовую meet."
      }
    ]
  },
  {
    "n": 18,
    "title": "How long have you ...? (present perfect 4)",
    "topic": "Present Perfect",
    "rule": "How long + have/has + V3 спрашивает о длительности ситуации до настоящего. Для продолжающихся состояний (live, know, be) нужен Present Perfect, даже если на русский переводим настоящим временем.",
    "items": [
      {
        "pre": "How long ",
        "correct": "have you known",
        "wrong": "do you know",
        "post": " Mia?",
        "ru": "Как давно ты знаешь Мию?",
        "note": "",
        "why": "How long спрашивает, как давно продолжается знакомство: have + known."
      },
      {
        "pre": "I ",
        "correct": "have lived",
        "wrong": "live",
        "post": " here for six years.",
        "ru": "Я живу здесь шесть лет.",
        "note": "",
        "why": "For six years и продолжающееся проживание требуют Present Perfect."
      },
      {
        "pre": "How long ",
        "correct": "has he been",
        "wrong": "is he",
        "post": " a teacher?",
        "ru": "",
        "note": "",
        "why": "Для профессии, сохраняющейся до сих пор, How long has he been ...?"
      },
      {
        "pre": "We ",
        "correct": "have had",
        "wrong": "has had",
        "post": " this car since May.",
        "ru": "",
        "note": "",
        "why": "We требует have; V3 от have — had."
      },
      {
        "pre": "She ",
        "correct": "has known",
        "wrong": "knows",
        "post": " him for ten years.",
        "ru": "",
        "note": "",
        "why": "For ten years связывает начало знакомства с настоящим: has known."
      },
      {
        "pre": "How long ",
        "correct": "have they been",
        "wrong": "are they",
        "post": " together?",
        "ru": "",
        "note": "",
        "why": "О продолжительности нынешних отношений спрашиваем have they been."
      }
    ]
  },
  {
    "n": 19,
    "title": "for since ago",
    "topic": "for / since / ago",
    "rule": "For + длительность, since + начальная точка, ago + сколько времени назад (с Past Simple). Since Monday, for three days, three days ago — разные способы описания времени.",
    "items": [
      {
        "pre": "I've been here ",
        "correct": "for",
        "wrong": "since",
        "post": " two hours.",
        "ru": "Я здесь два часа.",
        "note": "",
        "why": "Two hours — длительность, поэтому for."
      },
      {
        "pre": "He moved here three months ",
        "correct": "ago",
        "wrong": "since",
        "post": ".",
        "ru": "Он переехал сюда три месяца назад.",
        "note": "",
        "why": "Ago обозначает, сколько времени назад произошло событие."
      },
      {
        "pre": "We've lived here ",
        "correct": "since",
        "wrong": "for",
        "post": " 2020.",
        "ru": "",
        "note": "",
        "why": "2020 — начальная точка, поэтому since."
      },
      {
        "pre": "She has worked here ",
        "correct": "for",
        "wrong": "ago",
        "post": " five years.",
        "ru": "",
        "note": "",
        "why": "Five years — длительность, поэтому for."
      },
      {
        "pre": "I called him an hour ",
        "correct": "ago",
        "wrong": "for",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "An hour ago — час назад, завершённое событие."
      },
      {
        "pre": "It has rained ",
        "correct": "since",
        "wrong": "ago",
        "post": " Monday.",
        "ru": "",
        "note": "",
        "why": "Monday — начальная точка периода, поэтому since."
      }
    ]
  },
  {
    "n": 20,
    "title": "I have done (present perfect) and I did (past)",
    "topic": "Present Perfect или Past Simple",
    "rule": "Past Simple употребляется с законченным временем (yesterday, last week); Present Perfect — когда точное прошлое время не указано и важен опыт или результат. Не смешивай have + V3 с yesterday.",
    "items": [
      {
        "pre": "I ",
        "correct": "saw",
        "wrong": "have seen",
        "post": " her yesterday.",
        "ru": "Я видел её вчера.",
        "note": "",
        "why": "Yesterday — законченный момент прошлого; употребляем saw, не have seen."
      },
      {
        "pre": "I ",
        "correct": "have lost",
        "wrong": "have lose",
        "post": " my keys.",
        "ru": "Я потерял ключи и не могу открыть дверь.",
        "note": "",
        "why": "Have + третья форма lost; важен нынешний результат."
      },
      {
        "pre": "He ",
        "correct": "went",
        "wrong": "has gone",
        "post": " to Paris last year.",
        "ru": "",
        "note": "",
        "why": "Last year — законченный год, поэтому went."
      },
      {
        "pre": "We ",
        "correct": "visited",
        "wrong": "have visited",
        "post": " them on Sunday last week.",
        "ru": "",
        "note": "",
        "why": "Last week указывает на законченный период: visited."
      },
      {
        "pre": "She ",
        "correct": "has just finished",
        "wrong": "has just finish",
        "post": " her work.",
        "ru": "",
        "note": "",
        "why": "Present Perfect требует третью форму finished, не finish."
      },
      {
        "pre": "Did you ",
        "correct": "call",
        "wrong": "called",
        "post": " him last night?",
        "ru": "",
        "note": "",
        "why": "После did нужна базовая call, не called."
      }
    ]
  },
  {
    "n": 21,
    "title": "is done was done (passive 1)",
    "topic": "Passive Voice",
    "rule": "Passive ставит в центр объект действия. В настоящем am/is/are + V3, в прошлом was/were + V3. Исполнитель с by необязателен. Be согласуется с подлежащим.",
    "items": [
      {
        "pre": "The library ",
        "correct": "is closed",
        "wrong": "is close",
        "post": " on Mondays.",
        "ru": "Библиотека закрыта по понедельникам.",
        "note": "",
        "why": "Passive в настоящем: is + V3 closed."
      },
      {
        "pre": "These houses ",
        "correct": "were built",
        "wrong": "was built",
        "post": " in 2005.",
        "ru": "Эти дома построили в 2005 году.",
        "note": "",
        "why": "Houses — множественное число; в прошлом were + built."
      },
      {
        "pre": "The windows ",
        "correct": "are cleaned",
        "wrong": "is cleaned",
        "post": " each week.",
        "ru": "",
        "note": "",
        "why": "Windows — множественное число, поэтому are cleaned."
      },
      {
        "pre": "The bridge ",
        "correct": "was repaired",
        "wrong": "was repair",
        "post": " last year.",
        "ru": "",
        "note": "",
        "why": "В прошедшем Passive was + третья форма repaired."
      },
      {
        "pre": "English ",
        "correct": "is spoken",
        "wrong": "is spoke",
        "post": " here.",
        "ru": "",
        "note": "",
        "why": "Третья форма speak — spoken, не spoke."
      },
      {
        "pre": "The letters ",
        "correct": "were sent",
        "wrong": "were send",
        "post": " yesterday.",
        "ru": "",
        "note": "",
        "why": "Were требует V3 sent в Passive, не send."
      }
    ]
  },
  {
    "n": 22,
    "title": "is being done has been done (passive 2)",
    "topic": "Passive Voice",
    "rule": "Continuous Passive = am/is/are being + V3 (действие происходит сейчас). Perfect Passive = have/has been + V3 (результат). Being и been не взаимозаменяемы.",
    "items": [
      {
        "pre": "The roof ",
        "correct": "is being repaired",
        "wrong": "is been repaired",
        "post": " now.",
        "ru": "Крышу сейчас ремонтируют.",
        "note": "",
        "why": "Now обозначает процесс; is being + V3 repaired."
      },
      {
        "pre": "The documents ",
        "correct": "have been signed",
        "wrong": "have being signed",
        "post": ".",
        "ru": "Документы подписаны.",
        "note": "",
        "why": "Завершённое подписание: have been + signed; being обозначало бы процесс."
      },
      {
        "pre": "The road ",
        "correct": "is being widened",
        "wrong": "is being widen",
        "post": " today.",
        "ru": "",
        "note": "",
        "why": "После is being нужна третья форма widened."
      },
      {
        "pre": "The package ",
        "correct": "has been delivered",
        "wrong": "has being delivered",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Результат доставки: has been delivered."
      },
      {
        "pre": "The rooms ",
        "correct": "are being painted",
        "wrong": "are being paint",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Для процесса покраски are being + V3 painted."
      },
      {
        "pre": "The work ",
        "correct": "has been finished",
        "wrong": "has been finish",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После has been нужна V3 finished, а не finish."
      }
    ]
  },
  {
    "n": 23,
    "title": "be/have/do in present and past tenses",
    "topic": "Формы глаголов",
    "rule": "Be, have и do могут быть смысловыми и вспомогательными глаголами. Be + -ing или V3; have/has + V3; do/does/did + базовая форма для вопросов и отрицаний Simple. Прошлые формы: was/were, had, did.",
    "items": [
      {
        "pre": "She ",
        "correct": "is working",
        "wrong": "does working",
        "post": " now.",
        "ru": "Она сейчас работает.",
        "note": "",
        "why": "Be + -ing образует Present Continuous; does не сочетается с working."
      },
      {
        "pre": "I ",
        "correct": "have finished",
        "wrong": "am finished",
        "post": " my lunch.",
        "ru": "Я закончил обед.",
        "note": "",
        "why": "Have + finished образует Present Perfect."
      },
      {
        "pre": "",
        "correct": "Did",
        "wrong": "Was",
        "post": " you call yesterday?",
        "ru": "",
        "note": "",
        "why": "Вопрос о прошлом действии call строим с Did."
      },
      {
        "pre": "He ",
        "correct": "has lost",
        "wrong": "is lost",
        "post": " his bag.",
        "ru": "",
        "note": "",
        "why": "Has + lost образует Perfect; is lost означает «потерян»."
      },
      {
        "pre": "They ",
        "correct": "were sitting",
        "wrong": "did sitting",
        "post": " outside.",
        "ru": "",
        "note": "",
        "why": "Be в прошлом + sitting: were sitting."
      },
      {
        "pre": "She ",
        "correct": "doesn't like",
        "wrong": "isn't like",
        "post": " coffee.",
        "ru": "",
        "note": "",
        "why": "В отрицании обычного глагола like требуется doesn't + like."
      }
    ]
  },
  {
    "n": 24,
    "title": "Regular and irregular verbs",
    "topic": "Формы глаголов",
    "rule": "У правильных глаголов V2 и V3 совпадают (worked). У неправильных формы запоминаются: go/went/gone, see/saw/seen, write/wrote/written. После have выбирай V3; в утвердительном Past Simple V2.",
    "items": [
      {
        "pre": "I ",
        "correct": "wrote",
        "wrong": "writed",
        "post": " a letter yesterday.",
        "ru": "Вчера я написал письмо.",
        "note": "",
        "why": "Write — неправильный глагол; V2 wrote."
      },
      {
        "pre": "She has ",
        "correct": "taken",
        "wrong": "took",
        "post": " my pen.",
        "ru": "Она взяла мою ручку.",
        "note": "",
        "why": "После has нужна V3 taken, не V2 took."
      },
      {
        "pre": "We ",
        "correct": "played",
        "wrong": "playd",
        "post": " tennis last week.",
        "ru": "",
        "note": "",
        "why": "Play — правильный глагол; V2 played."
      },
      {
        "pre": "He has ",
        "correct": "eaten",
        "wrong": "ate",
        "post": " lunch.",
        "ru": "",
        "note": "",
        "why": "Eat имеет V3 eaten, а ate — V2."
      },
      {
        "pre": "They ",
        "correct": "went",
        "wrong": "gone",
        "post": " to Spain last year.",
        "ru": "",
        "note": "",
        "why": "Last year требует Past Simple; V2 от go — went."
      },
      {
        "pre": "I've ",
        "correct": "seen",
        "wrong": "saw",
        "post": " this film.",
        "ru": "",
        "note": "",
        "why": "После have нужна V3 seen, не saw."
      }
    ]
  },
  {
    "n": 25,
    "title": "What are you doing tomorrow?",
    "topic": "Будущее через Present Continuous",
    "rule": "Present Continuous для будущего описывает уже организованную договорённость, часто с конкретным временем или местом. Форма та же, что для процесса сейчас; контекст указывает будущее.",
    "items": [
      {
        "pre": "I ",
        "correct": "am meeting",
        "wrong": "am meet",
        "post": " my dentist tomorrow.",
        "ru": "Завтра я встречаюсь с дантистом.",
        "note": "",
        "why": "Встреча запланирована на завтра: am meeting, не am meet."
      },
      {
        "pre": "We ",
        "correct": "are flying",
        "wrong": "is flying",
        "post": " to Berlin on Friday.",
        "ru": "В пятницу мы летим в Берлин.",
        "note": "",
        "why": "С we форма are flying для организованной поездки."
      },
      {
        "pre": "What ",
        "correct": "are you doing",
        "wrong": "you are doing",
        "post": " this evening?",
        "ru": "",
        "note": "",
        "why": "В вопросе о планах are перед you: What are you doing?"
      },
      {
        "pre": "She ",
        "correct": "is having",
        "wrong": "is have",
        "post": " dinner with us at seven.",
        "ru": "",
        "note": "",
        "why": "Для договорённости нужна форма is having, не is have."
      },
      {
        "pre": "They ",
        "correct": "are leaving",
        "wrong": "are leave",
        "post": " tomorrow morning.",
        "ru": "",
        "note": "",
        "why": "They требует are + leaving."
      },
      {
        "pre": "I ",
        "correct": "am not working",
        "wrong": "am not work",
        "post": " next Monday.",
        "ru": "",
        "note": "",
        "why": "В отрицании запланированного действия нужна am not + working."
      }
    ]
  },
  {
    "n": 26,
    "title": "I'm going to ...",
    "topic": "be going to",
    "rule": "Be going to + начальная форма показывает намерение или прогноз по видимым признакам. Be согласуется с подлежащим; в вопросе переносится перед ним.",
    "items": [
      {
        "pre": "I'm ",
        "correct": "going to buy",
        "wrong": "going buy",
        "post": " a desk.",
        "ru": "Я собираюсь купить стол.",
        "note": "",
        "why": "После going обязательно to + buy."
      },
      {
        "pre": "Look at the clouds! It ",
        "correct": "is going to rain",
        "wrong": "are going to rain",
        "post": ".",
        "ru": "Посмотри на облака! Похоже, будет дождь.",
        "note": "",
        "why": "В прогнозе по видимым признакам it требует is going to rain."
      },
      {
        "pre": "We ",
        "correct": "are going to cook",
        "wrong": "is going to cook",
        "post": " dinner.",
        "ru": "",
        "note": "",
        "why": "We требует are going to."
      },
      {
        "pre": "She isn't going ",
        "correct": "to drive",
        "wrong": "drive",
        "post": " tonight.",
        "ru": "",
        "note": "",
        "why": "После going нужен to drive."
      },
      {
        "pre": "",
        "correct": "Are you going to",
        "wrong": "You are going to",
        "post": " study this weekend?",
        "ru": "",
        "note": "",
        "why": "В вопросе Are ставится перед you, затем going to."
      },
      {
        "pre": "He ",
        "correct": "is going to visit",
        "wrong": "is going to visits",
        "post": " his aunt.",
        "ru": "",
        "note": "",
        "why": "После going to — базовая visit без -s."
      }
    ]
  },
  {
    "n": 27,
    "title": "will/shall 1",
    "topic": "will / shall",
    "rule": "Will + начальная форма описывает будущее, прогноз и ожидание. Won't = will not; форма не меняется по лицам. Shall иногда употребляется с I/we, прежде всего в британском английском.",
    "items": [
      {
        "pre": "I think it ",
        "correct": "will be",
        "wrong": "will is",
        "post": " sunny tomorrow.",
        "ru": "Думаю, завтра будет солнечно.",
        "note": "",
        "why": "Will требует начальную be, не is."
      },
      {
        "pre": "They ",
        "correct": "won't arrive",
        "wrong": "won't arrives",
        "post": " before nine.",
        "ru": "Они не приедут до девяти.",
        "note": "",
        "why": "После won't базовая arrive без -s."
      },
      {
        "pre": "She ",
        "correct": "will wait",
        "wrong": "wills wait",
        "post": " for us.",
        "ru": "",
        "note": "",
        "why": "Will не меняется с she; не добавляем -s."
      },
      {
        "pre": "",
        "correct": "Will you be",
        "wrong": "You will be",
        "post": " there tomorrow?",
        "ru": "",
        "note": "",
        "why": "Вопрос строится Will + you + be?"
      },
      {
        "pre": "I don't think he ",
        "correct": "will come",
        "wrong": "will comes",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После will употребляется come без -s."
      },
      {
        "pre": "The weather ",
        "correct": "will get",
        "wrong": "will getting",
        "post": " colder.",
        "ru": "",
        "note": "",
        "why": "Will требует базовую get, не getting."
      }
    ]
  },
  {
    "n": 28,
    "title": "will/shall 2",
    "topic": "will / shall",
    "rule": "Will часто выражает решение в момент речи, обещание, предложение помощи. Shall I ...? — предложить действие; Shall we ...? — предложить совместный план. После will/shall ставим начальную форму.",
    "items": [
      {
        "pre": "The phone is ringing. I ",
        "correct": "will answer",
        "wrong": "will answering",
        "post": " it.",
        "ru": "Звонит телефон. Я отвечу.",
        "note": "",
        "why": "Решение ответить на звонок принято сейчас: will + answer."
      },
      {
        "pre": "",
        "correct": "Shall I",
        "wrong": "Shall me",
        "post": " open the window?",
        "ru": "Открыть окно?",
        "note": "",
        "why": "Предложение своей помощи строим Shall I ...?, I — подлежащее."
      },
      {
        "pre": "Don't worry. I'll ",
        "correct": "help",
        "wrong": "to help",
        "post": " you.",
        "ru": "",
        "note": "",
        "why": "После I'll (= I will) нужен help без to."
      },
      {
        "pre": "",
        "correct": "Shall we",
        "wrong": "We shall",
        "post": " have lunch now?",
        "ru": "",
        "note": "",
        "why": "Совместное предложение — Shall we ...? с инверсией."
      },
      {
        "pre": "I'll ",
        "correct": "carry",
        "wrong": "carrying",
        "post": " your bag.",
        "ru": "",
        "note": "",
        "why": "После I'll употребляется carry, не carrying."
      },
      {
        "pre": "I promise I ",
        "correct": "won't forget",
        "wrong": "won't forgot",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Won't требует базовую forget, не прошедшую forgot."
      }
    ]
  },
  {
    "n": 29,
    "title": "might",
    "topic": "might",
    "rule": "Might + начальная форма выражает возможность, а не уверенность. Might not означает, что событие может не произойти. Might не меняется по лицам и не требует to.",
    "items": [
      {
        "pre": "It ",
        "correct": "might rain",
        "wrong": "might rains",
        "post": " later.",
        "ru": "Позже, возможно, пойдёт дождь.",
        "note": "",
        "why": "Might требует rain без -s."
      },
      {
        "pre": "She ",
        "correct": "might not come",
        "wrong": "might doesn't come",
        "post": " tonight.",
        "ru": "Возможно, она не придёт сегодня вечером.",
        "note": "",
        "why": "Отрицание might not come; дополнительное doesn't не нужно."
      },
      {
        "pre": "He might ",
        "correct": "be",
        "wrong": "to be",
        "post": " busy.",
        "ru": "",
        "note": "",
        "why": "После might ставится be без to."
      },
      {
        "pre": "We ",
        "correct": "might take",
        "wrong": "mights take",
        "post": " a taxi.",
        "ru": "",
        "note": "",
        "why": "Might не получает -s даже с he/she/it."
      },
      {
        "pre": "They might ",
        "correct": "stay",
        "wrong": "staying",
        "post": " at home.",
        "ru": "",
        "note": "",
        "why": "После might — базовая stay, не staying."
      },
      {
        "pre": "I ",
        "correct": "might call",
        "wrong": "might to call",
        "post": " you tomorrow.",
        "ru": "",
        "note": "",
        "why": "После might не ставим to: might call."
      }
    ]
  },
  {
    "n": 30,
    "title": "can and could",
    "topic": "can / could",
    "rule": "Can выражает умение или возможность сейчас; could — умение в прошлом. Отрицания can't/couldn't. После обоих базовая форма без to; вопросы без do.",
    "items": [
      {
        "pre": "I ",
        "correct": "can swim",
        "wrong": "can to swim",
        "post": " well.",
        "ru": "Я хорошо плаваю.",
        "note": "",
        "why": "После can базовая swim без to."
      },
      {
        "pre": "At five, she ",
        "correct": "could read",
        "wrong": "can read",
        "post": " already.",
        "ru": "В пять лет она уже умела читать.",
        "note": "",
        "why": "At five обозначает умение в прошлом, поэтому could."
      },
      {
        "pre": "He ",
        "correct": "can't drive",
        "wrong": "doesn't can drive",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Can't уже отрицательная форма can; do не требуется."
      },
      {
        "pre": "",
        "correct": "Can you",
        "wrong": "Do you can",
        "post": " hear me?",
        "ru": "",
        "note": "",
        "why": "Вопрос с can строится Can you ...?, без do."
      },
      {
        "pre": "They could ",
        "correct": "play",
        "wrong": "played",
        "post": " chess as children.",
        "ru": "",
        "note": "",
        "why": "После could нужна базовая play."
      },
      {
        "pre": "We ",
        "correct": "couldn't find",
        "wrong": "couldn't found",
        "post": " the address.",
        "ru": "",
        "note": "",
        "why": "После couldn't — базовая find, не found."
      }
    ]
  },
  {
    "n": 31,
    "title": "must mustn't don't need to",
    "topic": "must / mustn't / don't need to",
    "rule": "Must + глагол без to выражает необходимость; mustn't — запрет; don't need to — отсутствие необходимости. Запрет и необязательность не равнозначны.",
    "items": [
      {
        "pre": "You ",
        "correct": "must wear",
        "wrong": "must to wear",
        "post": " a helmet.",
        "ru": "Ты должен надеть шлем.",
        "note": "",
        "why": "После must базовая wear без to."
      },
      {
        "pre": "You ",
        "correct": "mustn't touch",
        "wrong": "mustn't to touch",
        "post": " this wire.",
        "ru": "Нельзя трогать этот провод.",
        "note": "",
        "why": "Mustn't выражает запрет; после него touch без to."
      },
      {
        "pre": "You ",
        "correct": "don't need to",
        "wrong": "doesn't need to",
        "post": " bring food.",
        "ru": "",
        "note": "",
        "why": "You требует don't need to, не doesn't."
      },
      {
        "pre": "He ",
        "correct": "must leave",
        "wrong": "must leaves",
        "post": " now.",
        "ru": "",
        "note": "",
        "why": "После must оставляем leave без -s."
      },
      {
        "pre": "We ",
        "correct": "don't need to wait",
        "wrong": "don't need wait",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "В конструкции need to необходим to перед wait."
      },
      {
        "pre": "You mustn't ",
        "correct": "park",
        "wrong": "parking",
        "post": " here.",
        "ru": "",
        "note": "",
        "why": "После mustn't нужна базовая park, не parking."
      }
    ]
  },
  {
    "n": 32,
    "title": "should",
    "topic": "should",
    "rule": "Should/shouldn't + начальная форма выражает совет или мнение о правильном действии, а не строгий приказ. Вопрос строится без do.",
    "items": [
      {
        "pre": "You ",
        "correct": "should rest",
        "wrong": "should to rest",
        "post": " today.",
        "ru": "Тебе стоит сегодня отдохнуть.",
        "note": "",
        "why": "Should + rest без to — совет."
      },
      {
        "pre": "He ",
        "correct": "shouldn't eat",
        "wrong": "shouldn't eats",
        "post": " so fast.",
        "ru": "Ему не стоит так быстро есть.",
        "note": "",
        "why": "Doesn't не нужен; после shouldn't базовая eat без -s."
      },
      {
        "pre": "",
        "correct": "Should I",
        "wrong": "Do I should",
        "post": " call her?",
        "ru": "",
        "note": "",
        "why": "Вопрос Should I ...? строится без do."
      },
      {
        "pre": "They should ",
        "correct": "check",
        "wrong": "checking",
        "post": " the price.",
        "ru": "",
        "note": "",
        "why": "После should — начальная check, не checking."
      },
      {
        "pre": "She ",
        "correct": "should take",
        "wrong": "should takes",
        "post": " a coat.",
        "ru": "",
        "note": "",
        "why": "Should + take без -s."
      },
      {
        "pre": "We ",
        "correct": "shouldn't leave",
        "wrong": "shouldn't to leave",
        "post": " yet.",
        "ru": "",
        "note": "",
        "why": "После shouldn't — leave без to."
      }
    ]
  },
  {
    "n": 33,
    "title": "I have to ...",
    "topic": "have to",
    "rule": "Have to выражает необходимость. Has to после he/she/it, had to для прошлого; отрицание don't/doesn't/didn't have to и вопросы с do/does/did. После does/did форма have.",
    "items": [
      {
        "pre": "I ",
        "correct": "have to",
        "wrong": "has to",
        "post": " work late.",
        "ru": "Мне приходится работать допоздна.",
        "note": "",
        "why": "I требует have to."
      },
      {
        "pre": "She ",
        "correct": "has to",
        "wrong": "have to",
        "post": " take the bus.",
        "ru": "Ей приходится ехать на автобусе.",
        "note": "",
        "why": "She требует has to."
      },
      {
        "pre": "Does he ",
        "correct": "have to",
        "wrong": "has to",
        "post": " pay?",
        "ru": "",
        "note": "",
        "why": "После Does используем have to, не has to."
      },
      {
        "pre": "We ",
        "correct": "had to",
        "wrong": "have to yesterday",
        "post": " wait yesterday.",
        "ru": "",
        "note": "",
        "why": "Yesterday — прошлое, поэтому had to."
      },
      {
        "pre": "They ",
        "correct": "don't have to",
        "wrong": "don't has to",
        "post": " come.",
        "ru": "",
        "note": "",
        "why": "После don't нужен have to, не has to."
      },
      {
        "pre": "Did you ",
        "correct": "have to",
        "wrong": "had to",
        "post": " leave early?",
        "ru": "",
        "note": "",
        "why": "После Did используется have to, не had to."
      }
    ]
  },
  {
    "n": 34,
    "title": "Would you like ...? I'd like ...",
    "topic": "Вежливые предложения: Would you like…?",
    "rule": "Would you like + существительное или to + глагол — вежливое предложение; I'd like — желание. Do you like спрашивает об общем предпочтении, а не о конкретном предложении.",
    "items": [
      {
        "pre": "Would you like ",
        "correct": "some tea",
        "wrong": "to some tea",
        "post": "?",
        "ru": "Хотите чаю?",
        "note": "",
        "why": "После Would you like может стоять существительное some tea без to."
      },
      {
        "pre": "I'd like ",
        "correct": "to sit",
        "wrong": "sit",
        "post": " by the window.",
        "ru": "Я хотел бы сесть у окна.",
        "note": "",
        "why": "I'd like + to + sit, когда речь о желаемом действии."
      },
      {
        "pre": "",
        "correct": "Would you like",
        "wrong": "Do you like to a",
        "post": " a coffee?",
        "ru": "",
        "note": "",
        "why": "Would you like a coffee? — вежливое предложение напитка."
      },
      {
        "pre": "She'd like ",
        "correct": "to visit",
        "wrong": "visiting",
        "post": " the museum.",
        "ru": "",
        "note": "",
        "why": "После would like перед глаголом нужен to visit."
      },
      {
        "pre": "",
        "correct": "Would you like to",
        "wrong": "Would you like",
        "post": " join us?",
        "ru": "",
        "note": "",
        "why": "Когда предлагаем действие join, перед ним необходимо to."
      },
      {
        "pre": "I'd like ",
        "correct": "a glass",
        "wrong": "to a glass",
        "post": " of water.",
        "ru": "",
        "note": "",
        "why": "Перед существительным a glass после I'd like нет to."
      }
    ]
  },
  {
    "n": 35,
    "title": "Do this! Don't do that! Let's do this!",
    "topic": "Повелительное наклонение",
    "rule": "Для просьбы или команды используем начальную форму без подлежащего; отрицание Don't + verb. Let's + verb предлагает совместное действие. Let's not + verb — предложение не делать.",
    "items": [
      {
        "pre": "",
        "correct": "Close",
        "wrong": "Closing",
        "post": " the door, please.",
        "ru": "Закрой дверь, пожалуйста.",
        "note": "",
        "why": "Команда начинается с базовой Close, не Closing."
      },
      {
        "pre": "",
        "correct": "Don't touch",
        "wrong": "Not touch",
        "post": " the paint.",
        "ru": "Не трогай краску.",
        "note": "",
        "why": "Отрицательная команда Don't + touch, а не Not touch."
      },
      {
        "pre": "",
        "correct": "Let's go",
        "wrong": "Let's to go",
        "post": " for a walk.",
        "ru": "",
        "note": "",
        "why": "Let's + начальная go без to."
      },
      {
        "pre": "",
        "correct": "Be",
        "wrong": "Being",
        "post": " careful.",
        "ru": "",
        "note": "",
        "why": "Для приказа употребляем Be careful, не Being careful."
      },
      {
        "pre": "Don't ",
        "correct": "forget",
        "wrong": "to forget",
        "post": " your bag.",
        "ru": "",
        "note": "",
        "why": "После Don't — базовая forget без to."
      },
      {
        "pre": "Let's ",
        "correct": "not wait",
        "wrong": "don't wait",
        "post": " here.",
        "ru": "",
        "note": "",
        "why": "Отрицательное предложение совместного действия: Let's not wait."
      }
    ]
  },
  {
    "n": 36,
    "title": "I used to ...",
    "topic": "used to",
    "rule": "Used to + начальная форма описывает прежнюю привычку или состояние, которого больше нет. В вопросе Did ... use to? и отрицании didn't use to нет -d после did.",
    "items": [
      {
        "pre": "I ",
        "correct": "used to live",
        "wrong": "use to lived",
        "post": " in a village.",
        "ru": "Раньше я жил в деревне.",
        "note": "",
        "why": "Used to + начальная live обозначает прошлую привычку."
      },
      {
        "pre": "She didn't ",
        "correct": "use to",
        "wrong": "used to",
        "post": " like tea.",
        "ru": "Раньше она не любила чай.",
        "note": "",
        "why": "После didn't употребляется use to без -d."
      },
      {
        "pre": "Did you ",
        "correct": "use to",
        "wrong": "used to",
        "post": " ride a bike?",
        "ru": "",
        "note": "",
        "why": "После Did — use to, не used to."
      },
      {
        "pre": "We ",
        "correct": "used to play",
        "wrong": "used to played",
        "post": " here.",
        "ru": "",
        "note": "",
        "why": "После used to нужна базовая play, не played."
      },
      {
        "pre": "He ",
        "correct": "used to be",
        "wrong": "used to was",
        "post": " shy.",
        "ru": "",
        "note": "",
        "why": "После used to нужна начальная be, не was."
      },
      {
        "pre": "They didn't use to ",
        "correct": "travel",
        "wrong": "travelled",
        "post": " much.",
        "ru": "",
        "note": "",
        "why": "После use to — базовая travel."
      }
    ]
  },
  {
    "n": 37,
    "title": "there is there are",
    "topic": "there is / there are",
    "rule": "There is/are сообщает, что нечто существует или находится где-то. Is с единственным и неисчисляемым, are с множественным. Вопрос Is/Are there; отрицание there isn't/aren't.",
    "items": [
      {
        "pre": "",
        "correct": "There is",
        "wrong": "There are",
        "post": " a chair by the door.",
        "ru": "У двери есть стул.",
        "note": "",
        "why": "A chair — один предмет, поэтому There is."
      },
      {
        "pre": "",
        "correct": "There are",
        "wrong": "There is",
        "post": " three lamps in the room.",
        "ru": "В комнате три лампы.",
        "note": "",
        "why": "Three lamps — множественное число, поэтому There are."
      },
      {
        "pre": "Is there ",
        "correct": "a",
        "wrong": "are a",
        "post": " bank nearby?",
        "ru": "",
        "note": "",
        "why": "Вопрос Is there a bank? содержит a перед согласным звуком b; дополнительное are не нужно."
      },
      {
        "pre": "There ",
        "correct": "isn't",
        "wrong": "aren't",
        "post": " any juice.",
        "ru": "",
        "note": "",
        "why": "Juice — неисчисляемое, поэтому There isn't."
      },
      {
        "pre": "",
        "correct": "Are there",
        "wrong": "There are",
        "post": " any seats left?",
        "ru": "",
        "note": "",
        "why": "Вопрос с seats требует Are there, не There are."
      },
      {
        "pre": "There ",
        "correct": "are",
        "wrong": "is",
        "post": " two cats outside.",
        "ru": "",
        "note": "",
        "why": "Two cats — множественное число, поэтому are."
      }
    ]
  },
  {
    "n": 38,
    "title": "there was/were there has/have been there will be",
    "topic": "there is / there are",
    "rule": "Другие времена конструкции there: was/were в прошлом; has/have been для Present Perfect; will be в будущем. Число существительного влияет на was/were и has/have.",
    "items": [
      {
        "pre": "There ",
        "correct": "was",
        "wrong": "were",
        "post": " a storm last night.",
        "ru": "Прошлой ночью была буря.",
        "note": "",
        "why": "A storm — одна буря в прошлом, поэтому was."
      },
      {
        "pre": "There ",
        "correct": "will be",
        "wrong": "will is",
        "post": " a meeting tomorrow.",
        "ru": "Завтра будет собрание.",
        "note": "",
        "why": "В будущем there will be; после will базовая be."
      },
      {
        "pre": "There ",
        "correct": "were",
        "wrong": "was",
        "post": " many visitors last week.",
        "ru": "",
        "note": "",
        "why": "Many visitors — множественное число, поэтому were."
      },
      {
        "pre": "There ",
        "correct": "has been",
        "wrong": "have been",
        "post": " an accident.",
        "ru": "",
        "note": "",
        "why": "An accident — одно событие, поэтому has been."
      },
      {
        "pre": "There ",
        "correct": "have been",
        "wrong": "has been",
        "post": " two delays.",
        "ru": "",
        "note": "",
        "why": "Two delays — множественное число, поэтому have been."
      },
      {
        "pre": "",
        "correct": "Was there",
        "wrong": "Were there",
        "post": " a cafe here?",
        "ru": "",
        "note": "",
        "why": "A cafe — единственное число, поэтому Was there ...?"
      }
    ]
  },
  {
    "n": 39,
    "title": "It ...",
    "topic": "it",
    "rule": "It как формальное подлежащее используется для времени, погоды, дня и расстояния. В русском подлежащее часто опускается. Не путай с there is, которое сообщает о наличии предмета.",
    "items": [
      {
        "pre": "",
        "correct": "It's",
        "wrong": "There's",
        "post": " cold outside.",
        "ru": "На улице холодно.",
        "note": "",
        "why": "Для погоды требуется формальное it: It's cold."
      },
      {
        "pre": "",
        "correct": "It's",
        "wrong": "There are",
        "post": " half past six.",
        "ru": "Половина седьмого.",
        "note": "",
        "why": "Для обозначения времени используется it is, а не there are."
      },
      {
        "pre": "",
        "correct": "It is",
        "wrong": "There is",
        "post": " Monday today.",
        "ru": "",
        "note": "",
        "why": "День недели выражается It is Monday."
      },
      {
        "pre": "",
        "correct": "It is",
        "wrong": "Is",
        "post": " ten kilometres to the town.",
        "ru": "",
        "note": "",
        "why": "Для расстояния нужно формальное подлежащее it."
      },
      {
        "pre": "",
        "correct": "It was",
        "wrong": "There was",
        "post": " windy yesterday.",
        "ru": "",
        "note": "",
        "why": "О погоде в прошлом говорим It was windy."
      },
      {
        "pre": "",
        "correct": "It takes",
        "wrong": "There takes",
        "post": " an hour to get there.",
        "ru": "",
        "note": "",
        "why": "Время на дорогу: It takes + период."
      }
    ]
  },
  {
    "n": 40,
    "title": "I am, I don't etc.",
    "topic": "Вспомогательные глаголы и краткие ответы",
    "rule": "Вспомогательный глагол заменяет уже названную конструкцию: be, do/does/did, have/has, can/will. В краткой реплике повторять смысловой глагол не нужно; выбирай форму по времени и подлежащему.",
    "items": [
      {
        "pre": "I like tea, but Sam ",
        "correct": "doesn't",
        "wrong": "isn't",
        "post": ".",
        "ru": "Я люблю чай, а Сэм нет.",
        "note": "",
        "why": "Like в Present Simple заменяем вспомогательным does; отрицание doesn't."
      },
      {
        "pre": "She's tired, but I ",
        "correct": "am not",
        "wrong": "do not",
        "post": ".",
        "ru": "Она устала, а я нет.",
        "note": "",
        "why": "После She's tired повторяем be: I am not."
      },
      {
        "pre": "He can swim, but I ",
        "correct": "can't",
        "wrong": "don't",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Can заменяем его отрицательной формой can't."
      },
      {
        "pre": "I haven't eaten, but they ",
        "correct": "have",
        "wrong": "are",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Have в Perfect повторяем без основного глагола: they have."
      },
      {
        "pre": "We went out, but Nina ",
        "correct": "didn't",
        "wrong": "doesn't",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Went — Past Simple; краткое отрицание Nina didn't."
      },
      {
        "pre": "I'll come, but he ",
        "correct": "won't",
        "wrong": "doesn't",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Will в кратком отрицании заменяем won't."
      }
    ]
  },
  {
    "n": 41,
    "title": "Have you? Are you? Don't you? etc.",
    "topic": "Вспомогательные глаголы и краткие ответы",
    "rule": "Короткие встречные вопросы показывают удивление или интерес: повторяем вспомогательный глагол, меняя лицо. После утверждения или отрицания выбираем соответствующий be/do/have/modal, а не случайный глагол. В разделительных вопросах после утверждения отрицательная форма, после отрицания — утвердительная.",
    "items": [
      {
        "pre": "I'm moving to Leeds. — ",
        "correct": "Are you",
        "wrong": "Do you",
        "post": "?",
        "ru": "Я переезжаю в Лидс. — Правда?",
        "note": "",
        "why": "I'm moving содержит am; встречный вопрос к you — Are you?"
      },
      {
        "pre": "I didn't see it. — ",
        "correct": "Didn't you",
        "wrong": "Weren't you",
        "post": "?",
        "ru": "Я этого не видел. — Правда?",
        "note": "",
        "why": "В исходной реплике didn't; встречный вопрос также Didn't you?"
      },
      {
        "pre": "She's got a new job. — ",
        "correct": "Has she",
        "wrong": "Does she got",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "She's got = she has got, поэтому Has she?"
      },
      {
        "pre": "You like it, ",
        "correct": "don't you",
        "wrong": "aren't you",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "После утвердительного Present Simple с you разделительный вопрос — don't you?"
      },
      {
        "pre": "He isn't here, ",
        "correct": "is he",
        "wrong": "does he",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "После отрицательного isn't требуется утвердительное is he?"
      },
      {
        "pre": "You've met her, ",
        "correct": "haven't you",
        "wrong": "don't you",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "You've met содержит have; разделительный вопрос — haven't you?"
      }
    ]
  },
  {
    "n": 42,
    "title": "too/either so am I / neither do I etc.",
    "topic": "Вспомогательные глаголы и краткие ответы",
    "rule": "Too добавляют к утверждению, either — к отрицанию: I do too / I don't either. So + вспомогательный + подлежащее выражает совпадение утверждения; neither — отрицания. Форма зависит от исходного глагола.",
    "items": [
      {
        "pre": "I'm cold. — ",
        "correct": "So am I",
        "wrong": "So do I",
        "post": ".",
        "ru": "Мне холодно. — Мне тоже.",
        "note": "",
        "why": "I'm cold содержит am, поэтому совпадение So am I."
      },
      {
        "pre": "I don't like fish. — ",
        "correct": "Neither do I",
        "wrong": "Neither am I",
        "post": ".",
        "ru": "Я не люблю рыбу. — Я тоже.",
        "note": "",
        "why": "Отрицание don't like требует Neither do I."
      },
      {
        "pre": "She can swim. I can ",
        "correct": "too",
        "wrong": "either",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Too присоединяется к утвердительному I can."
      },
      {
        "pre": "He isn't ready. I'm not ready ",
        "correct": "either",
        "wrong": "too",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Either употребляется при отрицании I'm not ready."
      },
      {
        "pre": "I went home early. — ",
        "correct": "So did I",
        "wrong": "So do I",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Went — прошлое, поэтому So did I."
      },
      {
        "pre": "I haven't eaten. — ",
        "correct": "Neither have I",
        "wrong": "Neither do I",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Haven't eaten — Perfect, поэтому Neither have I."
      }
    ]
  },
  {
    "n": 43,
    "title": "isn't, haven't, don't etc. (negatives)",
    "topic": "Вспомогательные глаголы и краткие ответы",
    "rule": "Отрицание строится с not после be, have в Perfect и модального глагола. Для смысловых глаголов Simple используем don't/doesn't/didn't + базовую форму. Нельзя добавлять do к be или can.",
    "items": [
      {
        "pre": "She ",
        "correct": "isn't working",
        "wrong": "doesn't working",
        "post": " today.",
        "ru": "Она сегодня не работает.",
        "note": "",
        "why": "Для Continuous отрицание строится с be: isn't working."
      },
      {
        "pre": "We ",
        "correct": "haven't finished",
        "wrong": "don't finished",
        "post": " yet.",
        "ru": "Мы ещё не закончили.",
        "note": "",
        "why": "Present Perfect требует haven't + V3 finished."
      },
      {
        "pre": "He ",
        "correct": "can't come",
        "wrong": "doesn't can come",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Can't — отрицательная форма can; do не добавляется."
      },
      {
        "pre": "I ",
        "correct": "didn't buy",
        "wrong": "didn't bought",
        "post": " it.",
        "ru": "",
        "note": "",
        "why": "После didn't нужна базовая buy."
      },
      {
        "pre": "They ",
        "correct": "aren't",
        "wrong": "don't are",
        "post": " ready.",
        "ru": "",
        "note": "",
        "why": "Be отрицается напрямую: aren't ready."
      },
      {
        "pre": "My brother ",
        "correct": "doesn't smoke",
        "wrong": "doesn't smokes",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После doesn't смысловой глагол smoke без -s."
      }
    ]
  },
  {
    "n": 44,
    "title": "is it ...? have you ...? do they ...? etc. (questions 1)",
    "topic": "Вопросы",
    "rule": "Общие вопросы строятся перестановкой вспомогательного be/have/modal перед подлежащим. В Simple без вспомогательного добавляем do/does/did. С вопросительным словом оно ставится первым.",
    "items": [
      {
        "pre": "",
        "correct": "Has Mia",
        "wrong": "Does Mia has",
        "post": " arrived?",
        "ru": "Мия приехала?",
        "note": "",
        "why": "В Perfect вспомогательный has переносится перед Mia."
      },
      {
        "pre": "",
        "correct": "Do you",
        "wrong": "Are you",
        "post": " like coffee?",
        "ru": "Ты любишь кофе?",
        "note": "",
        "why": "Like — обычный глагол в Present Simple, поэтому Do you ...?"
      },
      {
        "pre": "",
        "correct": "Is he",
        "wrong": "Does he",
        "post": " sleeping?",
        "ru": "",
        "note": "",
        "why": "В Continuous Is переносится перед he."
      },
      {
        "pre": "Where ",
        "correct": "did you go",
        "wrong": "you went",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "В вопросе с where и Past Simple нужен did + you + go."
      },
      {
        "pre": "",
        "correct": "Can she",
        "wrong": "Does she can",
        "post": " swim?",
        "ru": "",
        "note": "",
        "why": "В вопросе Can ставится перед she без do."
      },
      {
        "pre": "What ",
        "correct": "are they doing",
        "wrong": "they are doing",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "Вопросительный порядок What + are + they + doing."
      }
    ]
  },
  {
    "n": 45,
    "title": "Who saw you? Who did you see? (questions 2)",
    "topic": "Вопросы",
    "rule": "Если who/what — подлежащее (кто совершил действие), do/does/did не нужны. Если это дополнение (кого/что), вопрос строится с обычным вспомогательным глаголом.",
    "items": [
      {
        "pre": "Who ",
        "correct": "called you",
        "wrong": "did called you",
        "post": "?",
        "ru": "Кто тебе позвонил?",
        "note": "",
        "why": "Who — подлежащее, поэтому обычная прошедшая форма called без did."
      },
      {
        "pre": "Who ",
        "correct": "did you call",
        "wrong": "you called",
        "post": "?",
        "ru": "Кому ты позвонил?",
        "note": "",
        "why": "Who — дополнение; вопрос требует did + you + call."
      },
      {
        "pre": "What ",
        "correct": "happened",
        "wrong": "did happened",
        "post": " yesterday?",
        "ru": "",
        "note": "",
        "why": "What — подлежащее действия, поэтому happened без did."
      },
      {
        "pre": "Who ",
        "correct": "lives",
        "wrong": "live you",
        "post": " upstairs?",
        "ru": "",
        "note": "",
        "why": "Who — подлежащее; в учебной модели в третьем лице lives."
      },
      {
        "pre": "What ",
        "correct": "did she buy",
        "wrong": "she bought",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "What — дополнение, поэтому did + she + buy."
      },
      {
        "pre": "Who ",
        "correct": "helped Tom",
        "wrong": "did Tom helped",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "Who — подлежащее действия помогать; Past Simple helped."
      }
    ]
  },
  {
    "n": 46,
    "title": "Who is she talking to? What is it like? (questions 3)",
    "topic": "Вопросы",
    "rule": "Предлог часто остаётся в конце вопроса: Who ... to? / What ... for? What is ... like? просит описать свойства, а не предпочтения. How is ...? обычно спрашивает о состоянии.",
    "items": [
      {
        "pre": "Who are you waiting ",
        "correct": "for",
        "wrong": "to",
        "post": "?",
        "ru": "Кого ты ждёшь?",
        "note": "",
        "why": "Wait for означает ждать кого-либо; for остаётся в конце вопроса."
      },
      {
        "pre": "What ",
        "correct": "is your flat like",
        "wrong": "does your flat like",
        "post": "?",
        "ru": "Какая у тебя квартира?",
        "note": "",
        "why": "What is ... like? просит описать квартиру, а не спрашивает, что она любит."
      },
      {
        "pre": "What are they talking ",
        "correct": "about",
        "wrong": "to",
        "post": "?",
        "ru": "",
        "note": "О чём они разговаривают?",
        "why": "Talk about означает обсуждать что-либо."
      },
      {
        "pre": "Who did you go ",
        "correct": "with",
        "wrong": "at",
        "post": " yesterday?",
        "ru": "",
        "note": "",
        "why": "Go with somebody означает идти с кем-то; предлог with остаётся в конце вопроса."
      },
      {
        "pre": "Who is Mia speaking ",
        "correct": "to",
        "wrong": "at",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "Speak to somebody означает разговаривать с кем-либо."
      },
      {
        "pre": "What was the hotel ",
        "correct": "like",
        "wrong": "likes",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "Для описания отеля в прошлом используется What was ... like?"
      }
    ]
  },
  {
    "n": 47,
    "title": "What ...? Which ...? How ...? (questions 4)",
    "topic": "Вопросы",
    "rule": "What спрашивает о предмете/типе, which — о выборе из известного набора. How + прилагательное/наречие спрашивает о размере, возрасте, частоте, цене и т. п. How many — число, how much — объём или цена.",
    "items": [
      {
        "pre": "",
        "correct": "What",
        "wrong": "How",
        "post": " colour is your coat?",
        "ru": "Какого цвета твоё пальто?",
        "note": "",
        "why": "What colour — вопрос о цвете предмета."
      },
      {
        "pre": "",
        "correct": "Which",
        "wrong": "How",
        "post": " of these two books do you want?",
        "ru": "Какую из этих двух книг ты хочешь?",
        "note": "",
        "why": "Which выбирает из двух названных книг."
      },
      {
        "pre": "How ",
        "correct": "old",
        "wrong": "age",
        "post": " is your son?",
        "ru": "",
        "note": "",
        "why": "How old спрашивает возраст человека."
      },
      {
        "pre": "How ",
        "correct": "much",
        "wrong": "many",
        "post": " is this ticket?",
        "ru": "",
        "note": "",
        "why": "How much спрашивает цену билета."
      },
      {
        "pre": "What ",
        "correct": "kind",
        "wrong": "like",
        "post": " of music do you listen to?",
        "ru": "",
        "note": "",
        "why": "What kind of означает «какой вид»."
      },
      {
        "pre": "How ",
        "correct": "often",
        "wrong": "many",
        "post": " do you go swimming?",
        "ru": "",
        "note": "",
        "why": "How often спрашивает частоту действия."
      }
    ]
  },
  {
    "n": 48,
    "title": "How long does it take ...?",
    "topic": "Вопросы",
    "rule": "How long does it take...? спрашивает о длительности действия. It takes + время (+ лицо) + to + глагол; Past: did it take / it took; Future: will it take.",
    "items": [
      {
        "pre": "How long ",
        "correct": "does it take",
        "wrong": "it takes",
        "post": " to walk there?",
        "ru": "Сколько времени идти туда?",
        "note": "",
        "why": "Прямой вопрос требует How long does it take, не прямой порядок."
      },
      {
        "pre": "It ",
        "correct": "takes",
        "wrong": "take",
        "post": " me twenty minutes to get ready.",
        "ru": "Мне требуется двадцать минут, чтобы собраться.",
        "note": "",
        "why": "It — единственное число, поэтому takes."
      },
      {
        "pre": "How long ",
        "correct": "did it take",
        "wrong": "did it took",
        "post": " yesterday?",
        "ru": "",
        "note": "",
        "why": "Did уже обозначает прошлое; после него take."
      },
      {
        "pre": "It took her an hour ",
        "correct": "to finish",
        "wrong": "finishing",
        "post": " the task.",
        "ru": "",
        "note": "",
        "why": "В модели it took her an hour to finish инфинитив обозначает действие, занявшее время."
      },
      {
        "pre": "How long ",
        "correct": "will it take",
        "wrong": "it will take",
        "post": " to drive there?",
        "ru": "",
        "note": "",
        "why": "В будущем Will ставится перед it: How long will it take?"
      },
      {
        "pre": "It ",
        "correct": "took",
        "wrong": "taked",
        "post": " two days to repair the roof.",
        "ru": "",
        "note": "",
        "why": "Прошедшая форма take — took."
      }
    ]
  },
  {
    "n": 49,
    "title": "Do you know where ...? I don't know what ... etc.",
    "topic": "Вопросы",
    "rule": "В косвенном вопросе после Do you know / I don't know / Can you tell me сохраняем порядок подлежащее + глагол без инверсии. Если вопрос без вопросительного слова, используем if/whether.",
    "items": [
      {
        "pre": "Do you know where ",
        "correct": "the station is",
        "wrong": "is the station",
        "post": "?",
        "ru": "Ты знаешь, где вокзал?",
        "note": "",
        "why": "В косвенном вопросе where the station is — прямой порядок подлежащего и глагола."
      },
      {
        "pre": "I don't know when ",
        "correct": "she arrives",
        "wrong": "does she arrive",
        "post": ".",
        "ru": "Я не знаю, когда она приезжает.",
        "note": "",
        "why": "После I don't know вопросительная часть сохраняет прямой порядок she arrives."
      },
      {
        "pre": "Can you tell me what ",
        "correct": "this means",
        "wrong": "does this mean",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "В косвенном вопросе what this means нет do/does."
      },
      {
        "pre": "I don't know ",
        "correct": "if",
        "wrong": "who if",
        "post": " he's at home.",
        "ru": "",
        "note": "",
        "why": "Для неизвестного ответа «да/нет» используется if, а не who if."
      },
      {
        "pre": "Do you know how much ",
        "correct": "it costs",
        "wrong": "does it cost",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "После Do you know how much — it costs, не does it cost."
      },
      {
        "pre": "I wonder why ",
        "correct": "they left",
        "wrong": "did they leave",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После I wonder why сохраняется they left без did."
      }
    ]
  },
  {
    "n": 50,
    "title": "She said that ... He told me that ...",
    "topic": "Reported Speech",
    "rule": "В косвенной речи say + (that), tell + лицо + (that). При рассказе о прошлом часто сдвигаем время: am/is → was, are → were, do → did, will → would, can → could. Учитываем смену местоимений.",
    "items": [
      {
        "pre": "He said that he ",
        "correct": "was",
        "wrong": "were",
        "post": " tired.",
        "ru": "Он сказал, что устал.",
        "note": "",
        "why": "He в прошлом требует was; исходное состояние передано косвенной речью."
      },
      {
        "pre": "She ",
        "correct": "told me",
        "wrong": "said me",
        "post": " that she was busy.",
        "ru": "Она сказала мне, что занята.",
        "note": "",
        "why": "Tell требует дополнение: told me; say не употребляется как said me."
      },
      {
        "pre": "They said they ",
        "correct": "were",
        "wrong": "was",
        "post": " late.",
        "ru": "",
        "note": "",
        "why": "They требует were."
      },
      {
        "pre": "He told ",
        "correct": "us",
        "wrong": "we",
        "post": " that he lived nearby.",
        "ru": "",
        "note": "",
        "why": "После told нужен объект us, не подлежащее we."
      },
      {
        "pre": "She said she ",
        "correct": "could",
        "wrong": "can to",
        "post": " help.",
        "ru": "",
        "note": "",
        "why": "Could — типичная прошедшая форма can в косвенной речи; can to неверно."
      },
      {
        "pre": "He ",
        "correct": "said",
        "wrong": "told",
        "post": " that he didn't know.",
        "ru": "",
        "note": "",
        "why": "Без дополнения о получателе используем said that, а не told that."
      }
    ]
  },
  {
    "n": 51,
    "title": "work/working go/going do/doing",
    "topic": "Формы -ing и to + глагол",
    "rule": "Начальная форма используется после will, can, must и do/does/did; to + форма после want и need; -ing после be в Continuous. Выбор зависит от предшествующего слова, а не просто смысла.",
    "items": [
      {
        "pre": "He can ",
        "correct": "draw",
        "wrong": "to draw",
        "post": " well.",
        "ru": "Он умеет хорошо рисовать.",
        "note": "",
        "why": "После can — базовая draw без to."
      },
      {
        "pre": "She is ",
        "correct": "working",
        "wrong": "work",
        "post": " now.",
        "ru": "Она сейчас работает.",
        "note": "",
        "why": "После is для процесса нужна форма working."
      },
      {
        "pre": "I want ",
        "correct": "to leave",
        "wrong": "leaving",
        "post": " early.",
        "ru": "",
        "note": "",
        "why": "Want + to-infinitive: to leave."
      },
      {
        "pre": "Did you ",
        "correct": "go",
        "wrong": "went",
        "post": " there?",
        "ru": "",
        "note": "",
        "why": "После Did используется go, не went."
      },
      {
        "pre": "We must ",
        "correct": "be",
        "wrong": "to be",
        "post": " careful.",
        "ru": "",
        "note": "",
        "why": "После must употребляется be без to."
      },
      {
        "pre": "He's ",
        "correct": "going",
        "wrong": "go",
        "post": " home.",
        "ru": "",
        "note": "",
        "why": "He's + going обозначает действие сейчас."
      }
    ]
  },
  {
    "n": 52,
    "title": "to ... (I want to do) and -ing (I enjoy doing)",
    "topic": "Формы -ing и to + глагол",
    "rule": "Одни глаголы требуют to-infinitive (want, decide, hope, plan), другие -ing (enjoy, finish, mind). Like/love могут употребляться с обоими в подходящем контексте. Не добавляй to перед -ing.",
    "items": [
      {
        "pre": "I decided ",
        "correct": "to stay",
        "wrong": "staying",
        "post": " at home.",
        "ru": "Я решил остаться дома.",
        "note": "",
        "why": "Decide сочетается с to-infinitive: decided to stay."
      },
      {
        "pre": "She enjoys ",
        "correct": "drawing",
        "wrong": "to drawing",
        "post": ".",
        "ru": "Она любит рисовать.",
        "note": "",
        "why": "Enjoy требует форму -ing: drawing."
      },
      {
        "pre": "He finished ",
        "correct": "reading",
        "wrong": "to read",
        "post": " the book.",
        "ru": "",
        "note": "",
        "why": "Finish сочетается с -ing: reading."
      },
      {
        "pre": "We hope ",
        "correct": "to see",
        "wrong": "seeing",
        "post": " you soon.",
        "ru": "",
        "note": "",
        "why": "Hope требует to-infinitive: to see."
      },
      {
        "pre": "Do you mind ",
        "correct": "waiting",
        "wrong": "to wait",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "После mind используется -ing: waiting."
      },
      {
        "pre": "They plan ",
        "correct": "to move",
        "wrong": "moving",
        "post": " next year.",
        "ru": "",
        "note": "",
        "why": "Plan сочетается с to-infinitive: to move."
      }
    ]
  },
  {
    "n": 53,
    "title": "I want you to ... I told you to ...",
    "topic": "Глагол + объект + to",
    "rule": "Want, ask, tell + дополнение (me/him/her/us/them) + to + глагол. Tell me to wait — велеть мне подождать; want me to wait — хотеть, чтобы я подождал. Make/let + дополнение + базовая форма без to.",
    "items": [
      {
        "pre": "I want ",
        "correct": "you to stay",
        "wrong": "you stay",
        "post": " here.",
        "ru": "Я хочу, чтобы ты остался здесь.",
        "note": "",
        "why": "Want + you + to stay: объект и инфинитив с to."
      },
      {
        "pre": "She told ",
        "correct": "me to wait",
        "wrong": "I to wait",
        "post": ".",
        "ru": "Она сказала мне подождать.",
        "note": "",
        "why": "После told используется объект me, не I."
      },
      {
        "pre": "He asked us ",
        "correct": "to help",
        "wrong": "helping",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Ask + us + to help: просьба к людям."
      },
      {
        "pre": "My boss wants me ",
        "correct": "to call",
        "wrong": "call",
        "post": " him.",
        "ru": "",
        "note": "",
        "why": "Want + me + to call обозначает желание, чтобы я позвонил."
      },
      {
        "pre": "Let me ",
        "correct": "explain",
        "wrong": "to explain",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После let me — начальная explain без to."
      },
      {
        "pre": "They made him ",
        "correct": "apologise",
        "wrong": "to apologise",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После make + him употребляется apologise без to."
      }
    ]
  },
  {
    "n": 54,
    "title": "I went to the shop to ...",
    "topic": "Инфинитив цели",
    "rule": "Чтобы объяснить цель действия, ставим to + начальная форма: I went out to buy bread. Это ответ на вопрос why. Не используем for + глагол; for + существительное обозначает цель или назначение.",
    "items": [
      {
        "pre": "I went to the market ",
        "correct": "to buy",
        "wrong": "for buy",
        "post": " fruit.",
        "ru": "Я пошёл на рынок купить фрукты.",
        "note": "",
        "why": "To buy выражает цель похода; for buy не является правильным инфинитивом."
      },
      {
        "pre": "She called me ",
        "correct": "to ask",
        "wrong": "for ask",
        "post": " a question.",
        "ru": "Она позвонила мне, чтобы задать вопрос.",
        "note": "",
        "why": "To ask обозначает цель звонка."
      },
      {
        "pre": "He stopped ",
        "correct": "to rest",
        "wrong": "for rest",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "To rest обозначает цель остановки."
      },
      {
        "pre": "We use this knife ",
        "correct": "to cut",
        "wrong": "to cutting",
        "post": " bread.",
        "ru": "",
        "note": "",
        "why": "После to в инфинитиве цели нужна начальная cut."
      },
      {
        "pre": "I came here ",
        "correct": "to see",
        "wrong": "for see",
        "post": " you.",
        "ru": "",
        "note": "",
        "why": "To see означает «чтобы увидеть»; for see не употребляется."
      },
      {
        "pre": "They went out ",
        "correct": "for a walk",
        "wrong": "for walk",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "For + a walk — существительное со своим артиклем."
      }
    ]
  },
  {
    "n": 55,
    "title": "go to ... go on ... go for ... go -ing",
    "topic": "Устойчивые конструкции с go",
    "rule": "Go to + место/мероприятие; go on + holiday/trip; go for + walk/run/meal; go + -ing для занятий (shopping, swimming). Исключение go home без to.",
    "items": [
      {
        "pre": "We went ",
        "correct": "to",
        "wrong": "on",
        "post": " the museum.",
        "ru": "Мы пошли в музей.",
        "note": "",
        "why": "Go to + место, поэтому to the museum."
      },
      {
        "pre": "She goes ",
        "correct": "swimming",
        "wrong": "to swimming",
        "post": " on Sundays.",
        "ru": "Она ходит плавать по воскресеньям.",
        "note": "",
        "why": "Go swimming — устойчивое сочетание go + -ing."
      },
      {
        "pre": "They went ",
        "correct": "on",
        "wrong": "to",
        "post": " holiday.",
        "ru": "",
        "note": "",
        "why": "Go on holiday — устойчивое сочетание с on."
      },
      {
        "pre": "I'm going ",
        "correct": "for a walk",
        "wrong": "to a walk",
        "post": " after lunch.",
        "ru": "",
        "note": "",
        "why": "Go for a walk — устойчивое сочетание с for."
      },
      {
        "pre": "He went ",
        "correct": "home",
        "wrong": "to home",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После go home предлог to не ставится."
      },
      {
        "pre": "Let's go ",
        "correct": "shopping",
        "wrong": "to shopping",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Go shopping — go + -ing, без to."
      }
    ]
  },
  {
    "n": 56,
    "title": "get",
    "topic": "get",
    "rule": "Get + существительное означает получить, купить, найти; get + прилагательное — стать; get to + место — добраться; get home без to. Get on/off — сесть/выйти из транспорта.",
    "items": [
      {
        "pre": "It's ",
        "correct": "getting",
        "wrong": "getting to",
        "post": " dark.",
        "ru": "Темнеет.",
        "note": "",
        "why": "Get + adjective означает становиться: getting dark."
      },
      {
        "pre": "What time did you ",
        "correct": "get home",
        "wrong": "get to home",
        "post": "?",
        "ru": "Когда ты добрался домой?",
        "note": "",
        "why": "С направлением домой употребляем get home без to."
      },
      {
        "pre": "I ",
        "correct": "got",
        "wrong": "getted",
        "post": " a letter yesterday.",
        "ru": "",
        "note": "",
        "why": "Past Simple от get — got."
      },
      {
        "pre": "She got ",
        "correct": "to",
        "wrong": "at",
        "post": " the station at seven.",
        "ru": "",
        "note": "",
        "why": "Get to + конкретное место означает добраться."
      },
      {
        "pre": "We got ",
        "correct": "off",
        "wrong": "out",
        "post": " the train.",
        "ru": "",
        "note": "",
        "why": "С поездом используется get off the train."
      },
      {
        "pre": "He is getting ",
        "correct": "better",
        "wrong": "to better",
        "post": " now.",
        "ru": "",
        "note": "",
        "why": "Get + comparative better означает улучшаться."
      }
    ]
  },
  {
    "n": 57,
    "title": "do and make",
    "topic": "do и make",
    "rule": "Do обычно употребляется с действиями, работой, обязанностями: do homework, do the shopping. Make — создать или получить результат: make a cake, make a mistake. Устойчивые сочетания нужно запоминать.",
    "items": [
      {
        "pre": "I need to ",
        "correct": "do",
        "wrong": "make",
        "post": " my homework.",
        "ru": "Мне нужно сделать домашнее задание.",
        "note": "",
        "why": "Do homework — устойчивое сочетание с do."
      },
      {
        "pre": "She ",
        "correct": "made",
        "wrong": "did",
        "post": " a cake yesterday.",
        "ru": "Вчера она испекла торт.",
        "note": "",
        "why": "Make a cake — приготовить, создать торт; Past Simple made."
      },
      {
        "pre": "Don't ",
        "correct": "make",
        "wrong": "do",
        "post": " a noise.",
        "ru": "",
        "note": "",
        "why": "Make a noise — устойчивое сочетание."
      },
      {
        "pre": "He ",
        "correct": "does",
        "wrong": "makes",
        "post": " the washing-up every evening.",
        "ru": "",
        "note": "",
        "why": "Do the washing-up — выполнять домашнюю работу; he does."
      },
      {
        "pre": "We ",
        "correct": "made",
        "wrong": "did",
        "post": " a mistake.",
        "ru": "",
        "note": "",
        "why": "Make a mistake — совершить ошибку."
      },
      {
        "pre": "Can you ",
        "correct": "do",
        "wrong": "make",
        "post": " me a favour?",
        "ru": "",
        "note": "",
        "why": "Do somebody a favour — оказать услугу."
      }
    ]
  },
  {
    "n": 58,
    "title": "have",
    "topic": "have в устойчивых выражениях",
    "rule": "Have/have got обозначает обладание. Для действий и событий (have breakfast, have a shower, have a good time) используем have, а не have got. С действиями возможны Continuous и прошедшие формы.",
    "items": [
      {
        "pre": "We ",
        "correct": "have",
        "wrong": "have got",
        "post": " lunch at noon every day.",
        "ru": "Мы обедаем каждый день в полдень.",
        "note": "",
        "why": "Для регулярного приёма пищи используется have lunch, а не have got lunch."
      },
      {
        "pre": "She's ",
        "correct": "having",
        "wrong": "has got",
        "post": " a shower now.",
        "ru": "Она сейчас принимает душ.",
        "note": "",
        "why": "Процесс принятия душа: be + having a shower."
      },
      {
        "pre": "Did you ",
        "correct": "have",
        "wrong": "have got",
        "post": " a good time?",
        "ru": "",
        "note": "",
        "why": "В вопросе после Did нужна базовая have; have got описывает обладание."
      },
      {
        "pre": "I ",
        "correct": "had",
        "wrong": "had got",
        "post": " breakfast at seven.",
        "ru": "",
        "note": "",
        "why": "Had breakfast — прошедшая форма действия; had got не нужно."
      },
      {
        "pre": "Let's ",
        "correct": "have",
        "wrong": "have got",
        "post": " a break.",
        "ru": "",
        "note": "",
        "why": "Have a break означает отдохнуть; have got — обладание."
      },
      {
        "pre": "He is ",
        "correct": "having",
        "wrong": "has",
        "post": " a party tonight.",
        "ru": "",
        "note": "",
        "why": "Continuous требует having, а не has после is."
      }
    ]
  },
  {
    "n": 59,
    "title": "I/me he/him they/them etc.",
    "topic": "Местоимения и притяжательность",
    "rule": "I/he/she/we/they — подлежащее; me/him/her/us/them — дополнение после глагола или предлога. You и it одинаковы в обеих ролях.",
    "items": [
      {
        "pre": "",
        "correct": "She",
        "wrong": "Her",
        "post": " knows my brother.",
        "ru": "Она знает моего брата.",
        "note": "",
        "why": "Перед knows нужно подлежащее She, не Her."
      },
      {
        "pre": "Please wait for ",
        "correct": "me",
        "wrong": "I",
        "post": ".",
        "ru": "Пожалуйста, подожди меня.",
        "note": "",
        "why": "После предлога for нужна объектная форма me."
      },
      {
        "pre": "I saw ",
        "correct": "him",
        "wrong": "he",
        "post": " yesterday.",
        "ru": "",
        "note": "",
        "why": "После saw употребляется объектная форма him."
      },
      {
        "pre": "Can you help ",
        "correct": "us",
        "wrong": "we",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "После help нужен объект us."
      },
      {
        "pre": "",
        "correct": "They",
        "wrong": "Them",
        "post": " live nearby.",
        "ru": "",
        "note": "",
        "why": "Перед live нужно подлежащее They."
      },
      {
        "pre": "I'll call ",
        "correct": "her",
        "wrong": "she",
        "post": " later.",
        "ru": "",
        "note": "",
        "why": "После call ставится объект her."
      }
    ]
  },
  {
    "n": 60,
    "title": "my/his/their etc.",
    "topic": "Местоимения и притяжательность",
    "rule": "My, your, his, her, its, our, their ставятся перед существительным и обозначают принадлежность. His/her определяются владельцем, а не родом предмета. Its без апострофа.",
    "items": [
      {
        "pre": "This is ",
        "correct": "my",
        "wrong": "me",
        "post": " notebook.",
        "ru": "Это моя тетрадь.",
        "note": "",
        "why": "Перед существительным notebook употребляется my."
      },
      {
        "pre": "Leo lost ",
        "correct": "his",
        "wrong": "her",
        "post": " phone.",
        "ru": "Лео потерял свой телефон.",
        "note": "Лео — владелец телефона.",
        "why": "Leo — владелец, поэтому his phone."
      },
      {
        "pre": "Anna is with ",
        "correct": "her",
        "wrong": "his",
        "post": " sister.",
        "ru": "",
        "note": "",
        "why": "Anna — владелица, поэтому her sister."
      },
      {
        "pre": "We like ",
        "correct": "our",
        "wrong": "us",
        "post": " new flat.",
        "ru": "",
        "note": "",
        "why": "Перед flat нужна притяжательная форма our."
      },
      {
        "pre": "The cat is eating ",
        "correct": "its",
        "wrong": "it's",
        "post": " food.",
        "ru": "",
        "note": "",
        "why": "Its означает «его/её» у животного; it's сокращает it is/has."
      },
      {
        "pre": "They sold ",
        "correct": "their",
        "wrong": "them",
        "post": " car.",
        "ru": "",
        "note": "",
        "why": "Перед car нужна притяжательная форма their."
      }
    ]
  },
  {
    "n": 61,
    "title": "Whose is this? It's mine/yours/hers etc.",
    "topic": "Местоимения и притяжательность",
    "rule": "Mine, yours, his, hers, ours, theirs заменяют притяжательное слово + существительное. Не ставим после них существительное. Whose спрашивает, кому принадлежит предмет.",
    "items": [
      {
        "pre": "This pen is ",
        "correct": "mine",
        "wrong": "my",
        "post": ".",
        "ru": "Эта ручка моя.",
        "note": "",
        "why": "Mine заменяет my pen; существительное не повторяется."
      },
      {
        "pre": "Whose bag is this? — It's ",
        "correct": "hers",
        "wrong": "her",
        "post": ".",
        "ru": "Чья это сумка? — Её.",
        "note": "",
        "why": "Hers заменяет her bag."
      },
      {
        "pre": "Our room is bigger than ",
        "correct": "theirs",
        "wrong": "their",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Theirs заменяет их комнату без повторения room."
      },
      {
        "pre": "Is this jacket ",
        "correct": "yours",
        "wrong": "your",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "Yours заменяет your jacket."
      },
      {
        "pre": "The blue car is ",
        "correct": "ours",
        "wrong": "our",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Ours заменяет our car."
      },
      {
        "pre": "That isn't my phone. It's ",
        "correct": "his",
        "wrong": "him",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "His употребляется самостоятельно, him — объектное местоимение."
      }
    ]
  },
  {
    "n": 62,
    "title": "I/me/my/mine",
    "topic": "Местоимения и притяжательность",
    "rule": "Различай четыре роли: I — кто действует, me — на кого направлено действие, my — чей предмет перед существительным, mine — чей без существительного. Аналогичные группы: he/him/his/his, she/her/her/hers.",
    "items": [
      {
        "pre": "",
        "correct": "I",
        "wrong": "Me",
        "post": " know that woman.",
        "ru": "Я знаю ту женщину.",
        "note": "",
        "why": "Действующее лицо — подлежащее I."
      },
      {
        "pre": "That's ",
        "correct": "my",
        "wrong": "mine",
        "post": " coat.",
        "ru": "Это моё пальто.",
        "note": "",
        "why": "Перед coat нужна притяжательная форма my."
      },
      {
        "pre": "Can you see ",
        "correct": "me",
        "wrong": "I",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "После see нужен объект me."
      },
      {
        "pre": "This seat is ",
        "correct": "mine",
        "wrong": "my",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Без существительного используется mine."
      },
      {
        "pre": "She gave ",
        "correct": "him",
        "wrong": "he",
        "post": " a book.",
        "ru": "",
        "note": "",
        "why": "После gave нужен объект him."
      },
      {
        "pre": "Their keys are here, but ",
        "correct": "ours",
        "wrong": "our",
        "post": " are missing.",
        "ru": "",
        "note": "",
        "why": "Ours самостоятельно заменяет our keys."
      }
    ]
  },
  {
    "n": 63,
    "title": "myself/yourself/themselves etc.",
    "topic": "Местоимения и притяжательность",
    "rule": "Myself/yourself/himself/herself/itself/ourselves/yourselves/themselves используются, когда субъект и объект совпадают; также для усиления «сам». By myself означает один, без помощи.",
    "items": [
      {
        "pre": "I cut ",
        "correct": "myself",
        "wrong": "me",
        "post": " while cooking.",
        "ru": "Я порезался, когда готовил.",
        "note": "",
        "why": "I совершает действие над собой, поэтому myself."
      },
      {
        "pre": "They enjoyed ",
        "correct": "themselves",
        "wrong": "them",
        "post": " at the party.",
        "ru": "Они хорошо провели время на вечеринке.",
        "note": "",
        "why": "Enjoy oneself — устойчивое выражение; they → themselves."
      },
      {
        "pre": "She taught ",
        "correct": "herself",
        "wrong": "her",
        "post": " Spanish.",
        "ru": "",
        "note": "",
        "why": "She учила саму себя: herself."
      },
      {
        "pre": "He repaired it ",
        "correct": "himself",
        "wrong": "hisself",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Возвратная форма he — himself, не hisself."
      },
      {
        "pre": "We made this ",
        "correct": "ourselves",
        "wrong": "ourself",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Для we возвратное местоимение ourselves."
      },
      {
        "pre": "The children dressed ",
        "correct": "themselves",
        "wrong": "theirselves",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "The children = they, поэтому themselves."
      }
    ]
  },
  {
    "n": 64,
    "title": "-'s (Kate's camera / my brother's car etc.)",
    "topic": "Местоимения и притяжательность",
    "rule": "Апостроф -'s показывает принадлежность: имя/существительное в единственном + 's; множественное на -s + апостроф. Неправильное множественное без -s получает 's. С предметами часто используется of.",
    "items": [
      {
        "pre": "This is ",
        "correct": "Lena's",
        "wrong": "Lenas",
        "post": " bicycle.",
        "ru": "Это велосипед Лены.",
        "note": "",
        "why": "У имени Lena принадлежность выражается Lena's."
      },
      {
        "pre": "My ",
        "correct": "parents'",
        "wrong": "parents's",
        "post": " house is small.",
        "ru": "Дом моих родителей маленький.",
        "note": "",
        "why": "Parents — множественное на -s; апостроф ставится после s."
      },
      {
        "pre": "The ",
        "correct": "children's",
        "wrong": "childrens'",
        "post": " room is upstairs.",
        "ru": "",
        "note": "",
        "why": "Children — неправильное множественное без -s, поэтому children's."
      },
      {
        "pre": "Where is ",
        "correct": "Ben's",
        "wrong": "Bens",
        "post": " phone?",
        "ru": "",
        "note": "",
        "why": "У имени Ben используется Ben's."
      },
      {
        "pre": "My ",
        "correct": "sister's",
        "wrong": "sisters",
        "post": " bag is blue.",
        "ru": "",
        "note": "",
        "why": "Одна сестра: sister's с апострофом перед s."
      },
      {
        "pre": "The ",
        "correct": "men's",
        "wrong": "mens'",
        "post": " shoes are over there.",
        "ru": "",
        "note": "",
        "why": "Men — неправильное множественное; men's."
      }
    ]
  },
  {
    "n": 65,
    "title": "a/an ...",
    "topic": "Артикли и существительные",
    "rule": "A/an ставятся перед исчисляемым существительным в единственном числе, когда предмет не конкретизирован. Выбираем по звуку: a university, an hour. С профессией нужен a/an.",
    "items": [
      {
        "pre": "She's ",
        "correct": "an",
        "wrong": "a",
        "post": " engineer.",
        "ru": "Она инженер.",
        "note": "",
        "why": "Engineer начинается с гласного звука, поэтому an."
      },
      {
        "pre": "He bought ",
        "correct": "a",
        "wrong": "an",
        "post": " lamp.",
        "ru": "Он купил лампу.",
        "note": "",
        "why": "Lamp начинается с согласного звука, поэтому a."
      },
      {
        "pre": "It's ",
        "correct": "an",
        "wrong": "a",
        "post": " unusual idea.",
        "ru": "",
        "note": "",
        "why": "Unusual начинается с гласного звука, поэтому an."
      },
      {
        "pre": "I need ",
        "correct": "a",
        "wrong": "an",
        "post": " uniform.",
        "ru": "",
        "note": "",
        "why": "Uniform начинается со звука /j/, согласного, поэтому a."
      },
      {
        "pre": "Sam is ",
        "correct": "a",
        "wrong": "an",
        "post": " teacher.",
        "ru": "",
        "note": "",
        "why": "Teacher начинается с согласного звука, поэтому a."
      },
      {
        "pre": "We waited for ",
        "correct": "an",
        "wrong": "a",
        "post": " hour.",
        "ru": "",
        "note": "",
        "why": "В hour h не произносится; начальный гласный звук требует an."
      }
    ]
  },
  {
    "n": 66,
    "title": "train(s) bus(es) (singular and plural)",
    "topic": "Артикли и существительные",
    "rule": "Обычно множественное число образуется -s/-es. Consonant + y → -ies; некоторые формы неправильные (children, men, teeth, feet). После числа больше одного нужно множественное.",
    "items": [
      {
        "pre": "There are three ",
        "correct": "chairs",
        "wrong": "chair",
        "post": " here.",
        "ru": "Здесь три стула.",
        "note": "",
        "why": "После three используется множественное chairs."
      },
      {
        "pre": "They have two ",
        "correct": "children",
        "wrong": "childs",
        "post": ".",
        "ru": "У них двое детей.",
        "note": "",
        "why": "Child имеет неправильное множественное children."
      },
      {
        "pre": "She washed the ",
        "correct": "dishes",
        "wrong": "dishs",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После -sh добавляется -es: dishes."
      },
      {
        "pre": "I visited several ",
        "correct": "cities",
        "wrong": "citys",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "City оканчивается согласной + y; plural cities."
      },
      {
        "pre": "His ",
        "correct": "feet",
        "wrong": "foots",
        "post": " are cold.",
        "ru": "",
        "note": "",
        "why": "Foot имеет неправильное множественное feet."
      },
      {
        "pre": "We bought two ",
        "correct": "boxes",
        "wrong": "boxs",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После -x добавляется -es: boxes."
      }
    ]
  },
  {
    "n": 67,
    "title": "a bottle / some water (countable/uncountable 1)",
    "topic": "Артикли и существительные",
    "rule": "Исчисляемые можно посчитать (one chair, two chairs); неисчисляемые измеряются количеством (water, advice, furniture). Нельзя ставить a/an перед неисчисляемым. Используй a piece of, a bottle of для единицы.",
    "items": [
      {
        "pre": "I need ",
        "correct": "some",
        "wrong": "an",
        "post": " advice.",
        "ru": "Мне нужен совет.",
        "note": "",
        "why": "Advice — неисчисляемое; an перед ним не ставится. Some обозначает некоторое количество советов."
      },
      {
        "pre": "We bought a bottle of ",
        "correct": "water",
        "wrong": "waters",
        "post": ".",
        "ru": "Мы купили бутылку воды.",
        "note": "",
        "why": "Вода неисчисляемая; после a bottle of остаётся water, а не waters."
      },
      {
        "pre": "The furniture ",
        "correct": "is",
        "wrong": "are",
        "post": " expensive.",
        "ru": "",
        "note": "",
        "why": "Furniture — неисчисляемое существительное с согласованием в единственном числе: is."
      },
      {
        "pre": "I'd like ",
        "correct": "some",
        "wrong": "a",
        "post": " rice.",
        "ru": "",
        "note": "",
        "why": "Rice обозначает вещество, поэтому some rice, не a rice."
      },
      {
        "pre": "She gave me a piece of ",
        "correct": "information",
        "wrong": "informations",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Information неисчисляемое; единицу выражает a piece of, само слово без -s."
      },
      {
        "pre": "There is ",
        "correct": "some",
        "wrong": "a",
        "post": " milk in the fridge.",
        "ru": "",
        "note": "",
        "why": "Milk — неисчисляемое; some milk означает некоторое количество молока, a milk в данном значении не используется."
      },
      {
        "pre": "There isn’t ",
        "correct": "any",
        "wrong": "many",
        "post": " milk.",
        "why": "В отрицании isn’t any milk означает «совсем нет молока». Milk здесь неисчисляемое, а many употребляют с предметами, которые можно пересчитать.",
        "ru": "",
        "alts": [],
        "note": ""
      },
      {
        "pre": "I have ",
        "correct": "a few",
        "wrong": "a little",
        "post": " ideas.",
        "why": "Ideas можно пересчитать. A few означает «несколько», some тоже подходит для неопределённого количества. A little употребляют с неисчисляемыми словами.",
        "ru": "У меня есть несколько идей.",
        "alts": [
          "I have some ideas",
          "I have a few ideas",
          "I have several ideas",
          "I have got some ideas",
          "I have got a few ideas",
          "I have got several ideas"
        ],
        "note": ""
      },
      {
        "pre": "How ",
        "correct": "much",
        "wrong": "many",
        "post": " furniture have you got?",
        "why": "Furniture означает мебель в целом. Это неисчисляемое существительное, поэтому о количестве спрашивают how much. Для отдельных предметов можно сказать how many pieces of furniture.",
        "ru": "",
        "alts": [],
        "note": ""
      }
    ]
  },
  {
    "n": 68,
    "title": "a cake / some cake / some cakes (countable/uncountable 2)",
    "topic": "Артикли и существительные",
    "rule": "A/an — один исчисляемый предмет; some — неопределённое количество неисчисляемого или несколько предметов. Cake, chicken и другие могут обозначать целый предмет или вещество/еду в зависимости от контекста.",
    "items": [
      {
        "pre": "I'd like ",
        "correct": "some",
        "wrong": "a",
        "post": " bread.",
        "ru": "Я хотел бы немного хлеба.",
        "note": "",
        "why": "Bread неисчисляемое; some bread, не a bread."
      },
      {
        "pre": "We need ",
        "correct": "a",
        "wrong": "some",
        "post": " new chair for this desk.",
        "ru": "Нам нужен один новый стул для этого стола.",
        "note": "",
        "why": "Chair — один исчисляемый предмет, поэтому a chair."
      },
      {
        "pre": "She bought ",
        "correct": "some",
        "wrong": "an",
        "post": " apples.",
        "ru": "",
        "note": "",
        "why": "Apples — множественное число; some, не an."
      },
      {
        "pre": "I ate ",
        "correct": "some",
        "wrong": "a",
        "post": " chicken for lunch.",
        "ru": "",
        "note": "мясо",
        "why": "Chicken в контексте еды — мясо, поэтому some chicken."
      },
      {
        "pre": "There are ",
        "correct": "some",
        "wrong": "a",
        "post": " cakes in the box.",
        "ru": "",
        "note": "",
        "why": "Cakes — множественное число, поэтому some."
      },
      {
        "pre": "He drank ",
        "correct": "some",
        "wrong": "a",
        "post": " coffee.",
        "ru": "",
        "note": "",
        "why": "Coffee как напиток в неопределённом количестве — some coffee."
      }
    ]
  },
  {
    "n": 69,
    "title": "a/an and the",
    "topic": "Артикли и существительные",
    "rule": "A/an вводит один неизвестный предмет; the обозначает уже известный или конкретный предмет. После первого упоминания часто переходим с a/an на the. Не зависит от того, новый предмет физически или нет.",
    "items": [
      {
        "pre": "I saw a dog. ",
        "correct": "The",
        "wrong": "A",
        "post": " dog was black.",
        "ru": "Я увидел собаку. Собака была чёрной.",
        "note": "",
        "why": "Собака уже упомянута, поэтому во втором предложении the dog."
      },
      {
        "pre": "She needs ",
        "correct": "a",
        "wrong": "the",
        "post": " pen — any pen will do.",
        "ru": "Ей нужна любая ручка.",
        "note": "",
        "why": "Any pen will do — любая ручка, поэтому a pen."
      },
      {
        "pre": "I bought ",
        "correct": "an",
        "wrong": "a",
        "post": " umbrella yesterday.",
        "ru": "",
        "note": "",
        "why": "Umbrella начинается с гласного звука, поэтому an."
      },
      {
        "pre": "There is a shop nearby. ",
        "correct": "The",
        "wrong": "An",
        "post": " shop closes at nine.",
        "ru": "",
        "note": "",
        "why": "Shop уже назван в предыдущем предложении, поэтому the."
      },
      {
        "pre": "I found a coin. ",
        "correct": "The",
        "wrong": "A",
        "post": " coin was old.",
        "ru": "",
        "note": "",
        "why": "Coin уже упомянута, поэтому the coin."
      },
      {
        "pre": "We stayed in a hotel. ",
        "correct": "The",
        "wrong": "A",
        "post": " hotel was quiet.",
        "ru": "",
        "note": "",
        "why": "Hotel уже упомянут, поэтому the hotel."
      }
    ]
  },
  {
    "n": 70,
    "title": "the ...",
    "topic": "Артикли и существительные",
    "rule": "The употребляется, когда понятно, о каком конкретном человеке/предмете идёт речь, или предмет единственный в ситуации: the sun, the sky, the nearest station. Перед этим the произносится по-разному в зависимости от звука.",
    "items": [
      {
        "pre": "Please close ",
        "correct": "the",
        "wrong": "a",
        "post": " door.",
        "ru": "Закрой дверь, пожалуйста.",
        "note": "эту дверь",
        "why": "Речь о конкретной двери, которую нужно закрыть, поэтому the."
      },
      {
        "pre": "",
        "correct": "The",
        "wrong": "A",
        "post": " sun is shining.",
        "ru": "Солнце светит.",
        "note": "",
        "why": "Sun — единственное солнце в нашем обычном контексте, поэтому the."
      },
      {
        "pre": "Where is ",
        "correct": "the",
        "wrong": "a",
        "post": " nearest station?",
        "ru": "",
        "note": "",
        "why": "Nearest station — единственная ближайшая станция, поэтому the."
      },
      {
        "pre": "What's ",
        "correct": "the",
        "wrong": "a",
        "post": " name of this street?",
        "ru": "",
        "note": "",
        "why": "У этой улицы имеется конкретное название, поэтому the name."
      },
      {
        "pre": "Look at ",
        "correct": "the",
        "wrong": "a",
        "post": " moon.",
        "ru": "",
        "note": "",
        "why": "Moon — знакомый единственный спутник Земли в этом контексте, поэтому the."
      },
      {
        "pre": "Can you turn off ",
        "correct": "the",
        "wrong": "a",
        "post": " light in this room?",
        "ru": "",
        "note": "",
        "why": "В указанной комнате речь о конкретном свете, поэтому the light."
      }
    ]
  },
  {
    "n": 71,
    "title": "go to work go home go to the cinema",
    "topic": "Артикли и существительные",
    "rule": "Ряд устойчивых сочетаний употребляется без артикля при обычном назначении места: go to work/school/bed, go home, be at home. Go to the cinema/theatre, the doctor — с the. Артикль может меняться при буквальном указании здания.",
    "items": [
      {
        "pre": "I go to ",
        "correct": "work",
        "wrong": "the work",
        "post": " by bus.",
        "ru": "Я езжу на работу на автобусе.",
        "note": "",
        "why": "Go to work означает идти на работу без артикля."
      },
      {
        "pre": "She's at ",
        "correct": "home",
        "wrong": "the home",
        "post": ".",
        "ru": "Она дома.",
        "note": "",
        "why": "At home — устойчивое сочетание без the."
      },
      {
        "pre": "We went to ",
        "correct": "the cinema",
        "wrong": "cinema",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Go to the cinema — стандартное сочетание с the."
      },
      {
        "pre": "He went to ",
        "correct": "bed",
        "wrong": "the bed",
        "post": " early.",
        "ru": "",
        "note": "",
        "why": "Go to bed означает ложиться спать без артикля."
      },
      {
        "pre": "The children are at ",
        "correct": "school",
        "wrong": "the school",
        "post": ".",
        "ru": "",
        "note": "на занятиях",
        "why": "At school означает быть на занятиях, без the."
      },
      {
        "pre": "She went ",
        "correct": "home",
        "wrong": "to home",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Go home — без предлога to."
      }
    ]
  },
  {
    "n": 72,
    "title": "I like music I hate exams",
    "topic": "Артикли и существительные",
    "rule": "При общих понятиях и категориях не используем the с неисчисляемыми и множественным числом: music, cats, books. Также языки, виды спорта, предметы изучения. The нужен в конкретном контексте.",
    "items": [
      {
        "pre": "I love ",
        "correct": "music",
        "wrong": "the music",
        "post": " in general.",
        "ru": "Я вообще люблю музыку.",
        "note": "",
        "why": "Music как общее понятие употребляется без the."
      },
      {
        "pre": "",
        "correct": "Dogs",
        "wrong": "The dogs",
        "post": " are popular pets.",
        "ru": "Собаки — популярные домашние животные.",
        "note": "в целом",
        "why": "Dogs как категория животных — без the."
      },
      {
        "pre": "She speaks ",
        "correct": "Spanish",
        "wrong": "the Spanish",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Названия языков обычно без the."
      },
      {
        "pre": "We play ",
        "correct": "tennis",
        "wrong": "the tennis",
        "post": " every week.",
        "ru": "",
        "note": "",
        "why": "Вид спорта tennis употребляется без the."
      },
      {
        "pre": "He studies ",
        "correct": "history",
        "wrong": "the history",
        "post": " at school.",
        "ru": "",
        "note": "",
        "why": "Школьный предмет history — без the."
      },
      {
        "pre": "I like ",
        "correct": "tea",
        "wrong": "the tea",
        "post": ".",
        "ru": "",
        "note": "вообще",
        "why": "Tea как напиток вообще употребляется без the."
      }
    ]
  },
  {
    "n": 73,
    "title": "the ... (names of places)",
    "topic": "Артикли и существительные",
    "rule": "Большинство стран, городов, континентов, отдельных гор и озёр без the. The употребляется с реками, морями, океанами, горными цепями и некоторыми государствами/группами островов.",
    "items": [
      {
        "pre": "We live in ",
        "correct": "Germany",
        "wrong": "the Germany",
        "post": ".",
        "ru": "Мы живём в Германии.",
        "note": "",
        "why": "Germany — название страны без артикля."
      },
      {
        "pre": "They sailed across ",
        "correct": "the Atlantic",
        "wrong": "Atlantic",
        "post": ".",
        "ru": "Они пересекли Атлантику.",
        "note": "",
        "why": "С названиями океанов используется the Atlantic."
      },
      {
        "pre": "She visited ",
        "correct": "the Netherlands",
        "wrong": "Netherlands",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Название the Netherlands традиционно включает the."
      },
      {
        "pre": "He climbed ",
        "correct": "Mount Fuji",
        "wrong": "the Mount Fuji",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Отдельная гора Mount Fuji — без the."
      },
      {
        "pre": "We walked along ",
        "correct": "the Thames",
        "wrong": "Thames",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "С названием реки используется the Thames."
      },
      {
        "pre": "They went skiing in ",
        "correct": "the Alps",
        "wrong": "Alps",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Горная цепь Alps требует the."
      }
    ]
  },
  {
    "n": 74,
    "title": "this/that/these/those",
    "topic": "Определители и местоимения количества",
    "rule": "This/these обозначают близкие предметы, that/those — более далёкие. This/that — единственное число; these/those — множественное. Формы могут заменять существительное.",
    "items": [
      {
        "pre": "",
        "correct": "This",
        "wrong": "These",
        "post": " pen in my hand is yours.",
        "ru": "Эта ручка у меня в руке твоя.",
        "note": "",
        "why": "Pen — один предмет в руке, поэтому this."
      },
      {
        "pre": "",
        "correct": "Those",
        "wrong": "That",
        "post": " mountains over there are beautiful.",
        "ru": "Те горы вдалеке прекрасны.",
        "note": "",
        "why": "Mountains — множественное число и вдали, поэтому those."
      },
      {
        "pre": "",
        "correct": "These",
        "wrong": "This",
        "post": " shoes here are comfortable.",
        "ru": "",
        "note": "",
        "why": "Shoes — множественное число рядом, поэтому these."
      },
      {
        "pre": "",
        "correct": "That",
        "wrong": "Those",
        "post": " building over there is old.",
        "ru": "",
        "note": "",
        "why": "Building — один дальний предмет, поэтому that."
      },
      {
        "pre": "Are ",
        "correct": "these",
        "wrong": "this",
        "post": " your keys?",
        "ru": "",
        "note": "",
        "why": "Keys — множественное число, поэтому these."
      },
      {
        "pre": "What's ",
        "correct": "that",
        "wrong": "those",
        "post": " over there?",
        "ru": "",
        "note": "",
        "why": "That обозначает один удалённый предмет; What's = What is."
      }
    ]
  },
  {
    "n": 75,
    "title": "one/ones",
    "topic": "Определители и местоимения количества",
    "rule": "One заменяет исчисляемое существительное в единственном числе, ones — во множественном, чтобы не повторять его. После прилагательного часто a/an + adjective + one; these/those можно употребить без ones.",
    "items": [
      {
        "pre": "I need a pen. Have you got ",
        "correct": "one",
        "wrong": "ones",
        "post": "?",
        "ru": "Мне нужна ручка. У тебя есть одна?",
        "note": "",
        "why": "One заменяет один предмет, pen."
      },
      {
        "pre": "Which shoes? The black ",
        "correct": "ones",
        "wrong": "one",
        "post": ".",
        "ru": "Какие туфли? Чёрные.",
        "note": "",
        "why": "Ones заменяет множественное shoes."
      },
      {
        "pre": "I don't like this chair. I want a blue ",
        "correct": "one",
        "wrong": "ones",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "One заменяет одну chair; blue — описание."
      },
      {
        "pre": "These cups are dirty. Give me clean ",
        "correct": "ones",
        "wrong": "one",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Ones заменяет множественное cups."
      },
      {
        "pre": "Which bag? The small ",
        "correct": "one",
        "wrong": "ones",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "One заменяет одну bag."
      },
      {
        "pre": "Would you like ",
        "correct": "one",
        "wrong": "ones",
        "post": " of these biscuits?",
        "ru": "",
        "note": "",
        "why": "One of означает один из нескольких biscuits."
      }
    ]
  },
  {
    "n": 76,
    "title": "some and any",
    "topic": "Определители и местоимения количества",
    "rule": "Some обычно в утверждениях, any в нейтральных вопросах и отрицаниях. Some также в просьбах и предложениях (Would you like some ...?). Any может обозначать любой, но здесь тренируем количество.",
    "items": [
      {
        "pre": "We have ",
        "correct": "some",
        "wrong": "any",
        "post": " fruit.",
        "ru": "У нас есть немного фруктов.",
        "note": "",
        "why": "В обычном утверждении о наличии фруктов используется some."
      },
      {
        "pre": "There isn't ",
        "correct": "any",
        "wrong": "some",
        "post": " milk.",
        "ru": "Молока нет.",
        "note": "",
        "why": "В нейтральном отрицании используется any milk."
      },
      {
        "pre": "Have you got ",
        "correct": "any",
        "wrong": "some not",
        "post": " change?",
        "ru": "",
        "note": "",
        "why": "В нейтральном вопросе о наличии денег используется any change."
      },
      {
        "pre": "Would you like ",
        "correct": "some",
        "wrong": "any not",
        "post": " coffee?",
        "ru": "",
        "note": "",
        "why": "При предложении кофе some употребляется даже в вопросе."
      },
      {
        "pre": "I didn't buy ",
        "correct": "any",
        "wrong": "some",
        "post": " bread.",
        "ru": "",
        "note": "",
        "why": "При нейтральном отрицании количества употребляется any bread."
      },
      {
        "pre": "Could I have ",
        "correct": "some",
        "wrong": "any not",
        "post": " water, please?",
        "ru": "",
        "note": "",
        "why": "В просьбе о воде используется some, несмотря на вопросительную форму."
      }
    ]
  },
  {
    "n": 77,
    "title": "not + any no none",
    "topic": "Определители и местоимения количества",
    "rule": "No + существительное означает отсутствие. Not ... any даёт тот же смысл: I have no money / I don't have any money. None заменяет существительное в ответе. Не используем no вместе с not в стандартном английском.",
    "items": [
      {
        "pre": "There are ",
        "correct": "no",
        "wrong": "none",
        "post": " seats left.",
        "ru": "Свободных мест нет.",
        "note": "",
        "why": "No стоит непосредственно перед существительным seats; none заменяет существительное."
      },
      {
        "pre": "I don't have ",
        "correct": "any",
        "wrong": "no",
        "post": " cash.",
        "ru": "У меня нет наличных.",
        "note": "",
        "why": "Don't уже выражает отрицание; после него any cash, не no."
      },
      {
        "pre": "How many tickets are left? — ",
        "correct": "None",
        "wrong": "No",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "None заменяет всё сочетание no tickets."
      },
      {
        "pre": "There is ",
        "correct": "no",
        "wrong": "none",
        "post": " sugar.",
        "ru": "",
        "note": "",
        "why": "Перед существительным sugar требуется no, не none."
      },
      {
        "pre": "She hasn't got ",
        "correct": "any",
        "wrong": "no",
        "post": " pencils.",
        "ru": "",
        "note": "",
        "why": "Haven't уже содержит отрицание, поэтому any pencils."
      },
      {
        "pre": "How much milk is left? — ",
        "correct": "None",
        "wrong": "No milk none",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "None — самостоятельный ответ о нулевом количестве молока."
      }
    ]
  },
  {
    "n": 78,
    "title": "not + anybody/anyone/anything nobody/no-one/nothing",
    "topic": "Определители и местоимения количества",
    "rule": "Nobody/no-one = ни один человек, nothing = ничто. Not ... anybody/anyone/anything выражает то же отрицание. С nobody/nothing не добавляем not; эти местоимения обычно согласуются с глаголом в единственном.",
    "items": [
      {
        "pre": "I didn't see ",
        "correct": "anybody",
        "wrong": "nobody",
        "post": ".",
        "ru": "Я никого не видел.",
        "note": "",
        "why": "Didn't уже выражает отрицание; anybody не добавляет второго not."
      },
      {
        "pre": "",
        "correct": "Nobody",
        "wrong": "Not nobody",
        "post": " knows the answer.",
        "ru": "Никто не знает ответа.",
        "note": "",
        "why": "Nobody означает «никто» без дополнительного отрицания."
      },
      {
        "pre": "There is ",
        "correct": "nothing",
        "wrong": "not nothing",
        "post": " in the box.",
        "ru": "",
        "note": "",
        "why": "Nothing означает «ничего»; not nothing меняет смысл."
      },
      {
        "pre": "She didn't say ",
        "correct": "anything",
        "wrong": "nothing",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Didn't уже отрицание, поэтому anything."
      },
      {
        "pre": "",
        "correct": "No-one",
        "wrong": "Not no-one",
        "post": " called me.",
        "ru": "",
        "note": "",
        "why": "No-one означает «никто» и не требует not."
      },
      {
        "pre": "I have ",
        "correct": "nothing",
        "wrong": "not nothing",
        "post": " to add.",
        "ru": "",
        "note": "",
        "why": "Nothing выражает отсутствие того, что можно добавить; not nothing меняет смысл."
      }
    ]
  },
  {
    "n": 79,
    "title": "somebody/anything/nowhere etc.",
    "topic": "Определители и местоимения количества",
    "rule": "Somebody/someone — кто-то, something — что-то; anybody/anything — в вопросах и отрицаниях; nowhere — нигде. Прилагательное ставим после: something interesting. Не добавляем второе отрицание к nowhere.",
    "items": [
      {
        "pre": "",
        "correct": "Somebody",
        "wrong": "Somebody not",
        "post": " is at the door.",
        "ru": "Кто-то у двери.",
        "note": "",
        "why": "Somebody обозначает неопределённого человека в утвердительной фразе."
      },
      {
        "pre": "I can't find my wallet ",
        "correct": "anywhere",
        "wrong": "nowhere",
        "post": ".",
        "ru": "Я нигде не могу найти кошелёк.",
        "note": "",
        "why": "Can't уже выражает отрицание, поэтому anywhere."
      },
      {
        "pre": "Is there ",
        "correct": "anything",
        "wrong": "anything not",
        "post": " in the bag?",
        "ru": "",
        "note": "",
        "why": "Anything — неопределённое «что-нибудь» в вопросе."
      },
      {
        "pre": "Let's buy something ",
        "correct": "nice",
        "wrong": "nicely",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Прилагательное после something: something nice, не nicely."
      },
      {
        "pre": "She has ",
        "correct": "nowhere",
        "wrong": "not nowhere",
        "post": " to stay.",
        "ru": "",
        "note": "",
        "why": "Nowhere означает «негде» и уже имеет отрицательный смысл."
      },
      {
        "pre": "I need ",
        "correct": "someone",
        "wrong": "something person",
        "post": " to help me.",
        "ru": "",
        "note": "",
        "why": "Someone обозначает человека, который может помочь."
      }
    ]
  },
  {
    "n": 80,
    "title": "every and all",
    "topic": "Определители и местоимения количества",
    "rule": "Every + существительное в единственном числе означает каждый элемент группы, all + множественное/неисчисляемое — всю группу или объём. Everybody/everything + глагол в единственном. All day — целый день.",
    "items": [
      {
        "pre": "",
        "correct": "Every",
        "wrong": "All",
        "post": " room has a window.",
        "ru": "В каждой комнате есть окно.",
        "note": "",
        "why": "Every + существительное в единственном числе: every room."
      },
      {
        "pre": "",
        "correct": "All",
        "wrong": "Every",
        "post": " the windows are open.",
        "ru": "Все окна открыты.",
        "note": "",
        "why": "All + конкретная группа во множественном числе: all the windows."
      },
      {
        "pre": "Everybody ",
        "correct": "is",
        "wrong": "are",
        "post": " ready.",
        "ru": "",
        "note": "",
        "why": "Everybody согласуется с глаголом в единственном числе: is."
      },
      {
        "pre": "I worked ",
        "correct": "all",
        "wrong": "every",
        "post": " day yesterday.",
        "ru": "",
        "note": "целый день",
        "why": "All day означает «весь день»; every day — «каждый день»."
      },
      {
        "pre": "Every child ",
        "correct": "has",
        "wrong": "have",
        "post": " a book.",
        "ru": "",
        "note": "",
        "why": "Every child — единственное число, поэтому has."
      },
      {
        "pre": "Everything ",
        "correct": "looks",
        "wrong": "look",
        "post": " fine.",
        "ru": "",
        "note": "",
        "why": "Everything согласуется с глаголом в единственном числе: looks."
      }
    ]
  },
  {
    "n": 81,
    "title": "all most some any no/none",
    "topic": "Определители и местоимения количества",
    "rule": "All/most/some/any/no + существительное обозначают количество. Когда речь о конкретной группе с the/my/these или местоимением, используем of: most of the books, some of them. None of заменяет no с конкретной группой.",
    "items": [
      {
        "pre": "",
        "correct": "Most",
        "wrong": "Most of",
        "post": " people need sleep.",
        "ru": "Большинству людей нужен сон.",
        "note": "",
        "why": "Перед people в общем смысле most употребляется без of."
      },
      {
        "pre": "",
        "correct": "Some of",
        "wrong": "Some",
        "post": " my friends live abroad.",
        "ru": "Некоторые мои друзья живут за границей.",
        "note": "",
        "why": "Перед my friends нужна связка some of."
      },
      {
        "pre": "",
        "correct": "None of",
        "wrong": "No of",
        "post": " the tickets are left.",
        "ru": "",
        "note": "",
        "why": "Перед the tickets отсутствие выражается через none of."
      },
      {
        "pre": "Do you know ",
        "correct": "any of",
        "wrong": "any",
        "post": " these people?",
        "ru": "",
        "note": "",
        "why": "Перед these people требуется any of."
      },
      {
        "pre": "",
        "correct": "All",
        "wrong": "All of",
        "post": " children need care.",
        "ru": "",
        "note": "вообще",
        "why": "All children означает детей вообще, без of."
      },
      {
        "pre": "She read ",
        "correct": "most of",
        "wrong": "most",
        "post": " the book.",
        "ru": "",
        "note": "",
        "why": "Перед the book нужна форма most of."
      }
    ]
  },
  {
    "n": 82,
    "title": "both either neither",
    "topic": "Определители и местоимения количества",
    "rule": "Both, either, neither относятся к двум предметам: оба, любой из двух, ни один из двух. Both + множественное, either/neither + единственное; перед конкретной группой используют of.",
    "items": [
      {
        "pre": "",
        "correct": "Both",
        "wrong": "Neither",
        "post": " sisters are doctors.",
        "ru": "Обе сестры — врачи.",
        "note": "обе",
        "why": "Обе сестры — both sisters с глаголом are."
      },
      {
        "pre": "",
        "correct": "Neither",
        "wrong": "No",
        "post": " of the two answers is correct.",
        "ru": "Ни один из двух ответов не верен.",
        "note": "",
        "why": "Из двух ответов ни один — neither of the two."
      },
      {
        "pre": "You can take either ",
        "correct": "seat",
        "wrong": "seats",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После either нужен один предмет — seat."
      },
      {
        "pre": "Both ",
        "correct": "of my",
        "wrong": "my of",
        "post": " parents work.",
        "ru": "",
        "note": "",
        "why": "Перед my parents допустимо both of."
      },
      {
        "pre": "Neither ",
        "correct": "bus",
        "wrong": "buses",
        "post": " goes there.",
        "ru": "",
        "note": "",
        "why": "После neither существительное bus стоит в единственном числе."
      },
      {
        "pre": "Either ",
        "correct": "of the two",
        "wrong": "of both the",
        "post": " routes is fine.",
        "ru": "",
        "note": "",
        "why": "Either of the two означает любой из двух маршрутов."
      }
    ]
  },
  {
    "n": 83,
    "title": "a lot much many",
    "topic": "Определители и местоимения количества",
    "rule": "Much + неисчисляемое, many + множественное исчисляемое; a lot of + оба типа. Much/many особенно распространены в вопросах и отрицаниях; a lot of обычен в утверждениях.",
    "items": [
      {
        "pre": "How ",
        "correct": "much",
        "wrong": "many",
        "post": " time do you have?",
        "ru": "Сколько у тебя времени?",
        "note": "",
        "why": "Time здесь неисчисляемое, поэтому much."
      },
      {
        "pre": "There are ",
        "correct": "a lot of",
        "wrong": "a lot",
        "post": " people here.",
        "ru": "Здесь много людей.",
        "note": "",
        "why": "Перед people после a lot требуется of."
      },
      {
        "pre": "How ",
        "correct": "many",
        "wrong": "much",
        "post": " chairs are there?",
        "ru": "",
        "note": "",
        "why": "Chairs можно пересчитать, поэтому many."
      },
      {
        "pre": "We don't have ",
        "correct": "much",
        "wrong": "many",
        "post": " money.",
        "ru": "",
        "note": "",
        "why": "Money обозначает сумму, поэтому much."
      },
      {
        "pre": "She has ",
        "correct": "many",
        "wrong": "much",
        "post": " books.",
        "ru": "",
        "note": "",
        "why": "Books — исчисляемое множественное, поэтому many."
      },
      {
        "pre": "I drink ",
        "correct": "a lot of",
        "wrong": "many",
        "post": " water.",
        "ru": "",
        "note": "",
        "why": "Water обозначает вещество, поэтому a lot of."
      }
    ]
  },
  {
    "n": 84,
    "title": "(a) little (a) few",
    "topic": "Определители и местоимения количества",
    "rule": "A little + неисчисляемое, a few + множественное исчисляемое означают немного, но некоторое количество есть. Little/few без a подчёркивают недостаток.",
    "items": [
      {
        "pre": "I have ",
        "correct": "a few",
        "wrong": "a little",
        "post": " friends here.",
        "ru": "У меня здесь несколько друзей.",
        "note": "",
        "why": "Friends можно пересчитать, поэтому a few."
      },
      {
        "pre": "There is ",
        "correct": "a little",
        "wrong": "a few",
        "post": " milk left.",
        "ru": "Осталось немного молока.",
        "note": "",
        "why": "Milk неисчисляемое, поэтому a little."
      },
      {
        "pre": "We have ",
        "correct": "little",
        "wrong": "few",
        "post": " time — hurry!",
        "ru": "",
        "note": "",
        "why": "Time неисчисляемое, спешка показывает недостаток времени — little."
      },
      {
        "pre": "She has ",
        "correct": "few",
        "wrong": "little",
        "post": " books.",
        "ru": "",
        "note": "",
        "why": "Books можно пересчитать, поэтому few."
      },
      {
        "pre": "I'd like ",
        "correct": "a little",
        "wrong": "a few",
        "post": " sugar.",
        "ru": "",
        "note": "",
        "why": "Sugar неисчисляемое, поэтому a little."
      },
      {
        "pre": "Only ",
        "correct": "a few",
        "wrong": "a little",
        "post": " seats are left.",
        "ru": "",
        "note": "",
        "why": "Seats можно пересчитать, поэтому a few."
      }
    ]
  },
  {
    "n": 85,
    "title": "old/nice/interesting etc. (adjectives)",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "Прилагательное описывает существительное и не меняется по числу. Обычно стоит перед существительным или после be, look, feel, smell, taste. Не ставим -s у прилагательного во множественном.",
    "items": [
      {
        "pre": "It's a ",
        "correct": "beautiful",
        "wrong": "beautifully",
        "post": " garden.",
        "ru": "Это красивый сад.",
        "note": "",
        "why": "Garden описывает прилагательное beautiful."
      },
      {
        "pre": "The soup smells ",
        "correct": "good",
        "wrong": "well",
        "post": ".",
        "ru": "Суп вкусно пахнет.",
        "note": "",
        "why": "После smells качество супа передаёт прилагательное good."
      },
      {
        "pre": "These are ",
        "correct": "old",
        "wrong": "olds",
        "post": " houses.",
        "ru": "",
        "note": "",
        "why": "Old не изменяется во множественном числе."
      },
      {
        "pre": "She looks ",
        "correct": "tired",
        "wrong": "tiredly",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После looks состояние выражает прилагательное tired."
      },
      {
        "pre": "I bought a ",
        "correct": "blue",
        "wrong": "blueing",
        "post": " coat.",
        "ru": "",
        "note": "",
        "why": "Цвет пальто передаёт прилагательное blue."
      },
      {
        "pre": "The children are ",
        "correct": "happy",
        "wrong": "happily",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После are состояние детей выражает happy."
      }
    ]
  },
  {
    "n": 86,
    "title": "quickly/badly/suddenly etc. (adverbs)",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "Наречие описывает действие, часто образуется от прилагательного через -ly. Good → well; fast, hard, late имеют ту же форму. Не путай hard (усердно) и hardly (едва).",
    "items": [
      {
        "pre": "She speaks ",
        "correct": "quietly",
        "wrong": "quiet",
        "post": ".",
        "ru": "Она говорит тихо.",
        "note": "",
        "why": "Quietly описывает, как она говорит."
      },
      {
        "pre": "He plays chess ",
        "correct": "well",
        "wrong": "good",
        "post": ".",
        "ru": "Он хорошо играет в шахматы.",
        "note": "",
        "why": "Качество игры передаёт наречие well."
      },
      {
        "pre": "The train moves ",
        "correct": "slowly",
        "wrong": "slow",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "В нейтральной письменной речи движение описывает slowly."
      },
      {
        "pre": "They worked ",
        "correct": "hard",
        "wrong": "hardly",
        "post": " all day.",
        "ru": "",
        "note": "усердно",
        "why": "Hard означает усердно, hardly — едва."
      },
      {
        "pre": "She answered ",
        "correct": "politely",
        "wrong": "polite",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Образ действия answered выражает politely."
      },
      {
        "pre": "He runs very ",
        "correct": "fast",
        "wrong": "fastly",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Fast уже является наречием, окончание -ly лишнее."
      }
    ]
  },
  {
    "n": 87,
    "title": "old/older expensive / more expensive",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "Короткие прилагательные образуют сравнительную степень на -er, длинные — more + adjective. Конечная e даёт -r, y → ier, иногда удваиваем согласную. Good → better, bad → worse.",
    "items": [
      {
        "pre": "This room is ",
        "correct": "bigger",
        "wrong": "biger",
        "post": ".",
        "ru": "Эта комната больше.",
        "note": "",
        "why": "В big перед -er удваивается g."
      },
      {
        "pre": "The new chair is ",
        "correct": "more comfortable",
        "wrong": "comfortabler",
        "post": ".",
        "ru": "Новый стул удобнее.",
        "note": "",
        "why": "Длинное comfortable образует сравнение с more."
      },
      {
        "pre": "I'm ",
        "correct": "happier",
        "wrong": "happyer",
        "post": " today.",
        "ru": "",
        "note": "",
        "why": "В happy буква y меняется на i перед -er."
      },
      {
        "pre": "The weather is ",
        "correct": "better",
        "wrong": "gooder",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Сравнительная форма good — better."
      },
      {
        "pre": "This bag is ",
        "correct": "heavier",
        "wrong": "more heavyer",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Heavy меняет y на i перед -er, more уже лишнее."
      },
      {
        "pre": "The test was ",
        "correct": "easier",
        "wrong": "easyer",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "В easy перед -er пишется i."
      }
    ]
  },
  {
    "n": 88,
    "title": "older than ... more expensive than ...",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "Сравнивая два объекта, после comparative используем than. Much/a bit + comparative усиливает или смягчает сравнение; не добавляем more к форме на -er.",
    "items": [
      {
        "pre": "Leo is taller ",
        "correct": "than",
        "wrong": "then",
        "post": " his brother.",
        "ru": "Лео выше своего брата.",
        "note": "",
        "why": "Than вводит второй объект сравнения, then означает затем."
      },
      {
        "pre": "This flat is ",
        "correct": "more expensive than",
        "wrong": "expensiver than",
        "post": " ours.",
        "ru": "Эта квартира дороже нашей.",
        "note": "",
        "why": "Для expensive нужны more и than."
      },
      {
        "pre": "The train is ",
        "correct": "faster than",
        "wrong": "more faster than",
        "post": " the bus.",
        "ru": "",
        "note": "",
        "why": "Faster уже содержит -er, more лишнее."
      },
      {
        "pre": "Today is ",
        "correct": "much colder",
        "wrong": "much cold",
        "post": " than yesterday.",
        "ru": "",
        "note": "",
        "why": "Much усиливает сравнительную форму colder."
      },
      {
        "pre": "Your bag is ",
        "correct": "heavier than",
        "wrong": "heavier as",
        "post": " mine.",
        "ru": "",
        "note": "",
        "why": "После heavier второй предмет вводит than."
      },
      {
        "pre": "This road is ",
        "correct": "a bit longer",
        "wrong": "a bit long",
        "post": " than that one.",
        "ru": "",
        "note": "",
        "why": "A bit смягчает сравнительную степень longer."
      }
    ]
  },
  {
    "n": 89,
    "title": "not as ... as",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "As + прилагательное + as обозначает равенство; not as ... as — меньшую степень признака. Внутри конструкции обычная форма, не comparative. Than здесь не используется.",
    "items": [
      {
        "pre": "My room is not ",
        "correct": "as big as",
        "wrong": "as bigger as",
        "post": " yours.",
        "ru": "Моя комната не такая большая, как твоя.",
        "note": "",
        "why": "Между двумя as нужна обычная форма big."
      },
      {
        "pre": "This coat is ",
        "correct": "as warm as",
        "wrong": "so warmer as",
        "post": " that one.",
        "ru": "Это пальто такое же тёплое, как то.",
        "note": "",
        "why": "Равенство выражает as warm as."
      },
      {
        "pre": "I'm not ",
        "correct": "as tired as",
        "wrong": "as tired than",
        "post": " yesterday.",
        "ru": "",
        "note": "",
        "why": "Вторую часть сравнения с as вводит ещё одно as."
      },
      {
        "pre": "She is ",
        "correct": "as tall as",
        "wrong": "as taller as",
        "post": " her sister.",
        "ru": "",
        "note": "",
        "why": "Внутри as … as нужна форма tall."
      },
      {
        "pre": "The second film isn't ",
        "correct": "as good as",
        "wrong": "as better as",
        "post": " the first.",
        "ru": "",
        "note": "",
        "why": "После as требуется good в обычной степени."
      },
      {
        "pre": "It's not ",
        "correct": "as cold as",
        "wrong": "as colder than",
        "post": " last week.",
        "ru": "",
        "note": "",
        "why": "В модели not as … as используется cold."
      }
    ]
  },
  {
    "n": 90,
    "title": "the oldest the most expensive",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "Превосходная степень выделяет один предмет среди группы: the + -est для коротких, the most + прилагательное для длинных. Good → best, bad → worst. После superlative часто in + место или of + группа.",
    "items": [
      {
        "pre": "This is ",
        "correct": "the tallest",
        "wrong": "the taller",
        "post": " building in town.",
        "ru": "Это самое высокое здание в городе.",
        "note": "",
        "why": "Среди всех зданий выделяется одно самое высокое — the tallest."
      },
      {
        "pre": "She chose ",
        "correct": "the most interesting",
        "wrong": "the interestingest",
        "post": " book.",
        "ru": "Она выбрала самую интересную книгу.",
        "note": "",
        "why": "Длинное interesting образует превосходную степень с most."
      },
      {
        "pre": "It's ",
        "correct": "the best",
        "wrong": "the goodest",
        "post": " cafe here.",
        "ru": "",
        "note": "",
        "why": "Превосходная форма good — best."
      },
      {
        "pre": "He is ",
        "correct": "the youngest",
        "wrong": "the younger",
        "post": " of the three.",
        "ru": "",
        "note": "",
        "why": "Из трёх выбирается самый младший — youngest."
      },
      {
        "pre": "That was ",
        "correct": "the worst",
        "wrong": "the baddest",
        "post": " day.",
        "ru": "",
        "note": "",
        "why": "Превосходная форма bad — worst."
      },
      {
        "pre": "This is ",
        "correct": "the cheapest",
        "wrong": "the most cheap",
        "post": " option.",
        "ru": "",
        "note": "",
        "why": "Короткое cheap получает -est."
      }
    ]
  },
  {
    "n": 91,
    "title": "enough",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "Enough означает достаточно: adjective/adverb + enough, но enough + noun. После enough можно поставить to + глагол, описывающий возможное действие.",
    "items": [
      {
        "pre": "The room is ",
        "correct": "warm enough",
        "wrong": "enough warm",
        "post": ".",
        "ru": "В комнате достаточно тепло.",
        "note": "",
        "why": "После прилагательного warm ставим enough."
      },
      {
        "pre": "We have ",
        "correct": "enough chairs",
        "wrong": "chairs enough",
        "post": ".",
        "ru": "У нас достаточно стульев.",
        "note": "",
        "why": "Перед существительным chairs ставим enough."
      },
      {
        "pre": "He's old enough ",
        "correct": "to drive",
        "wrong": "driving",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После old enough действие вводит инфинитив to drive."
      },
      {
        "pre": "I don't have ",
        "correct": "enough time",
        "wrong": "time enough",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Перед существительным time ставим enough."
      },
      {
        "pre": "She didn't run ",
        "correct": "fast enough",
        "wrong": "enough fast",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После наречия fast ставим enough."
      },
      {
        "pre": "The bag is ",
        "correct": "big enough",
        "wrong": "enough big",
        "post": " for my laptop.",
        "ru": "",
        "note": "",
        "why": "Enough следует за прилагательным big."
      }
    ]
  },
  {
    "n": 92,
    "title": "too",
    "topic": "Прилагательные, наречия и сравнение",
    "rule": "Too + adjective/adverb означает больше нормы (часто проблема), too much + неисчисляемое, too many + множественное. Too ... to + глагол описывает невозможность из-за избытка.",
    "items": [
      {
        "pre": "The coffee is ",
        "correct": "too hot",
        "wrong": "hot too",
        "post": ".",
        "ru": "Кофе слишком горячий.",
        "note": "",
        "why": "Too ставится перед hot и обозначает избыток."
      },
      {
        "pre": "There are ",
        "correct": "too many",
        "wrong": "too much",
        "post": " people here.",
        "ru": "Здесь слишком много людей.",
        "note": "",
        "why": "People можно пересчитать, поэтому too many."
      },
      {
        "pre": "You added ",
        "correct": "too much",
        "wrong": "too many",
        "post": " salt.",
        "ru": "",
        "note": "",
        "why": "Salt неисчисляемое, поэтому too much."
      },
      {
        "pre": "It's too late ",
        "correct": "to call",
        "wrong": "calling",
        "post": " her.",
        "ru": "",
        "note": "",
        "why": "После too late действие выражает to call."
      },
      {
        "pre": "She drives ",
        "correct": "too fast",
        "wrong": "fast too",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Too ставится перед наречием fast."
      },
      {
        "pre": "The box is ",
        "correct": "too heavy",
        "wrong": "too much heavy",
        "post": " to lift.",
        "ru": "",
        "note": "",
        "why": "Перед прилагательным heavy достаточно too."
      }
    ]
  },
  {
    "n": 93,
    "title": "He speaks English very well. (word order 1)",
    "topic": "Порядок слов",
    "rule": "В нейтральном английском дополнение обычно сразу после глагола: verb + object. Наречия образа действия и места часто идут после дополнения; место обычно перед временем.",
    "items": [
      {
        "pre": "She ",
        "correct": "plays the piano well",
        "wrong": "plays well the piano",
        "post": ".",
        "ru": "Она хорошо играет на пианино.",
        "note": "",
        "why": "Дополнение the piano стоит перед наречием well."
      },
      {
        "pre": "I ",
        "correct": "met Sam at the cafe",
        "wrong": "met at the cafe Sam",
        "post": ".",
        "ru": "Я встретил Сэма в кафе.",
        "note": "",
        "why": "Имя Sam следует сразу за met."
      },
      {
        "pre": "He ",
        "correct": "reads books every night",
        "wrong": "reads every night books",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Books идёт после reads, время every night ставится в конце."
      },
      {
        "pre": "We ",
        "correct": "like this city very much",
        "wrong": "like very much this city",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Very much следует после дополнения this city."
      },
      {
        "pre": "She ",
        "correct": "speaks French fluently",
        "wrong": "speaks fluently French",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "French следует за speaks, затем идёт fluently."
      },
      {
        "pre": "They ",
        "correct": "arrived home at six",
        "wrong": "arrived at six home",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "В нейтральном порядке место home предшествует времени at six."
      }
    ]
  },
  {
    "n": 94,
    "title": "always/usually/often etc. (word order 2)",
    "topic": "Порядок слов",
    "rule": "Always/usually/often/never и похожие наречия обычно перед смысловым глаголом, после be, после первого вспомогательного. Also и already часто стоят в середине. Never уже отрицательно по смыслу.",
    "items": [
      {
        "pre": "I ",
        "correct": "usually walk",
        "wrong": "walk usually",
        "post": " to work.",
        "ru": "Обычно я хожу на работу пешком.",
        "note": "",
        "why": "Usually обычно ставится перед смысловым walk."
      },
      {
        "pre": "She ",
        "correct": "is always",
        "wrong": "always is",
        "post": " friendly.",
        "ru": "Она всегда дружелюбна.",
        "note": "",
        "why": "В нейтральном порядке always стоит после is."
      },
      {
        "pre": "He ",
        "correct": "never eats",
        "wrong": "doesn't never eat",
        "post": " meat.",
        "ru": "",
        "note": "",
        "why": "Never уже содержит отрицание, поэтому doesn't лишнее."
      },
      {
        "pre": "We ",
        "correct": "often go",
        "wrong": "often goes",
        "post": " swimming.",
        "ru": "",
        "note": "",
        "why": "С we глагол go употребляется без -es."
      },
      {
        "pre": "They have ",
        "correct": "already left",
        "wrong": "left already have",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Already ставится между have и left."
      },
      {
        "pre": "I can ",
        "correct": "also help",
        "wrong": "help also can",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Also следует за can перед help."
      }
    ]
  },
  {
    "n": 95,
    "title": "still yet already",
    "topic": "Порядок слов",
    "rule": "Still — всё ещё, обычно перед смысловым глаголом или после be; yet — ещё/уже, обычно в конце вопросов и отрицаний; already — уже, обычно в середине.",
    "items": [
      {
        "pre": "She's ",
        "correct": "still",
        "wrong": "already not",
        "post": " waiting for us.",
        "ru": "Она всё ещё ждёт нас.",
        "note": "всё ещё",
        "why": "Still перед waiting показывает, что ожидание продолжается."
      },
      {
        "pre": "I haven't finished ",
        "correct": "yet",
        "wrong": "still",
        "post": ".",
        "ru": "Я ещё не закончил.",
        "note": "",
        "why": "Yet в конце отрицания означает «ещё не»."
      },
      {
        "pre": "Has he arrived ",
        "correct": "yet",
        "wrong": "still not",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "В конце вопроса yet означает «уже»."
      },
      {
        "pre": "We have ",
        "correct": "already booked",
        "wrong": "booked already have",
        "post": " a table.",
        "ru": "",
        "note": "",
        "why": "Already ставится между have и booked."
      },
      {
        "pre": "He is ",
        "correct": "still",
        "wrong": "still is",
        "post": " asleep.",
        "ru": "",
        "note": "",
        "why": "После is требуется только still, повторять is не нужно."
      },
      {
        "pre": "I ",
        "correct": "still don't know",
        "wrong": "don't still know",
        "post": " the answer.",
        "ru": "",
        "note": "",
        "why": "Still перед отрицанием означает, что ситуация не изменилась."
      }
    ]
  },
  {
    "n": 96,
    "title": "Give me that book! Give it to me!",
    "topic": "Порядок слов",
    "rule": "После give/send/show/lend/pass можно сказать verb + person + thing или verb + thing + to + person. Если thing — it/them, обычный порядок give it to me. Не говорим give me it в нейтральной учебной модели.",
    "items": [
      {
        "pre": "Please ",
        "correct": "give me the book",
        "wrong": "give to me the book",
        "post": ".",
        "ru": "Дай мне книгу, пожалуйста.",
        "note": "",
        "why": "Если получатель me стоит первым, предлог to не нужен."
      },
      {
        "pre": "",
        "correct": "Send it to me",
        "wrong": "Send to me it",
        "post": ".",
        "ru": "Отправь это мне.",
        "note": "",
        "why": "Местоимение it следует за send, затем to me."
      },
      {
        "pre": "She ",
        "correct": "showed us the picture",
        "wrong": "showed to us the picture",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Перед us в позиции первого дополнения предлог не нужен."
      },
      {
        "pre": "Can you ",
        "correct": "lend me a pen",
        "wrong": "lend a pen me",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "В порядке получатель плюс предмет говорим lend me a pen."
      },
      {
        "pre": "Please ",
        "correct": "pass them to him",
        "wrong": "pass to him them",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Местоимение them ставится перед to him."
      },
      {
        "pre": "He ",
        "correct": "gave the keys to Anna",
        "wrong": "gave to Anna the keys",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После предмета the keys получатель вводится через to."
      }
    ]
  },
  {
    "n": 97,
    "title": "and but or so because",
    "topic": "Союзы, условия и придаточные",
    "rule": "And соединяет, but противопоставляет, or предлагает выбор, so обозначает следствие, because — причину. Выбираем союз по отношению между частями предложения.",
    "items": [
      {
        "pre": "I was tired, ",
        "correct": "so",
        "wrong": "because",
        "post": " I went to bed.",
        "ru": "Я устал, поэтому лёг спать.",
        "note": "",
        "why": "Усталость стала причиной, а сон следствием. Следствие вводит so."
      },
      {
        "pre": "We stayed home ",
        "correct": "because",
        "wrong": "so",
        "post": " it was raining.",
        "ru": "Мы остались дома, потому что шёл дождь.",
        "note": "",
        "why": "Дождь объясняет причину, поэтому because."
      },
      {
        "pre": "I like tea, ",
        "correct": "but",
        "wrong": "so",
        "post": " I don't like coffee.",
        "ru": "",
        "note": "",
        "why": "Два предпочтения противопоставлены союзом but."
      },
      {
        "pre": "Would you like tea ",
        "correct": "or",
        "wrong": "because",
        "post": " coffee?",
        "ru": "",
        "note": "",
        "why": "Выбор между напитками выражает or."
      },
      {
        "pre": "She bought bread ",
        "correct": "and",
        "wrong": "because",
        "post": " cheese.",
        "ru": "",
        "note": "",
        "why": "Два товара перечисляются через and."
      },
      {
        "pre": "He was hungry, ",
        "correct": "so",
        "wrong": "but",
        "post": " he ate lunch.",
        "ru": "",
        "note": "",
        "why": "Голод объясняет, почему он поел. Следствие вводит so."
      }
    ]
  },
  {
    "n": 98,
    "title": "When ...",
    "topic": "Союзы, условия и придаточные",
    "rule": "When вводит временную часть предложения. Для прошлого выбираем времена по ситуации. Когда говорим о будущем, после when обычно Present Simple, а will в главной части.",
    "items": [
      {
        "pre": "I'll call you when I ",
        "correct": "arrive",
        "wrong": "will arrive",
        "post": ".",
        "ru": "Я позвоню, когда приеду.",
        "note": "",
        "why": "После when в значении будущего времени используется arrive без will."
      },
      {
        "pre": "When I ",
        "correct": "was",
        "wrong": "were",
        "post": " a child, I lived here.",
        "ru": "Когда я был ребёнком, я жил здесь.",
        "note": "",
        "why": "С I в прошлом используется was."
      },
      {
        "pre": "We'll leave when it ",
        "correct": "stops",
        "wrong": "will stop",
        "post": " raining.",
        "ru": "",
        "note": "",
        "why": "В придаточной части времени it требует stops без will."
      },
      {
        "pre": "When she ",
        "correct": "gets",
        "wrong": "will get",
        "post": " home, she'll cook.",
        "ru": "",
        "note": "",
        "why": "После when с she ставим gets без will."
      },
      {
        "pre": "I was asleep when the phone ",
        "correct": "rang",
        "wrong": "ringed",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Прошедшая форма ring — rang."
      },
      {
        "pre": "Tell me when you're ",
        "correct": "ready",
        "wrong": "will ready",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После you're требуется прилагательное ready."
      }
    ]
  },
  {
    "n": 99,
    "title": "If we go ... If you see ... etc.",
    "topic": "Союзы, условия и придаточные",
    "rule": "Реальное или возможное условие: if + Present Simple, главная часть с will/can/imperative. Future в условной части обычно не ставим. If означает «если», когда результат зависит от условия.",
    "items": [
      {
        "pre": "If it rains, we ",
        "correct": "will stay",
        "wrong": "will stays",
        "post": " home.",
        "ru": "Если пойдёт дождь, мы останемся дома.",
        "note": "",
        "why": "После will ставится начальная stay."
      },
      {
        "pre": "If you ",
        "correct": "see",
        "wrong": "will see",
        "post": " Ben, tell him to call.",
        "ru": "Если увидишь Бена, скажи ему позвонить.",
        "note": "",
        "why": "В условии после if используем see без will."
      },
      {
        "pre": "We'll go out if the weather ",
        "correct": "is",
        "wrong": "will be",
        "post": " nice.",
        "ru": "",
        "note": "",
        "why": "После if для будущего условия нужна настоящая форма is."
      },
      {
        "pre": "If she ",
        "correct": "has",
        "wrong": "will have",
        "post": " time, she can help.",
        "ru": "",
        "note": "",
        "why": "После if с she используем has без will."
      },
      {
        "pre": "If you need help, ",
        "correct": "ask",
        "wrong": "to ask",
        "post": " me.",
        "ru": "",
        "note": "",
        "why": "Просьба начинается с базовой формы ask."
      },
      {
        "pre": "I'll buy it if it ",
        "correct": "isn't",
        "wrong": "won't be",
        "post": " too expensive.",
        "ru": "",
        "note": "",
        "why": "В условной части после if отрицание образуется через isn't."
      }
    ]
  },
  {
    "n": 100,
    "title": "If I had ... If we went ... etc.",
    "topic": "Союзы, условия и придаточные",
    "rule": "Нереальное или маловероятное условие в настоящем/будущем: if + Past Simple, would + базовая форма. Для be в гипотезе традиционно were (If I were you). Past здесь выражает нереальность, не прошлое.",
    "items": [
      {
        "pre": "If I had more time, I ",
        "correct": "would travel",
        "wrong": "will travelled",
        "post": ".",
        "ru": "Если бы у меня было больше времени, я бы путешествовал.",
        "note": "",
        "why": "Гипотетический результат выражает would с начальной формой travel."
      },
      {
        "pre": "If she ",
        "correct": "knew",
        "wrong": "would know",
        "post": " the answer, she'd tell us.",
        "ru": "Если бы она знала ответ, она бы нам сказала.",
        "note": "",
        "why": "В условии после if нужна прошедшая форма knew."
      },
      {
        "pre": "If I ",
        "correct": "were",
        "wrong": "would be",
        "post": " you, I'd wait.",
        "ru": "",
        "note": "",
        "why": "В совете If I were you используется условная форма were."
      },
      {
        "pre": "He would buy it if it ",
        "correct": "was",
        "wrong": "would be",
        "post": " cheaper.",
        "ru": "",
        "note": "",
        "why": "В условной части нужна прошедшая форма was или were.",
        "alts": [
          "He would buy it if it were cheaper."
        ]
      },
      {
        "pre": "If we lived near the sea, we ",
        "correct": "would swim",
        "wrong": "will swim",
        "post": " every day.",
        "ru": "",
        "note": "",
        "why": "Гипотетическое следствие выражается через would swim."
      },
      {
        "pre": "What would you do if you ",
        "correct": "lost",
        "wrong": "would lose",
        "post": " your phone?",
        "ru": "",
        "note": "",
        "why": "После if нужна прошедшая форма lost."
      }
    ]
  },
  {
    "n": 101,
    "title": "a person who ... a thing that/which ... (relative clauses 1)",
    "topic": "Союзы, условия и придаточные",
    "rule": "В определительных придаточных who/that относится к людям, which/that — к вещам. Если относительное слово является подлежащим придаточного, его нельзя опустить и не нужно повторять he/it.",
    "items": [
      {
        "pre": "The woman ",
        "correct": "who",
        "wrong": "which",
        "post": " lives next door is kind.",
        "ru": "Женщина, которая живёт рядом, добрая.",
        "note": "",
        "why": "Woman обозначает человека, поэтому подходит who."
      },
      {
        "pre": "This is a machine ",
        "correct": "that",
        "wrong": "who",
        "post": " makes coffee.",
        "ru": "Это машина, которая готовит кофе.",
        "note": "",
        "why": "Machine обозначает предмет, к которому относится that."
      },
      {
        "pre": "I know a man ",
        "correct": "who speaks",
        "wrong": "who he speaks",
        "post": " four languages.",
        "ru": "",
        "note": "",
        "why": "Who уже подлежащее, повторять he не нужно."
      },
      {
        "pre": "The dog ",
        "correct": "that",
        "wrong": "what",
        "post": " lives here is friendly.",
        "ru": "",
        "note": "",
        "why": "После dog связь с придаточным выражает that."
      },
      {
        "pre": "A doctor is someone ",
        "correct": "who",
        "wrong": "which",
        "post": " helps sick people.",
        "ru": "",
        "note": "",
        "why": "Someone обозначает человека, поэтому who."
      },
      {
        "pre": "I like books ",
        "correct": "that",
        "wrong": "what",
        "post": " make me think.",
        "ru": "",
        "note": "",
        "why": "После books связь с придаточным выражает that."
      }
    ]
  },
  {
    "n": 102,
    "title": "the people we met the hotel you stayed at (relative clauses 2)",
    "topic": "Союзы, условия и придаточные",
    "rule": "Если who/that/which является дополнением, его можно опустить: the book (that) I read. Не повторяем объект местоимением. Предлог может оставаться в конце: the hotel we stayed at.",
    "items": [
      {
        "pre": "The book I ",
        "correct": "bought",
        "wrong": "bought it",
        "post": " yesterday is great.",
        "ru": "Книга, которую я купил вчера, отличная.",
        "note": "",
        "why": "Book уже обозначает объект bought, поэтому it лишнее."
      },
      {
        "pre": "The hotel we stayed ",
        "correct": "at",
        "wrong": "at it",
        "post": " was cheap.",
        "ru": "Отель, в котором мы жили, был недорогой.",
        "note": "",
        "why": "Предлог at относится к hotel, повторять it не нужно."
      },
      {
        "pre": "The song she ",
        "correct": "likes",
        "wrong": "likes it",
        "post": " is on the radio.",
        "ru": "",
        "note": "",
        "why": "Song уже является объектом likes."
      },
      {
        "pre": "The people we ",
        "correct": "met",
        "wrong": "met them",
        "post": " were friendly.",
        "ru": "",
        "note": "",
        "why": "People уже обозначает тех, кого встретили, поэтому them лишнее."
      },
      {
        "pre": "This is the chair I sat ",
        "correct": "on",
        "wrong": "on it",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Предлог on относится к chair, повторять it не нужно."
      },
      {
        "pre": "The film we ",
        "correct": "watched",
        "wrong": "watched it",
        "post": " was funny.",
        "ru": "",
        "note": "",
        "why": "Film уже обозначает объект watched."
      }
    ]
  },
  {
    "n": 103,
    "title": "at 8 o'clock on Monday in April",
    "topic": "Предлоги",
    "rule": "At + точное время (at six, at night); on + день/дата (on Tuesday); in + месяц, год, сезон, часть дня (in the evening). Перед next/last/every/this обычно предлог не нужен.",
    "items": [
      {
        "pre": "The lesson starts ",
        "correct": "at",
        "wrong": "in",
        "post": " nine.",
        "ru": "Урок начинается в девять.",
        "note": "",
        "why": "Точное время nine требует at."
      },
      {
        "pre": "Her birthday is ",
        "correct": "in",
        "wrong": "on",
        "post": " November.",
        "ru": "Её день рождения в ноябре.",
        "note": "",
        "why": "Перед месяцем November ставим in."
      },
      {
        "pre": "We meet ",
        "correct": "on",
        "wrong": "at",
        "post": " Friday.",
        "ru": "",
        "note": "",
        "why": "Перед днём недели Friday ставим on."
      },
      {
        "pre": "He works ",
        "correct": "at",
        "wrong": "in",
        "post": " night.",
        "ru": "",
        "note": "",
        "why": "At night — устойчивое выражение."
      },
      {
        "pre": "I go running ",
        "correct": "in",
        "wrong": "on",
        "post": " the morning.",
        "ru": "",
        "note": "",
        "why": "С частью дня the morning употребляется in."
      },
      {
        "pre": "We arrived ",
        "correct": "last",
        "wrong": "on last",
        "post": " week.",
        "ru": "",
        "note": "",
        "why": "Перед last week предлог не нужен."
      }
    ]
  },
  {
    "n": 104,
    "title": "from ... to until since for",
    "topic": "Предлоги",
    "rule": "From ... to обозначает начало и конец отрезка; until — до определённого момента; since — с начальной точки, for — на протяжении периода. Since часто с Present Perfect.",
    "items": [
      {
        "pre": "I work from nine ",
        "correct": "to",
        "wrong": "until to",
        "post": " five.",
        "ru": "Я работаю с девяти до пяти.",
        "note": "",
        "why": "В паре from … to второй предлог отмечает конец периода."
      },
      {
        "pre": "We've lived here ",
        "correct": "since",
        "wrong": "for",
        "post": " 2018.",
        "ru": "Мы живём здесь с 2018 года.",
        "note": "",
        "why": "2018 — начальная точка, поэтому since."
      },
      {
        "pre": "Wait ",
        "correct": "until",
        "wrong": "since",
        "post": " six o'clock.",
        "ru": "",
        "note": "",
        "why": "Until указывает, до какого момента ждать."
      },
      {
        "pre": "We stayed there ",
        "correct": "for",
        "wrong": "since",
        "post": " a week.",
        "ru": "",
        "note": "",
        "why": "A week — продолжительность, поэтому for."
      },
      {
        "pre": "The shop is open ",
        "correct": "from",
        "wrong": "since",
        "post": " Monday to Friday.",
        "ru": "",
        "note": "",
        "why": "Начало диапазона Monday to Friday вводит from."
      },
      {
        "pre": "I haven't seen him ",
        "correct": "since",
        "wrong": "for",
        "post": " Tuesday.",
        "ru": "",
        "note": "",
        "why": "Tuesday — начальная точка, поэтому since."
      }
    ]
  },
  {
    "n": 105,
    "title": "before after during while",
    "topic": "Предлоги",
    "rule": "Before/after могут стоять перед существительным или частью предложения. During + существительное (during the film); while + подлежащее и глагол (while I watched). Не путай during и while.",
    "items": [
      {
        "pre": "I fell asleep ",
        "correct": "during",
        "wrong": "while",
        "post": " the film.",
        "ru": "Я уснул во время фильма.",
        "note": "",
        "why": "Перед существительным the film нужен during."
      },
      {
        "pre": "She called ",
        "correct": "while",
        "wrong": "during",
        "post": " I was cooking.",
        "ru": "Она позвонила, пока я готовил.",
        "note": "",
        "why": "Далее идёт целое предложение I was cooking, поэтому while."
      },
      {
        "pre": "Wash your hands ",
        "correct": "before",
        "wrong": "while",
        "post": " dinner.",
        "ru": "",
        "note": "",
        "why": "Before может стоять перед существительным dinner."
      },
      {
        "pre": "We talked ",
        "correct": "after",
        "wrong": "during",
        "post": " the meeting ended.",
        "ru": "",
        "note": "",
        "why": "После after возможно предложение the meeting ended."
      },
      {
        "pre": "He was ill ",
        "correct": "during",
        "wrong": "while",
        "post": " his holiday.",
        "ru": "",
        "note": "",
        "why": "Перед существительным holiday ставится during."
      },
      {
        "pre": "I'll call ",
        "correct": "after",
        "wrong": "during",
        "post": " I finish work.",
        "ru": "",
        "note": "",
        "why": "После after возможно предложение I finish work."
      }
    ]
  },
  {
    "n": 106,
    "title": "in at on (places 1)",
    "topic": "Предлоги",
    "rule": "In означает внутри пространства или области; at — у точки/места; on — на поверхности, стене, этаже. Выбирай по физической связи предмета с местом.",
    "items": [
      {
        "pre": "The keys are ",
        "correct": "on",
        "wrong": "in",
        "post": " the table.",
        "ru": "Ключи лежат на столе.",
        "note": "на поверхности",
        "why": "Поверхность стола обозначается через on."
      },
      {
        "pre": "She's ",
        "correct": "in",
        "wrong": "on",
        "post": " the kitchen.",
        "ru": "Она на кухне.",
        "note": "",
        "why": "Внутри кухни — in the kitchen."
      },
      {
        "pre": "There is a picture ",
        "correct": "on",
        "wrong": "at",
        "post": " the wall.",
        "ru": "",
        "note": "",
        "why": "Картина на поверхности стены — on the wall."
      },
      {
        "pre": "Meet me ",
        "correct": "at",
        "wrong": "on",
        "post": " the entrance.",
        "ru": "",
        "note": "",
        "why": "Вход как точка встречи требует at."
      },
      {
        "pre": "The shop is ",
        "correct": "on",
        "wrong": "in",
        "post": " the second floor.",
        "ru": "",
        "note": "",
        "why": "Для этажа употребляется on."
      },
      {
        "pre": "He is sitting ",
        "correct": "in",
        "wrong": "on",
        "post": " the car.",
        "ru": "",
        "note": "",
        "why": "Внутри машины — in the car."
      }
    ]
  },
  {
    "n": 107,
    "title": "in at on (places 2)",
    "topic": "Предлоги",
    "rule": "Устойчивые сочетания: in bed, in hospital (пациент), at home/work/school, at a party, on a bus/train/plane, но in a car/taxi. Выбираем по типу места и транспорта.",
    "items": [
      {
        "pre": "She's ",
        "correct": "in",
        "wrong": "at",
        "post": " bed.",
        "ru": "Она в кровати.",
        "note": "",
        "why": "In bed означает лежать в постели."
      },
      {
        "pre": "We're ",
        "correct": "on",
        "wrong": "in",
        "post": " the train.",
        "ru": "Мы в поезде.",
        "note": "В поезде как пассажиры.",
        "why": "Для поездки пассажиром поезда употребляется on the train."
      },
      {
        "pre": "He is ",
        "correct": "at",
        "wrong": "in",
        "post": " work.",
        "ru": "",
        "note": "",
        "why": "На работе — at work."
      },
      {
        "pre": "They are ",
        "correct": "in",
        "wrong": "on",
        "post": " a taxi.",
        "ru": "",
        "note": "",
        "why": "Для поездки в такси употребляется in a taxi."
      },
      {
        "pre": "I met her ",
        "correct": "at",
        "wrong": "on",
        "post": " a party.",
        "ru": "",
        "note": "",
        "why": "Мероприятие как место встречи — at a party."
      },
      {
        "pre": "The kids are ",
        "correct": "at",
        "wrong": "on",
        "post": " school.",
        "ru": "",
        "note": "",
        "why": "На занятиях в школе — at school."
      }
    ]
  },
  {
    "n": 108,
    "title": "to in at (places 3)",
    "topic": "Предлоги",
    "rule": "To показывает направление с go/come/walk/return; in/at — положение и пребывание. Home после go/come/get без to, at home — нахождение. Arrive in + город/страна, arrive at + конкретное место.",
    "items": [
      {
        "pre": "I'm going ",
        "correct": "to",
        "wrong": "at",
        "post": " the library.",
        "ru": "Я иду в библиотеку.",
        "note": "",
        "why": "Направление движения к библиотеке обозначает to."
      },
      {
        "pre": "She's ",
        "correct": "at",
        "wrong": "to",
        "post": " the airport now.",
        "ru": "Она сейчас в аэропорту.",
        "note": "",
        "why": "Местонахождение в аэропорту передаётся через at."
      },
      {
        "pre": "We arrived ",
        "correct": "in",
        "wrong": "to",
        "post": " London.",
        "ru": "",
        "note": "",
        "why": "После arrive с городом употребляется in."
      },
      {
        "pre": "They arrived ",
        "correct": "at",
        "wrong": "to",
        "post": " the station.",
        "ru": "",
        "note": "",
        "why": "После arrive с конкретным пунктом употребляется at."
      },
      {
        "pre": "He went ",
        "correct": "home",
        "wrong": "to home",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "С go home предлог to не нужен."
      },
      {
        "pre": "I live ",
        "correct": "in",
        "wrong": "to",
        "post": " Paris.",
        "ru": "",
        "note": "",
        "why": "Проживание в городе выражается через in."
      }
    ]
  },
  {
    "n": 109,
    "title": "under, behind, opposite etc.",
    "topic": "Предлоги",
    "rule": "Under — под, behind — за, opposite — напротив, between — между двумя, next to/beside — рядом, in front of — перед. Описываем положение предмета, а не движение.",
    "items": [
      {
        "pre": "The cat is ",
        "correct": "under",
        "wrong": "on",
        "post": " the table.",
        "ru": "Кошка под столом.",
        "note": "под",
        "why": "Under означает под поверхностью стола."
      },
      {
        "pre": "The bank is ",
        "correct": "opposite",
        "wrong": "under",
        "post": " the station.",
        "ru": "Банк напротив вокзала.",
        "note": "напротив",
        "why": "Opposite означает напротив."
      },
      {
        "pre": "The garden is ",
        "correct": "behind",
        "wrong": "under",
        "post": " the house.",
        "ru": "",
        "note": "позади",
        "why": "Behind обозначает положение позади дома."
      },
      {
        "pre": "The shop is ",
        "correct": "between",
        "wrong": "above",
        "post": " the cafe and the bank.",
        "ru": "",
        "note": "между",
        "why": "Between связывает два ориентира через and."
      },
      {
        "pre": "Sit ",
        "correct": "next to",
        "wrong": "under",
        "post": " me.",
        "ru": "",
        "note": "рядом",
        "why": "Next to означает рядом с человеком."
      },
      {
        "pre": "The bus is ",
        "correct": "in front of",
        "wrong": "in",
        "post": " the museum.",
        "ru": "",
        "note": "перед",
        "why": "In front of означает перед зданием."
      }
    ]
  },
  {
    "n": 110,
    "title": "up, over, through etc.",
    "topic": "Предлоги",
    "rule": "Up/down — вверх/вниз, over — над или через препятствие, through — сквозь/через внутреннее пространство, across — с одной стороны на другую, along — вдоль, into/out of — внутрь/наружу.",
    "items": [
      {
        "pre": "We walked ",
        "correct": "through",
        "wrong": "on",
        "post": " the tunnel.",
        "ru": "Мы прошли через туннель.",
        "note": "сквозь",
        "why": "Through обозначает путь через внутреннее пространство туннеля."
      },
      {
        "pre": "She went ",
        "correct": "up",
        "wrong": "under",
        "post": " the stairs.",
        "ru": "Она поднялась по лестнице.",
        "note": "вверх",
        "why": "Up обозначает подъём по лестнице."
      },
      {
        "pre": "He jumped ",
        "correct": "over",
        "wrong": "under",
        "post": " the fence.",
        "ru": "",
        "note": "через",
        "why": "Over означает движение через верх препятствия."
      },
      {
        "pre": "They walked ",
        "correct": "across",
        "wrong": "along",
        "post": " the street.",
        "ru": "",
        "note": "На другую сторону улицы.",
        "why": "Across обозначает переход на другую сторону."
      },
      {
        "pre": "We walked ",
        "correct": "along",
        "wrong": "into",
        "post": " the river.",
        "ru": "",
        "note": "вдоль берега",
        "why": "Along означает движение вдоль реки."
      },
      {
        "pre": "The cat ran ",
        "correct": "out of",
        "wrong": "on",
        "post": " the room.",
        "ru": "",
        "note": "из",
        "why": "Out of показывает движение из помещения наружу."
      }
    ]
  },
  {
    "n": 111,
    "title": "on at by with about",
    "topic": "Предлоги",
    "rule": "Устойчивые сочетания: on holiday/on TV, at the age of/at speed, by bus/by hand, with + инструмент или спутник, about + тема. By может обозначать способ или исполнителя в пассиве.",
    "items": [
      {
        "pre": "We went there ",
        "correct": "by",
        "wrong": "on",
        "post": " bus.",
        "ru": "Мы поехали туда на автобусе.",
        "note": "",
        "why": "By bus обозначает способ передвижения без артикля."
      },
      {
        "pre": "She's ",
        "correct": "on",
        "wrong": "in",
        "post": " holiday.",
        "ru": "Она в отпуске.",
        "note": "",
        "why": "On holiday означает в отпуске."
      },
      {
        "pre": "I cut the paper ",
        "correct": "with",
        "wrong": "by",
        "post": " scissors.",
        "ru": "",
        "note": "",
        "why": "Инструмент scissors вводится через with."
      },
      {
        "pre": "He left school ",
        "correct": "at",
        "wrong": "on",
        "post": " the age of sixteen.",
        "ru": "",
        "note": "",
        "why": "Возраст выражается сочетанием at the age of."
      },
      {
        "pre": "We talked ",
        "correct": "about",
        "wrong": "with",
        "post": " the film.",
        "ru": "",
        "note": "о фильме",
        "why": "About вводит тему разговора."
      },
      {
        "pre": "This book was written ",
        "correct": "by",
        "wrong": "with",
        "post": " a young author.",
        "ru": "",
        "note": "",
        "why": "Автор действия в пассивной конструкции вводится через by."
      }
    ]
  },
  {
    "n": 112,
    "title": "afraid of ..., good at ... etc. of/at/for etc. (prepositions) + -ing",
    "topic": "Предлоги",
    "rule": "Прилагательное часто требует свой предлог: afraid of, good at, interested in, angry with, sorry for. После предлога, если далее глагол, используем -ing, а не to-infinitive.",
    "items": [
      {
        "pre": "I'm interested ",
        "correct": "in",
        "wrong": "at",
        "post": " history.",
        "ru": "Я интересуюсь историей.",
        "note": "",
        "why": "Interested требует предлога in."
      },
      {
        "pre": "She's good at ",
        "correct": "drawing",
        "wrong": "to draw",
        "post": ".",
        "ru": "Она хорошо рисует.",
        "note": "",
        "why": "После at глагол принимает форму drawing."
      },
      {
        "pre": "He's afraid ",
        "correct": "of",
        "wrong": "from",
        "post": " dogs.",
        "ru": "",
        "note": "",
        "why": "Afraid сочетается с of."
      },
      {
        "pre": "Thank you for ",
        "correct": "helping",
        "wrong": "to help",
        "post": " me.",
        "ru": "",
        "note": "",
        "why": "После предлога for нужна форма helping."
      },
      {
        "pre": "I'm tired of ",
        "correct": "waiting",
        "wrong": "to wait",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "После of нужна форма waiting."
      },
      {
        "pre": "Are you interested ",
        "correct": "in",
        "wrong": "of",
        "post": " learning French?",
        "ru": "",
        "note": "",
        "why": "Interested сочетается с in перед learning."
      }
    ]
  },
  {
    "n": 113,
    "title": "listen to ..., look at ... etc. (verb + preposition)",
    "topic": "Предлоги",
    "rule": "Некоторые глаголы требуют определённый предлог: listen to, look at, wait for, depend on, belong to, ask for. Запоминай вместе с глаголом; в русском часто другой предлог или его нет.",
    "items": [
      {
        "pre": "Listen ",
        "correct": "to",
        "wrong": "at",
        "post": " this song.",
        "ru": "Послушай эту песню.",
        "note": "",
        "why": "Перед объектом после listen нужен to."
      },
      {
        "pre": "We're waiting ",
        "correct": "for",
        "wrong": "to",
        "post": " the bus.",
        "ru": "Мы ждём автобус.",
        "note": "",
        "why": "Перед тем, кого ждут, употребляется for."
      },
      {
        "pre": "Look ",
        "correct": "at",
        "wrong": "to",
        "post": " the picture.",
        "ru": "",
        "note": "",
        "why": "Look at означает направить взгляд на предмет."
      },
      {
        "pre": "It depends ",
        "correct": "on",
        "wrong": "of",
        "post": " the weather.",
        "ru": "",
        "note": "",
        "why": "Depend сочетается с on."
      },
      {
        "pre": "This bag belongs ",
        "correct": "to",
        "wrong": "for",
        "post": " me.",
        "ru": "",
        "note": "",
        "why": "Belong to выражает принадлежность."
      },
      {
        "pre": "She asked ",
        "correct": "for",
        "wrong": "to",
        "post": " a glass of water.",
        "ru": "",
        "note": "",
        "why": "Ask for означает попросить предмет."
      }
    ]
  },
  {
    "n": 114,
    "title": "go in, fall off, run away etc. (phrasal verbs 1)",
    "topic": "Фразовые глаголы",
    "rule": "Phrasal verb состоит из глагола и частицы (in/out/up/down/off/away и др.). В этом юните тренируем сочетания без объекта: sit down, get up, go out, fall off, come back. Частица обычно идёт сразу после глагола.",
    "items": [
      {
        "pre": "Please come ",
        "correct": "in",
        "wrong": "on",
        "post": ".",
        "ru": "Пожалуйста, входите.",
        "note": "войдите",
        "why": "Come in означает войти."
      },
      {
        "pre": "The plane took ",
        "correct": "off",
        "wrong": "on",
        "post": ".",
        "ru": "Самолёт взлетел.",
        "note": "",
        "why": "Take off означает взлететь."
      },
      {
        "pre": "I get ",
        "correct": "up",
        "wrong": "on",
        "post": " at seven.",
        "ru": "",
        "note": "встаю",
        "why": "Get up означает встать с постели."
      },
      {
        "pre": "She went ",
        "correct": "out",
        "wrong": "off",
        "post": " for a walk.",
        "ru": "",
        "note": "вышла",
        "why": "Go out означает выйти из дома."
      },
      {
        "pre": "The children ran ",
        "correct": "away",
        "wrong": "on",
        "post": ".",
        "ru": "",
        "note": "убежали",
        "why": "Run away означает убежать."
      },
      {
        "pre": "When did you come ",
        "correct": "back",
        "wrong": "on",
        "post": "?",
        "ru": "",
        "note": "вернулся",
        "why": "Come back означает вернуться."
      }
    ]
  },
  {
    "n": 115,
    "title": "put on your shoes put your shoes on (phrasal verbs 2)",
    "topic": "Фразовые глаголы",
    "rule": "У отделяемых фразовых глаголов с существительным возможны два порядка: turn off the light / turn the light off. Если дополнение — местоимение it/them, оно ставится между глаголом и частицей. Не все фразовые глаголы отделяемы.",
    "items": [
      {
        "pre": "Please turn ",
        "correct": "it off",
        "wrong": "off it",
        "post": ".",
        "ru": "Пожалуйста, выключи это.",
        "note": "",
        "why": "Местоимение it ставится между turn и off."
      },
      {
        "pre": "She put ",
        "correct": "them on",
        "wrong": "on them",
        "post": ".",
        "ru": "Она надела их.",
        "note": "",
        "why": "Местоимение them ставится между put и on."
      },
      {
        "pre": "Pick ",
        "correct": "it up",
        "wrong": "up it",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Местоимение it ставится между pick и up."
      },
      {
        "pre": "He took ",
        "correct": "his coat off",
        "wrong": "off it his coat",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "His coat уже обозначает объект, второе дополнение it лишнее."
      },
      {
        "pre": "Don't throw ",
        "correct": "it away",
        "wrong": "away it",
        "post": ".",
        "ru": "",
        "note": "",
        "why": "Местоимение it ставится между throw и away."
      },
      {
        "pre": "Can you turn ",
        "correct": "the radio down",
        "wrong": "down it the radio",
        "post": "?",
        "ru": "",
        "note": "",
        "why": "The radio уже обозначает объект, добавлять it не нужно."
      }
    ]
  }
];
