const courseUnits = [
  {
    "n": 1,
    "title": "am/is/are",
    "topic": "Глагол to be",
    "rule": "В настоящем времени be связывает человека или предмет с описанием, местом, возрастом или профессией. I → am; he/she/it и один предмет → is; you/we/they и несколько предметов → are. Для отрицания добавляем not; сокращаем I am → I'm, she is → she's, they are → they're, is not → isn't, are not → aren't. В выражениях that’s my bag и here’s your key знак ’s заменяет is. Вопросы изучаются в Unit 2.",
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
      ],
      [
        "Где в русском нет глагола",
        "В «Я дома» и «Я устал» одна и та же скрытая связка. В английском она обязательна. Сначала замени имя или группу местоимением, затем выбери форму be. My brother соответствует he, а my brother and I — we."
      ],
      [
        "Состояние и действие",
        "В I am hungry слово hungry описывает состояние. В I eat глагол eat уже выражает действие, поэтому добавлять am перед ним нельзя. С профессией в единственном числе обычно нужен a или an."
      ]
    ],
    "examples": [
      [
        "I am an architect.",
        "Я архитектор."
      ],
      [
        "My parents are at work.",
        "Мои родители на работе."
      ],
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
      ],
      [
        "Как построить вопрос из ответа",
        "Найди am, is или are и перенеси перед всей группой, которая называет человека или предмет. Вопросительное слово, если оно есть, поставь ещё раньше. Остальные слова оставь на месте."
      ],
      [
        "Как ответить за себя",
        "На вопрос с you отвечай от своего лица с I или we. В коротком утвердительном ответе произнеси форму полностью — Yes, I am. В отрицательном можно сократить — No, I’m not."
      ]
    ],
    "examples": [
      [
        "Is your new office here?",
        "Твой новый офис здесь?"
      ],
      [
        "Where is your new office?",
        "Где твой новый офис?"
      ],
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
    ],
    "details": [
      [
        "Что происходит в этот период",
        "Представь процесс изнутри. Он может идти прямо сейчас или занимать несколько недель. Временную работу над проектом тоже можно описать этой формой, даже во время перерыва."
      ],
      [
        "Как собрать форму",
        "Кто + am/is/are + глагол с -ing. Для отрицания поставь not после связки. Убери немое e в make → making, удвой последнюю согласную в run → running, замени ie на y в lie → lying. В play буква y сохраняется."
      ]
    ],
    "examples": [
      [
        "I’m drawing a plan.",
        "Я сейчас черчу план."
      ],
      [
        "We aren’t working this week.",
        "На этой неделе мы не работаем."
      ],
      [
        "Mia is painting now.",
        "Мия сейчас рисует."
      ],
      [
        "We are waiting for the lift.",
        "Мы ждём лифт."
      ],
      [
        "The baby is sleeping now.",
        ""
      ],
      [
        "I am not working today.",
        ""
      ],
      [
        "He is writing an email.",
        ""
      ],
      [
        "The dog is running in the garden.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как спросить о процессе",
        "Сначала составь утверждение и вынеси только am, is или are вперёд. Окончание -ing у смыслового глагола остаётся. Если спрашиваешь о самом действии, используй What и doing."
      ],
      [
        "Короткий ответ",
        "Повтори форму be, согласовав её уже с ответом. На Are you waiting? можно ответить Yes, I am. Когда who само обозначает действующее лицо, отдельное местоимение не нужно — Who is waiting?"
      ]
    ],
    "examples": [
      [
        "Are the children sleeping?",
        "Дети спят?"
      ],
      [
        "Why is Ben laughing?",
        "Почему Бен смеётся?"
      ],
      [
        "Are you listening?",
        "Ты слушаешь?"
      ],
      [
        "What is Leo doing now?",
        "Что сейчас делает Лео?"
      ],
      [
        "Is she cooking?",
        ""
      ],
      [
        "Why are they laughing?",
        ""
      ],
      [
        "Are you waiting? — Yes, I am.",
        ""
      ],
      [
        "Is it raining?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Is she cooking?",
        "She — единственное число, поэтому Is she cooking?"
      ],
      [
        "",
        "Why are they laughing?",
        "В вопросе с why сначала идут are и подлежащее they."
      ],
      [
        "",
        "Are you waiting? — Yes, I am.",
        "Краткий ответ на Are you ...? с I: Yes, I am."
      ]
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
    ],
    "details": [
      [
        "Как найти нужное окончание",
        "Определи, кто выполняет действие. Одно имя, профессия или предмет обычно заменяются на he, she или it. Два имени с and дают they. С I и you окончание не добавляется, даже когда речь об одном человеке."
      ],
      [
        "Как писать форму для he, she, it",
        "Обычно добавь -s. После -s, -sh, -ch, -x часто нужно -es — watches, fixes. Согласная перед y даёт studies, гласная оставляет plays. Отдельно запомни has, does, goes. Частота действия не влияет на окончание."
      ]
    ],
    "examples": [
      [
        "My sister designs houses.",
        "Моя сестра проектирует дома."
      ],
      [
        "My sisters design houses.",
        "Мои сёстры проектируют дома."
      ],
      [
        "Anna works near the station.",
        "Анна работает рядом со станцией."
      ],
      [
        "We visit our friends on Fridays.",
        "Мы навещаем друзей по пятницам."
      ],
      [
        "He goes to the gym.",
        ""
      ],
      [
        "My sister studies French.",
        ""
      ],
      [
        "The shop opens at nine.",
        ""
      ],
      [
        "Jack has a bicycle.",
        ""
      ]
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
    ],
    "details": [
      [
        "Куда переносится окончание",
        "Для отрицания действия выбери do not или does not. В does уже выражено третье лицо единственного числа. Поэтому исходное likes превращается в doesn’t like, а has — в doesn’t have."
      ],
      [
        "Когда do не нужен",
        "Различай действие и описание. В She doesn’t work здесь отрицается work. В She isn’t busy отрицается состояние, поэтому not присоединяется к is. Одного отрицания достаточно."
      ]
    ],
    "examples": [
      [
        "He doesn’t drive.",
        "Он не водит машину."
      ],
      [
        "They don’t drive at night.",
        "Они не ездят ночью."
      ],
      [
        "I don't eat meat.",
        "Я не ем мясо."
      ],
      [
        "She doesn't drive to work.",
        "Она не ездит на работу на машине."
      ],
      [
        "It doesn't snow here often.",
        ""
      ],
      [
        "They don't know the answer.",
        ""
      ],
      [
        "My dad doesn't watch TV.",
        ""
      ],
      [
        "We don't need a taxi.",
        ""
      ]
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
    ],
    "details": [
      [
        "Вопрос о привычке",
        "Поставь Do или Does перед тем, кто выполняет действие. Дальше идёт начальная форма без to. В Does Anna work? имя Anna определяет выбор does, а work остаётся без окончания."
      ],
      [
        "Что именно нужно узнать",
        "Для места добавь Where, для времени — When, для частоты — How often. На общий вопрос достаточно Yes, she does. На Where нужна информация о месте. В What do you do? первое do помогает задать вопрос, второе означает занятие."
      ]
    ],
    "examples": [
      [
        "Does Ben work here?",
        "Бен здесь работает?"
      ],
      [
        "Where does Ben work?",
        "Где работает Бен?"
      ],
      [
        "Do you work nearby?",
        "Ты работаешь рядом?"
      ],
      [
        "Where does Ben live?",
        "Где живёт Бен?"
      ],
      [
        "Does she like tea?",
        ""
      ],
      [
        "Do your friends speak English?",
        ""
      ],
      [
        "How often do you walk to work?",
        ""
      ],
      [
        "Does it work? — Yes, it does.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как выбрать точку зрения",
        "Если описываешь обычный распорядок, бери Present Simple. Если показываешь действие в развитии или временное исключение, бери Present Continuous. Сравни обычный маршрут и то, как человек добирается именно сегодня."
      ],
      [
        "Почему now не решает всё",
        "Know, understand, want и need обычно обозначают состояние. Даже со словом now естественно I understand now. У некоторых глаголов выбор зависит от смысла — I think значит «я считаю», I’m thinking about — «я обдумываю»."
      ]
    ],
    "examples": [
      [
        "I walk to work.",
        "Я хожу на работу пешком."
      ],
      [
        "I’m taking the bus today.",
        "Сегодня я еду на автобусе."
      ],
      [
        "He usually walks to work.",
        "Обычно он ходит на работу пешком."
      ],
      [
        "Look! It is snowing outside.",
        "Смотри, на улице идёт снег."
      ],
      [
        "I know his name.",
        ""
      ],
      [
        "She is staying with us this week.",
        ""
      ],
      [
        "We often eat at home.",
        ""
      ],
      [
        "Listen! Someone is playing the piano.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "I know his name.",
        "Know обозначает состояние знания, обычно используется в Present Simple."
      ],
      [
        "",
        "She is staying with us this week.",
        "This week описывает временное пребывание; форма is staying."
      ],
      [
        "",
        "We often eat at home.",
        "Often описывает обычное действие; с we употребляется eat."
      ]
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
    ],
    "details": [
      [
        "Два способа сказать «у меня есть»",
        "В настоящем времени владение, родственные связи и особенности внешности можно выразить через have или have got. С he, she, it выбирай has. Сокращение she’s got раскрывается как she has got."
      ],
      [
        "Выбери одну схему целиком",
        "С got переставляй have или has перед подлежащим и добавляй not к ним же. Без got обычно нужны do или does и форма have. На Has she got…? отвечай Yes, she has, на Does she have…? — Yes, she does."
      ]
    ],
    "examples": [
      [
        "Have you got a key?",
        "У тебя есть ключ?"
      ],
      [
        "I don’t have a key.",
        "У меня нет ключа."
      ],
      [
        "I have got a new desk.",
        "У меня новый стол."
      ],
      [
        "Has she got a passport?",
        "У неё есть паспорт?"
      ],
      [
        "He has two sisters.",
        ""
      ],
      [
        "We haven't got a car.",
        ""
      ],
      [
        "Do they have a garden?",
        ""
      ],
      [
        "She has got a camera.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как перенести описание в прошлое",
        "Замени am и is на was, are на were. Для I тоже нужно was. С you всегда употребляется were, даже при обращении к одному человеку. Это подходит для места, возраста, погоды и состояния."
      ],
      [
        "Вопрос и отрицание",
        "Перенеси was или were перед подлежащим для вопроса. В отрицании добавь not — wasn’t, weren’t. Если хочешь сказать «был дома», одного was достаточно. Для «пошёл домой» нужен отдельный глагол движения."
      ]
    ],
    "examples": [
      [
        "I was at home yesterday.",
        "Вчера я был дома."
      ],
      [
        "Were you at work?",
        "Ты был на работе?"
      ],
      [
        "I was at the museum yesterday.",
        "Вчера я был в музее."
      ],
      [
        "The streets were empty last night.",
        "Прошлой ночью улицы были пустыми."
      ],
      [
        "Were you busy?",
        ""
      ],
      [
        "It wasn't cold.",
        ""
      ],
      [
        "My keys were on the desk.",
        ""
      ],
      [
        "Where was Nina yesterday?",
        ""
      ]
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
    ],
    "details": [
      [
        "Законченное событие",
        "Выбери Past Simple, если рассказываешь, что произошло в завершённый период. В цепочке событий каждый глагол в прошедшем времени продвигает рассказ дальше. У обычных глаголов одна форма для всех лиц."
      ],
      [
        "Как получить вторую форму",
        "К правильному глаголу добавь -ed, после e только -d. Сравни study → studied и play → played. В stop → stopped конечная согласная удваивается. Неправильные формы bought, went и saw запоминай в коротких фразах."
      ]
    ],
    "examples": [
      [
        "She opened the window.",
        "Она открыла окно."
      ],
      [
        "We went outside.",
        "Мы вышли на улицу."
      ],
      [
        "We visited the gallery last Saturday.",
        "Мы посетили галерею в прошлую субботу."
      ],
      [
        "Tom bought a jacket yesterday.",
        "Том вчера купил куртку."
      ],
      [
        "She studied last night.",
        ""
      ],
      [
        "I went home early.",
        ""
      ],
      [
        "They stopped at the cafe.",
        ""
      ],
      [
        "He saw a fox.",
        ""
      ]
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
    ],
    "details": [
      [
        "Где выражено прошлое",
        "В вопросе Did + кто + начальная форма. В отрицании кто + didn’t + начальная форма. Прошлое уже обозначено словом did, поэтому bought возвращается к buy, а went — к go."
      ],
      [
        "Как уточнить детали",
        "Поставь Where, When или Why перед did. В кратком ответе оставь did или didn’t. С was и were схема другая — Was he there? Если спрашиваешь, кто сам совершил действие, скажи Who came?"
      ]
    ],
    "examples": [
      [
        "Did you see the film?",
        "Ты посмотрел фильм?"
      ],
      [
        "I didn’t see the end.",
        "Я не видел конец."
      ],
      [
        "I didn't see your message.",
        "Я не видел твоё сообщение."
      ],
      [
        "Did you find your bag?",
        "Ты нашёл сумку?"
      ],
      [
        "She didn't buy tickets.",
        ""
      ],
      [
        "When did he leave?",
        ""
      ],
      [
        "We didn't go out yesterday.",
        ""
      ],
      [
        "Did they arrive on time?",
        ""
      ]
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
    ],
    "details": [
      [
        "Момент внутри действия",
        "Мысленно останови прошлое на определённом кадре. Что человек делал в этот момент? Скажи, кто был занят, добавь was или were и форму с -ing. Из этой формы неизвестно, закончил ли он дело."
      ],
      [
        "Как менять фразу",
        "С I, he, she, it ставь was, с we, you, they — were. Для отрицания добавь not после первого глагола, для вопроса вынеси его вперёд. Время можно уточнить выражением at eight yesterday."
      ]
    ],
    "examples": [
      [
        "At eight I was cooking.",
        "В восемь я готовил."
      ],
      [
        "What were you doing then?",
        "Что ты тогда делал?"
      ],
      [
        "I was drawing at six yesterday.",
        "Вчера в шесть я рисовал."
      ],
      [
        "They were eating at noon.",
        "В полдень они ели."
      ],
      [
        "She wasn't sleeping at ten.",
        ""
      ],
      [
        "Were you studying at eight?",
        ""
      ],
      [
        "The children were playing in the yard.",
        ""
      ],
      [
        "What was he doing at midnight?",
        ""
      ]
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
    ],
    "details": [
      [
        "Фон и событие",
        "Для действия, которое уже шло, используй was/were + -ing. Новое событие, произошедшее на этом фоне, передай Past Simple. Начинать предложение можно с любой части. Порядок частей не меняет того, что происходило раньше."
      ],
      [
        "Два процесса или цепочка",
        "Два одновременных процесса можно описать с while и двумя длительными формами. Для последовательных завершённых событий обычно нужны две простые формы. When само по себе не определяет время."
      ]
    ],
    "examples": [
      [
        "I was reading when Tom called.",
        "Я читал, когда Том позвонил."
      ],
      [
        "I put the book down and answered.",
        "Я отложил книгу и ответил."
      ],
      [
        "I was walking home when I saw Max.",
        "Я шёл домой, когда увидел Макса."
      ],
      [
        "While I was cooking, the phone rang.",
        "Пока я готовил, зазвонил телефон."
      ],
      [
        "She was reading when the lights went out.",
        ""
      ],
      [
        "He was running when he fell.",
        ""
      ],
      [
        "While we were driving, it started to snow.",
        ""
      ],
      [
        "I dropped my cup while I was washing it.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как прошлое связано с настоящим",
        "Опиши, что к настоящему моменту изменилось. Потеря ключа важна сейчас, потому что дверь не открыть. Выбери have или has и третью форму глагола. У правильных глаголов она совпадает с формой на -ed."
      ],
      [
        "Какая часть меняется",
        "Меняется только have или has. Для вопроса поставь её перед подлежащим, для отрицания добавь not. Сравни lose → lost → lost и break → broke → broken. В She’s broken a cup сокращено has."
      ]
    ],
    "examples": [
      [
        "I’ve lost my key.",
        "Я потерял ключ и сейчас не могу его найти."
      ],
      [
        "Has the train arrived?",
        "Поезд уже прибыл?"
      ],
      [
        "I have lost my ticket.",
        "Я потерял билет (его сейчас нет)."
      ],
      [
        "She has broken her glasses.",
        "Она сломала очки."
      ],
      [
        "The train has arrived.",
        ""
      ],
      [
        "We have finished the report.",
        ""
      ],
      [
        "He has forgotten his password.",
        ""
      ],
      [
        "They have left.",
        ""
      ]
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
    ],
    "details": [
      [
        "Три оттенка результата",
        "Just означает «только что», already — «уже», часто раньше ожиданий. Обычно ставь их между have/has и третьей формой. Yet показывает, что результата ждут, и обычно стоит в конце."
      ],
      [
        "Как меняется перевод yet",
        "В Have you finished yet? спрашиваем «уже?», а в I haven’t finished yet сообщаем «ещё не». Вопрос с already может выражать удивление, что работа закончена так быстро."
      ]
    ],
    "examples": [
      [
        "She has just left.",
        "Она только что ушла."
      ],
      [
        "She hasn’t called yet.",
        "Она ещё не позвонила."
      ],
      [
        "I have just sent the file.",
        "Я только что отправил файл."
      ],
      [
        "She hasn't paid yet.",
        "Она ещё не заплатила."
      ],
      [
        "He has just arrived.",
        ""
      ],
      [
        "Have you packed yet?",
        ""
      ],
      [
        "We have already booked a room.",
        ""
      ],
      [
        "They haven't finished yet.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "He has just arrived.",
        "Just стоит между has и третьей формой arrived."
      ],
      [
        "",
        "Have you packed yet?",
        "Yet в конце вопроса спрашивает, произошло ли действие к этому моменту."
      ],
      [
        "",
        "We have already booked a room.",
        "Have already + V3; book — booked."
      ]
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
    ],
    "details": [
      [
        "Опыт до сегодняшнего дня",
        "Спроси Have you ever + третья форма, когда точная дата не важна. В ответе never само даёт отрицание, поэтому have остаётся утвердительным. Если дальше уточняешь год или дату, переходи к Past Simple."
      ],
      [
        "Been или gone",
        "Has been to обычно означает, что человек посетил место и вернулся. Has gone to сообщает, что он ушёл или уехал туда и пока отсутствует. Для вопроса о жизненном опыте выбирай been."
      ]
    ],
    "examples": [
      [
        "Have you ever been to Rome?",
        "Ты когда-нибудь бывал в Риме?"
      ],
      [
        "Anna has gone to Rome.",
        "Анна уехала в Рим."
      ],
      [
        "Have you ever tried kayaking?",
        "Ты когда-нибудь пробовал каякинг?"
      ],
      [
        "I've never flown in a helicopter.",
        "Я никогда не летал на вертолёте."
      ],
      [
        "Has she ever been to Canada?",
        ""
      ],
      [
        "We have never seen snow here.",
        ""
      ],
      [
        "He has been to Rome twice.",
        ""
      ],
      [
        "Have you ever met a famous writer?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Has she ever been to Canada?",
        "После has нужна третья форма been, не was."
      ],
      [
        "",
        "We have never seen snow here.",
        "Never между have и V3; see → seen."
      ],
      [
        "",
        "He has been to Rome twice.",
        "Been to означает опыт посещения; went — V2, после has нужен V3."
      ]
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
    ],
    "details": [
      [
        "С какого момента и до каких пор",
        "Русское «я знаю её пять лет» описывает состояние, которое началось раньше и сохраняется. По-английски используй have known. Вопрос о длительности начинается с How long have или How long has."
      ],
      [
        "Состояние и занятие",
        "Для know, be и have в значении владения используй простую форму Perfect. Для длительного занятия можно встретить have been working. Не путай How long have you lived here? с вопросом о завершившемся периоде How long did you live there?"
      ]
    ],
    "examples": [
      [
        "How long have you known Max?",
        "Как давно ты знаешь Макса?"
      ],
      [
        "I’ve known him since school.",
        "Я знаю его со школы."
      ],
      [
        "How long have you known Mia?",
        "Как давно ты знаешь Мию?"
      ],
      [
        "I have lived here for six years.",
        "Я живу здесь шесть лет."
      ],
      [
        "How long has he been a teacher?",
        ""
      ],
      [
        "We have had this car since May.",
        ""
      ],
      [
        "She has known him for ten years.",
        ""
      ],
      [
        "How long have they been together?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "How long has he been a teacher?",
        "Для профессии, сохраняющейся до сих пор, How long has he been ...?"
      ],
      [
        "",
        "We have had this car since May.",
        "We требует have; V3 от have — had."
      ],
      [
        "",
        "She has known him for ten years.",
        "For ten years связывает начало знакомства с настоящим: has known."
      ]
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
    ],
    "details": [
      [
        "Интервал или точка отсчёта",
        "For отвечает на «как долго?» и сочетается с отрезком времени. Since указывает начало периода — дату, день или событие. После since может стоять целая часть предложения, например since we met."
      ],
      [
        "Как выразить «назад»",
        "Поставь ago после отрезка времени. Это указывает на завершённый момент в прошлом, поэтому обычно нужен Past Simple. For подходит и для законченного периода — We stayed for a week."
      ]
    ],
    "examples": [
      [
        "I moved here two years ago.",
        "Я переехал сюда два года назад."
      ],
      [
        "I’ve lived here for two years.",
        "Я живу здесь два года."
      ],
      [
        "I've been here for two hours.",
        "Я здесь два часа."
      ],
      [
        "He moved here three months ago.",
        "Он переехал сюда три месяца назад."
      ],
      [
        "We've lived here since 2020.",
        ""
      ],
      [
        "She has worked here for five years.",
        ""
      ],
      [
        "I called him an hour ago.",
        ""
      ],
      [
        "It has rained since Monday.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "We've lived here since 2020.",
        "2020 — начальная точка, поэтому since."
      ],
      [
        "",
        "She has worked here for five years.",
        "Five years — длительность, поэтому for."
      ],
      [
        "",
        "I called him an hour ago.",
        "An hour ago — час назад, завершённое событие."
      ]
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
    ],
    "details": [
      [
        "Как выбрать между двумя временами",
        "Если назван завершённый период — yesterday, last May, in 2020 — выбирай Past Simple. Если важен нынешний результат или опыт до сих пор, подойдёт Present Perfect. Отсутствие даты само по себе не требует Perfect."
      ],
      [
        "Как вести разговор",
        "Можно начать с вопроса об опыте, а после положительного ответа уточнить, когда это произошло. С today возможны обе формы в зависимости от того, рассматриваешь ли ты период до настоящего момента или отдельный завершённый эпизод."
      ]
    ],
    "examples": [
      [
        "Have you seen this film?",
        "Ты видел этот фильм?"
      ],
      [
        "When did you see it?",
        "Когда ты его посмотрел?"
      ],
      [
        "I saw her yesterday.",
        "Я видел её вчера."
      ],
      [
        "I have lost my keys.",
        "Я потерял ключи и не могу открыть дверь."
      ],
      [
        "He went to Paris last year.",
        ""
      ],
      [
        "We visited them on Sunday last week.",
        ""
      ],
      [
        "She has just finished her work.",
        ""
      ],
      [
        "Did you call him last night?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "He went to Paris last year.",
        "Last year — законченный год, поэтому went."
      ],
      [
        "",
        "We visited them on Sunday last week.",
        "Last week указывает на законченный период: visited."
      ],
      [
        "",
        "She has just finished her work.",
        "Present Perfect требует третью форму finished, не finish."
      ]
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
    ],
    "details": [
      [
        "Кто в центре внимания",
        "Если главное — что сделали с предметом, начни с этого предмета. Затем поставь be в нужном времени и третью форму действия. Если исполнитель важен, добавь by и назови его. Неизвестного исполнителя можно опустить."
      ],
      [
        "Как согласовать форму",
        "Время и число выражает be — is made, are made, was made, were made. Форма made не меняется. Для вопроса перенеси be вперёд. Для отрицания добавь not сразу после be."
      ]
    ],
    "examples": [
      [
        "They built the bridge in 1990.",
        "Они построили мост в 1990 году."
      ],
      [
        "The bridge was built in 1990.",
        "Мост построили в 1990 году."
      ],
      [
        "The library is closed on Mondays.",
        "Библиотека закрыта по понедельникам."
      ],
      [
        "These houses were built in 2005.",
        "Эти дома построили в 2005 году."
      ],
      [
        "The windows are cleaned each week.",
        ""
      ],
      [
        "The bridge was repaired last year.",
        ""
      ],
      [
        "English is spoken here.",
        ""
      ],
      [
        "The letters were sent yesterday.",
        ""
      ]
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
    ],
    "details": [
      [
        "Процесс или готовый результат",
        "Если над предметом сейчас работают, используй am/is/are being + третья форма. Если к настоящему моменту действие уже выполнено, используй have/has been + третья форма. В обеих схемах предмет получает действие."
      ],
      [
        "Как разобрать длинную форму",
        "В are being painted первое слово согласуется с предметами, being указывает на процесс, painted называет действие. В have been painted результат уже достигнут. В вопросе переставляй только самое первое слово."
      ]
    ],
    "examples": [
      [
        "The walls are being painted.",
        "Стены сейчас красят."
      ],
      [
        "The walls have been painted.",
        "Стены уже покрасили."
      ],
      [
        "The roof is being repaired now.",
        "Крышу сейчас ремонтируют."
      ],
      [
        "The documents have been signed.",
        "Документы подписаны."
      ],
      [
        "The road is being widened today.",
        ""
      ],
      [
        "The package has been delivered.",
        ""
      ],
      [
        "The rooms are being painted.",
        ""
      ],
      [
        "The work has been finished.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как узнать конструкцию",
        "Посмотри, что идёт за первым глаголом. Be с формой на -ing показывает процесс, be с третьей формой часто обозначает пассив. Have с третьей формой образует Perfect. После do, does и did нужен глагол без окончаний."
      ],
      [
        "Как задать вопрос",
        "Если вспомогательный глагол уже есть, перемести его перед подлежащим. Если перед тобой обычное утверждение в Present или Past Simple, добавь do, does или did. Основной глагол после них возвращается к начальной форме."
      ]
    ],
    "examples": [
      [
        "Is she working?",
        "Она сейчас работает?"
      ],
      [
        "Has she finished?",
        "Она закончила?"
      ],
      [
        "She is working now.",
        "Она сейчас работает."
      ],
      [
        "I have finished my lunch.",
        "Я закончил обед."
      ],
      [
        "Did you call yesterday?",
        ""
      ],
      [
        "He has lost his bag.",
        ""
      ],
      [
        "They were sitting outside.",
        ""
      ],
      [
        "She doesn't like coffee.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Did you call yesterday?",
        "Вопрос о прошлом действии call строим с Did."
      ],
      [
        "",
        "He has lost his bag.",
        "Has + lost образует Perfect; is lost означает «потерян»."
      ],
      [
        "",
        "They were sitting outside.",
        "Be в прошлом + sitting: were sitting."
      ]
    ]
  },
  {
    "n": 24,
    "title": "Regular and irregular verbs",
    "topic": "Формы глаголов",
    "rule": "У правильных глаголов вторая и третья формы совпадают. У неправильных глаголов их нужно запомнить отдельно. Для простого прошедшего в утверждении выбирай вторую форму, в Present Perfect после have или has — третью.",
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
    ],
    "details": [
      [
        "Три формы одного глагола",
        "Первая форма — словарная, например write. Вторая нужна для утверждения в Past Simple — wrote. Третья используется после вспомогательного have в Perfect и после be в пассиве — written. Это разные роли одного слова."
      ],
      [
        "Как учить группами",
        "У cut все три формы одинаковые. У buy — bought — bought совпадают две последние. У take — took — taken все разные. Для правильных глаголов выучи написание -ed один раз. После did всегда возвращайся к первой форме."
      ]
    ],
    "examples": [
      [
        "I wrote two emails yesterday.",
        "Вчера я написал два электронных письма."
      ],
      [
        "I’ve written three letters today.",
        "Сегодня я написал уже три письма."
      ],
      [
        "I wrote a letter yesterday.",
        "Вчера я написал письмо."
      ],
      [
        "She has taken my pen.",
        "Она взяла мою ручку."
      ],
      [
        "We played tennis last week.",
        ""
      ],
      [
        "He has eaten lunch.",
        ""
      ],
      [
        "They went to Spain last year.",
        ""
      ],
      [
        "I've seen this film.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как сообщить о договорённости",
        "Если встреча назначена, билет куплен или время согласовано, можно использовать am/is/are + глагол с -ing. Уточнение tomorrow, tonight или on Friday показывает, что речь идёт о будущем."
      ],
      [
        "План человека и расписание",
        "Для личной договорённости естественно I’m leaving at six. Для официального расписания часто берут Present Simple — The train leaves at six. В вопросе о планах вынеси be перед человеком."
      ]
    ],
    "examples": [
      [
        "I’m meeting Eve tonight.",
        "Сегодня вечером я встречаюсь с Евой."
      ],
      [
        "What are you doing on Sunday?",
        "Какие у тебя планы на воскресенье?"
      ],
      [
        "I am meeting my dentist tomorrow.",
        "Завтра я встречаюсь с дантистом."
      ],
      [
        "We are flying to Berlin on Friday.",
        "В пятницу мы летим в Берлин."
      ],
      [
        "What are you doing this evening?",
        ""
      ],
      [
        "She is having dinner with us at seven.",
        ""
      ],
      [
        "They are leaving tomorrow morning.",
        ""
      ],
      [
        "I am not working next Monday.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "What are you doing this evening?",
        "В вопросе о планах are перед you: What are you doing?"
      ],
      [
        "",
        "She is having dinner with us at seven.",
        "Для договорённости нужна форма is having, не is have."
      ],
      [
        "",
        "They are leaving tomorrow morning.",
        "They требует are + leaving."
      ]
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
    ],
    "details": [
      [
        "Намерение или видимый признак",
        "Be going to подходит для заранее принятого решения, даже если подробности ещё не согласованы. Этой же формой предсказывают событие по тому, что видно сейчас, например по тёмным тучам."
      ],
      [
        "Где поставить глагол",
        "Кто + am/is/are + going to + начальная форма. Для отрицания поставь not после be. Отличай I’m going to school, где school — место, от I’m going to study, где study — планируемое действие."
      ]
    ],
    "examples": [
      [
        "We’re going to move.",
        "Мы собираемся переехать."
      ],
      [
        "Look out! It’s going to fall.",
        "Осторожно! Сейчас это упадёт."
      ],
      [
        "I'm going to buy a desk.",
        "Я собираюсь купить стол."
      ],
      [
        "Look at the clouds! It is going to rain.",
        "Посмотри на облака! Похоже, будет дождь."
      ],
      [
        "We are going to cook dinner.",
        ""
      ],
      [
        "She isn't going to drive tonight.",
        ""
      ],
      [
        "Are you going to study this weekend?",
        ""
      ],
      [
        "He is going to visit his aunt.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "We are going to cook dinner.",
        "We требует are going to."
      ],
      [
        "",
        "She isn't going to drive tonight.",
        "После going нужен to drive."
      ],
      [
        "",
        "Are you going to study this weekend?",
        "В вопросе Are ставится перед you, затем going to."
      ]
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
    ],
    "details": [
      [
        "Как выразить прогноз",
        "Для предположения о будущем поставь will между подлежащим и глаголом. После will нет to и окончания -s, даже если подлежащее he или she. Для состояния оставь be — will be ready."
      ],
      [
        "Отрицание и вопрос",
        "Will not сокращается до won’t, а will после местоимения до ’ll. В вопросе Will идёт перед подлежащим. В ответе Yes, I will сокращение ’ll в самом конце не используют."
      ]
    ],
    "examples": [
      [
        "I think it will be cold.",
        "Думаю, будет холодно."
      ],
      [
        "Will the shop be open?",
        "Магазин будет открыт?"
      ],
      [
        "I think it will be sunny tomorrow.",
        "Думаю, завтра будет солнечно."
      ],
      [
        "They won't arrive before nine.",
        "Они не приедут до девяти."
      ],
      [
        "She will wait for us.",
        ""
      ],
      [
        "Will you be there tomorrow?",
        ""
      ],
      [
        "I don't think he will come.",
        ""
      ],
      [
        "The weather will get colder.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "She will wait for us.",
        "Will не меняется с she; не добавляем -s."
      ],
      [
        "",
        "Will you be there tomorrow?",
        "Вопрос строится Will + you + be?"
      ],
      [
        "",
        "I don't think he will come.",
        "После will употребляется come без -s."
      ]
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
    ],
    "details": [
      [
        "Решение в момент речи",
        "Если прямо сейчас решил помочь, пообещал что-то или отреагировал на новую информацию, естественно сказать I’ll + глагол. Для уже намеченного намерения часто подходит I’m going to."
      ],
      [
        "Предложение помощи и совместный план",
        "Shall I…? означает «мне сделать?», а Shall we…? — «давай сделаем?». В просьбе к собеседнику употребляют Will you…? Выбирай местоимение по тому, кто будет выполнять действие."
      ]
    ],
    "examples": [
      [
        "I’ll carry your bag.",
        "Я понесу твою сумку."
      ],
      [
        "Shall we take a taxi?",
        "Может, возьмём такси?"
      ],
      [
        "The phone is ringing. I will answer it.",
        "Звонит телефон. Я отвечу."
      ],
      [
        "Shall I open the window?",
        "Открыть окно?"
      ],
      [
        "Don't worry. I'll help you.",
        ""
      ],
      [
        "Shall we have lunch now?",
        ""
      ],
      [
        "I'll carry your bag.",
        ""
      ],
      [
        "I promise I won't forget.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Don't worry. I'll help you.",
        "После I'll (= I will) нужен help без to."
      ],
      [
        "",
        "Shall we have lunch now?",
        "Совместное предложение — Shall we ...? с инверсией."
      ],
      [
        "",
        "I'll carry your bag.",
        "После I'll употребляется carry, не carrying."
      ]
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
    ],
    "details": [
      [
        "Как передать неуверенность",
        "Поставь might перед начальной формой, когда событие возможно, но ты не берёшься его предсказывать уверенно. Состояние тоже требует глагола — might be busy. Для всех лиц форма одна."
      ],
      [
        "Что именно отрицается",
        "Might not come значит «возможно, не придёт». Отрицание относится к действию. Сравни с won’t come, где говорящий увереннее сообщает, что человек не придёт. После might не нужны do и to."
      ]
    ],
    "examples": [
      [
        "We might stay at home.",
        "Возможно, мы останемся дома."
      ],
      [
        "It might not rain.",
        "Возможно, дождя не будет."
      ],
      [
        "It might rain later.",
        "Позже, возможно, пойдёт дождь."
      ],
      [
        "She might not come tonight.",
        "Возможно, она не придёт сегодня вечером."
      ],
      [
        "He might be busy.",
        ""
      ],
      [
        "We might take a taxi.",
        ""
      ],
      [
        "They might stay at home.",
        ""
      ],
      [
        "I might call you tomorrow.",
        ""
      ]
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
    ],
    "details": [
      [
        "Умение и возможность",
        "Can и could ставятся перед глаголом без to. Can обозначает умение или возможность сейчас. Could часто передаёт общее умение в прошлом. Отрицательные формы — cannot, can’t и couldn’t."
      ],
      [
        "Когда could относится к настоящему",
        "В просьбе Could you…? слово could делает обращение мягче. Прошлого времени здесь нет. Чтобы попросить разрешения для себя, используй Can I…? Порядок в вопросе — сначала can или could, затем действующее лицо."
      ]
    ],
    "examples": [
      [
        "I could swim when I was six.",
        "В шесть лет я уже умел плавать."
      ],
      [
        "Could you open the door?",
        "Не могли бы вы открыть дверь?"
      ],
      [
        "I can swim well.",
        "Я хорошо плаваю."
      ],
      [
        "At five, she could read already.",
        "В пять лет она уже умела читать."
      ],
      [
        "He can't drive.",
        ""
      ],
      [
        "Can you hear me?",
        ""
      ],
      [
        "They could play chess as children.",
        ""
      ],
      [
        "We couldn't find the address.",
        ""
      ]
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
    ],
    "details": [
      [
        "Запрет и отсутствие необходимости",
        "Must выражает обязательность. Mustn’t означает, что действие запрещено. Don’t need to означает, что можно обойтись без действия, но при желании его можно выполнить. Русское «не надо» бывает двусмысленным."
      ],
      [
        "Как выбрать форму",
        "После must и mustn’t сразу ставь действие. В don’t need to сохрани to. Для одного человека в третьем лице получится she doesn’t need to. Спроси себя, разрешено ли действие, прежде чем выбрать отрицание."
      ]
    ],
    "examples": [
      [
        "You mustn’t enter.",
        "Входить запрещено."
      ],
      [
        "You don’t need to enter.",
        "Заходить необязательно."
      ],
      [
        "You must wear a helmet.",
        "Ты должен надеть шлем."
      ],
      [
        "You mustn't touch this wire.",
        "Нельзя трогать этот провод."
      ],
      [
        "You don't need to bring food.",
        ""
      ],
      [
        "He must leave now.",
        ""
      ],
      [
        "We don't need to wait.",
        ""
      ],
      [
        "You mustn't park here.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "You don't need to bring food.",
        "You требует don't need to, не doesn't."
      ],
      [
        "",
        "He must leave now.",
        "После must оставляем leave без -s."
      ],
      [
        "",
        "We don't need to wait.",
        "В конструкции need to необходим to перед wait."
      ]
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
    ],
    "details": [
      [
        "Как дать совет",
        "Should + начальная форма выражает рекомендацию. В отличие от строгого требования с must, совет обычно оставляет выбор. Если советуешь быть осторожнее, не пропускай be перед прилагательным."
      ],
      [
        "Мнение и вопрос",
        "Для отрицательного совета используй shouldn’t. В сочетании с I think часто говорят I don’t think you should… — «думаю, тебе не стоит…». Чтобы попросить совета, начни с Should I…? или What should I…?"
      ]
    ],
    "examples": [
      [
        "You should rest.",
        "Тебе стоит отдохнуть."
      ],
      [
        "Should I call the hotel?",
        "Мне стоит позвонить в отель?"
      ],
      [
        "You should rest today.",
        "Тебе стоит сегодня отдохнуть."
      ],
      [
        "He shouldn't eat so fast.",
        "Ему не стоит так быстро есть."
      ],
      [
        "Should I call her?",
        ""
      ],
      [
        "They should check the price.",
        ""
      ],
      [
        "She should take a coat.",
        ""
      ],
      [
        "We shouldn't leave yet.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как выразить необходимость",
        "Have to часто показывает, что действие требуется по обстоятельствам, расписанию или правилам. С he, she, it используй has to. В прошедшем времени для всех лиц будет had to."
      ],
      [
        "Что происходит после does и did",
        "Вопрос и отрицание строятся как у обычного глагола. После does и did ставь have to. В didn’t have to речь об отсутствии необходимости в прошлом. Это не сообщает, выполнил ли человек действие."
      ]
    ],
    "examples": [
      [
        "She has to work today.",
        "Сегодня ей приходится работать."
      ],
      [
        "Did she have to work yesterday?",
        "Ей пришлось работать вчера?"
      ],
      [
        "I have to work late.",
        "Мне приходится работать допоздна."
      ],
      [
        "She has to take the bus.",
        "Ей приходится ехать на автобусе."
      ],
      [
        "Does he have to pay?",
        ""
      ],
      [
        "We had to wait yesterday.",
        ""
      ],
      [
        "They don't have to come.",
        ""
      ],
      [
        "Did you have to leave early?",
        ""
      ]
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
    ],
    "details": [
      [
        "Предмет или действие",
        "Чтобы предложить вещь, поставь её сразу после Would you like. Чтобы пригласить человека что-то сделать, добавь to и глагол. В ответе I’d like сокращение ’d означает would."
      ],
      [
        "Общее предпочтение или желание сейчас",
        "Do you like tea? спрашивает о привычном вкусе. Would you like some tea? предлагает чай сейчас. На предложение удобно ответить Yes, please или No, thank you. На приглашение — I’d love to."
      ]
    ],
    "examples": [
      [
        "I like coffee.",
        "Я люблю кофе."
      ],
      [
        "I’d like a coffee, please.",
        "Мне кофе, пожалуйста."
      ],
      [
        "Would you like some tea?",
        "Хотите чаю?"
      ],
      [
        "I'd like to sit by the window.",
        "Я хотел бы сесть у окна."
      ],
      [
        "Would you like a coffee?",
        ""
      ],
      [
        "She'd like to visit the museum.",
        ""
      ],
      [
        "Would you like to join us?",
        ""
      ],
      [
        "I'd like a glass of water.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Would you like a coffee?",
        "Would you like a coffee? — вежливое предложение напитка."
      ],
      [
        "",
        "She'd like to visit the museum.",
        "После would like перед глаголом нужен to visit."
      ],
      [
        "",
        "Would you like to join us?",
        "Когда предлагаем действие join, перед ним необходимо to."
      ]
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
    ],
    "details": [
      [
        "Обращение к другому человеку",
        "Для инструкции начни с глагола без to. Подлежащее you обычно подразумевается. Для отрицания поставь Don’t перед действием, в том числе перед be. Please смягчает просьбу в начале или конце фразы."
      ],
      [
        "Когда говорящий участвует",
        "Let’s означает предложение сделать что-то вместе. Для отрицания используй Let’s not + глагол. Сравни Don’t wait — «не жди» и Let’s not wait — «давай не будем ждать»."
      ]
    ],
    "examples": [
      [
        "Please be careful.",
        "Пожалуйста, будь осторожнее."
      ],
      [
        "Let’s take a break.",
        "Давай сделаем перерыв."
      ],
      [
        "Close the door, please.",
        "Закрой дверь, пожалуйста."
      ],
      [
        "Don't touch the paint.",
        "Не трогай краску."
      ],
      [
        "Let's go for a walk.",
        ""
      ],
      [
        "Be careful.",
        ""
      ],
      [
        "Don't forget your bag.",
        ""
      ],
      [
        "Let's not wait here.",
        ""
      ]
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
    ],
    "details": [
      [
        "Что раньше было иначе",
        "Used to + начальная форма передаёт старую привычку или состояние, которое изменилось. Подходят и повторявшиеся прогулки, и прежнее место жительства. Для одного конкретного события используй Past Simple."
      ],
      [
        "Как написать вопрос и отрицание",
        "После did и didn’t пиши use to без конечного d. Отдельно запомни be used to — «быть привыкшим». В I’m used to getting up early после to стоит форма на -ing, потому что это другая конструкция."
      ]
    ],
    "examples": [
      [
        "I used to live here.",
        "Раньше я жил здесь."
      ],
      [
        "Did you use to walk to school?",
        "Ты раньше ходил в школу пешком?"
      ],
      [
        "I used to live in a village.",
        "Раньше я жил в деревне."
      ],
      [
        "She didn't use to like tea.",
        "Раньше она не любила чай."
      ],
      [
        "Did you use to ride a bike?",
        ""
      ],
      [
        "We used to play here.",
        ""
      ],
      [
        "He used to be shy.",
        ""
      ],
      [
        "They didn't use to travel much.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Did you use to ride a bike?",
        "После Did — use to, не used to."
      ],
      [
        "",
        "We used to play here.",
        "После used to нужна базовая play, не played."
      ],
      [
        "",
        "He used to be shy.",
        "После used to нужна начальная be, не was."
      ]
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
    ],
    "details": [
      [
        "Как представить новый предмет",
        "Русская фраза часто начинается с места — «В комнате стол». В английской сначала сообщи о наличии предмета — there is или there are, затем назови его и укажи место. Число выбирай по предмету."
      ],
      [
        "Когда предмет уже знаком",
        "Для одного предмета или неисчисляемого вещества бери is, для нескольких — are. В вопросе поменяй слова местами — Is there…? Если стол уже известен и нужно сказать, где он, начни с The table или It."
      ]
    ],
    "examples": [
      [
        "There is a lamp on the desk.",
        "На столе стоит лампа."
      ],
      [
        "The lamp is near the window.",
        "Лампа у окна."
      ],
      [
        "There is a chair by the door.",
        "У двери есть стул."
      ],
      [
        "There are three lamps in the room.",
        "В комнате три лампы."
      ],
      [
        "Is there a bank nearby?",
        ""
      ],
      [
        "There isn't any juice.",
        ""
      ],
      [
        "Are there any seats left?",
        ""
      ],
      [
        "There are two cats outside.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Is there a bank nearby?",
        "Вопрос Is there a bank? содержит a перед согласным звуком b; дополнительное are не нужно."
      ],
      [
        "",
        "There isn't any juice.",
        "Juice — неисчисляемое, поэтому There isn't."
      ],
      [
        "",
        "Are there any seats left?",
        "Вопрос с seats требует Are there, не There are."
      ]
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
    ],
    "details": [
      [
        "Как менять время конструкции",
        "Сохрани there в начале и измени глагольную часть. В прошлом было что-то одно — there was, несколько — there were. Для будущего числа не различаются — there will be."
      ],
      [
        "Когда важен период до настоящего",
        "Для событий за период до сих пор выбери there has been с единственным числом или there have been с множественным. В вопрос выноси первый глагол — Have there been…? Слово there остаётся."
      ]
    ],
    "examples": [
      [
        "There were two cafés here.",
        "Здесь было два кафе."
      ],
      [
        "There will be a park here.",
        "Здесь будет парк."
      ],
      [
        "There was a storm last night.",
        "Прошлой ночью была буря."
      ],
      [
        "There will be a meeting tomorrow.",
        "Завтра будет собрание."
      ],
      [
        "There were many visitors last week.",
        ""
      ],
      [
        "There has been an accident.",
        ""
      ],
      [
        "There have been two delays.",
        ""
      ],
      [
        "Was there a cafe here?",
        ""
      ]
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
    ],
    "details": [
      [
        "Почему появляется it",
        "В английском описании погоды, времени и расстояния нужно формальное подлежащее. Ставь it, даже если на русский оно отдельно не переводится. Для признака нужен be, а для процесса подходит, например, It’s raining."
      ],
      [
        "Как отличить от there",
        "It’s cold описывает условия. There is snow сообщает, что есть снег. Для оценки действия начни с It is + прилагательное и добавь to с глаголом. Для длительности используй It takes + время."
      ]
    ],
    "examples": [
      [
        "It’s ten kilometres to the airport.",
        "До аэропорта десять километров."
      ],
      [
        "It’s easy to get there.",
        "Туда легко добраться."
      ],
      [
        "It's cold outside.",
        "На улице холодно."
      ],
      [
        "It's half past six.",
        "Половина седьмого."
      ],
      [
        "It is Monday today.",
        ""
      ],
      [
        "It is ten kilometres to the town.",
        ""
      ],
      [
        "It was windy yesterday.",
        ""
      ],
      [
        "It takes an hour to get there.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "It is Monday today.",
        "День недели выражается It is Monday."
      ],
      [
        "",
        "It is ten kilometres to the town.",
        "Для расстояния нужно формальное подлежащее it."
      ],
      [
        "",
        "It was windy yesterday.",
        "О погоде в прошлом говорим It was windy."
      ]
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
    ],
    "details": [
      [
        "Как избежать повтора",
        "Если действие уже названо, во второй части оставь только вспомогательный или модальный глагол. Фраза I can swim, but Jo can’t понятна без повторения swim. Согласуй оставшийся глагол с новым подлежащим."
      ],
      [
        "Если помощника не видно",
        "В обычном Present Simple используй do или does, в Past Simple — did. С be повторяй нужную форму be. В утвердительном ответе на конце говори I am или I have полностью, без сокращения."
      ]
    ],
    "examples": [
      [
        "I like jazz, but Dan doesn’t.",
        "Я люблю джаз, а Дэн нет."
      ],
      [
        "She was tired, but I wasn’t.",
        "Она устала, а я нет."
      ],
      [
        "I like tea, but Sam doesn't.",
        "Я люблю чай, а Сэм нет."
      ],
      [
        "She's tired, but I am not.",
        "Она устала, а я нет."
      ],
      [
        "He can swim, but I can't.",
        ""
      ],
      [
        "I haven't eaten, but they have.",
        ""
      ],
      [
        "We went out, but Nina didn't.",
        ""
      ],
      [
        "I'll come, but he won't.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как показать интерес",
        "На услышанное можно отреагировать коротким вопросом. Повтори вспомогательный глагол с соответствующим местоимением. На I’m tired ответь Are you? На She didn’t come — Didn’t she? Такая реплика передаёт интерес или удивление."
      ],
      [
        "Как попросить подтверждения",
        "У короткого вопроса в конце собственной фразы обычно противоположный знак. После утверждения поставь отрицательный хвостик, после отрицания — утвердительный. Если явного помощника нет, выбери do, does или did."
      ]
    ],
    "examples": [
      [
        "You live here, don’t you?",
        "Ты ведь здесь живёшь?"
      ],
      [
        "He isn’t busy, is he?",
        "Он ведь не занят?"
      ],
      [
        "I'm moving to Leeds. — Are you?",
        "Я переезжаю в Лидс. — Правда?"
      ],
      [
        "I didn't see it. — Didn't you?",
        "Я этого не видел. — Правда?"
      ],
      [
        "She's got a new job. — Has she?",
        ""
      ],
      [
        "You like it, don't you?",
        ""
      ],
      [
        "He isn't here, is he?",
        ""
      ],
      [
        "You've met her, haven't you?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "She's got a new job. — Has she?",
        "She's got = she has got, поэтому Has she?"
      ],
      [
        "",
        "You like it, don't you?",
        "После утвердительного Present Simple с you разделительный вопрос — don't you?"
      ],
      [
        "",
        "He isn't here, is he?",
        "После отрицательного isn't требуется утвердительное is he?"
      ]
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
    ],
    "details": [
      [
        "Как согласиться с собеседником",
        "К утвердительной реплике добавь свой ответ с too в конце. После отрицания используй either в конце отрицательной фразы. По-русски обе конструкции могут переводиться словом «тоже»."
      ],
      [
        "Ответ с обратным порядком",
        "Схема So + помощник + кто нужна после утверждения. После отрицания выбери Neither + помощник + кто, без второго отрицания. Для be повтори be, для can — can, а в Past Simple без be выбери did."
      ]
    ],
    "examples": [
      [
        "I’m hungry. — So am I.",
        "Я голоден. — Я тоже."
      ],
      [
        "I don’t drive. — Neither do I.",
        "Я не вожу машину. — Я тоже."
      ],
      [
        "I'm cold. — So am I.",
        "Мне холодно. — Мне тоже."
      ],
      [
        "I don't like fish. — Neither do I.",
        "Я не люблю рыбу. — Я тоже."
      ],
      [
        "She can swim. I can too.",
        ""
      ],
      [
        "He isn't ready. I'm not ready either.",
        ""
      ],
      [
        "I went home early. — So did I.",
        ""
      ],
      [
        "I haven't eaten. — Neither have I.",
        ""
      ]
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
    ],
    "details": [
      [
        "К чему присоединяется not",
        "Найди первый вспомогательный или модальный глагол. Сразу после него ставится not. Остальная часть остаётся на месте — is not working, has not finished, will not come. С can полная форма пишется слитно — cannot."
      ],
      [
        "Если в утверждении только действие",
        "Добавь don’t, doesn’t или didn’t, а смысловой глагол верни к начальной форме. Для be отдельный do не требуется. Запомни особую краткую форму will not — won’t."
      ]
    ],
    "examples": [
      [
        "He isn’t sleeping.",
        "Он сейчас не спит."
      ],
      [
        "He doesn’t sleep here.",
        "Он здесь не спит."
      ],
      [
        "She isn't working today.",
        "Она сегодня не работает."
      ],
      [
        "We haven't finished yet.",
        "Мы ещё не закончили."
      ],
      [
        "He can't come.",
        ""
      ],
      [
        "I didn't buy it.",
        ""
      ],
      [
        "They aren't ready.",
        ""
      ],
      [
        "My brother doesn't smoke.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как выбрать первое слово",
        "В утверждении найди be, вспомогательный have или модальный глагол. Для общего вопроса перенеси его перед подлежащим. Если сказуемое состоит из нескольких слов, передвинь только первое — Has she arrived?"
      ],
      [
        "Вопрос к обычному действию",
        "Если помощника нет, выбери do, does или did. После подлежащего используй начальную форму. Для специального вопроса добавь в начало слово о нужной информации — where, when, why или how."
      ]
    ],
    "examples": [
      [
        "Do they work here?",
        "Они здесь работают?"
      ],
      [
        "Where did they work?",
        "Где они работали?"
      ],
      [
        "Has Mia arrived?",
        "Мия приехала?"
      ],
      [
        "Do you like coffee?",
        "Ты любишь кофе?"
      ],
      [
        "Is he sleeping?",
        ""
      ],
      [
        "Where did you go?",
        ""
      ],
      [
        "Can she swim?",
        ""
      ],
      [
        "What are they doing?",
        ""
      ]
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
    ],
    "details": [
      [
        "Кто совершил действие",
        "Восстанови ответ, например Tom called Anna. Если неизвестен Tom, замени его на Who и сохрани глагол в прежнем времени. В утвердительном вопросе к подлежащему дополнительное did не требуется."
      ],
      [
        "На кого направлено действие",
        "Если неизвестна Anna, действующее лицо Tom остаётся. Вынеси Who в начало и построй обычный вопрос с did. Ориентируйся на роль слова в ответе, поскольку английское who может переводиться и «кто», и «кого»."
      ]
    ],
    "examples": [
      [
        "Who called Anna?",
        "Кто позвонил Анне?"
      ],
      [
        "Who did Anna call?",
        "Кому позвонила Анна?"
      ],
      [
        "Who called you?",
        "Кто тебе позвонил?"
      ],
      [
        "Who did you call?",
        "Кому ты позвонил?"
      ],
      [
        "What happened yesterday?",
        ""
      ],
      [
        "Who lives upstairs?",
        ""
      ],
      [
        "What did she buy?",
        ""
      ],
      [
        "Who helped Tom?",
        ""
      ]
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
    ],
    "details": [
      [
        "Куда уходит предлог",
        "Начни с возможного ответа — I’m waiting for Ben. Замени Ben на Who и перестрой фразу в вопрос. Предлог for останется в конце. Так же устроены вопросы с talk to, live with и think about."
      ],
      [
        "Что значит What … like",
        "В What is he like? слово like помогает попросить описание характера или особенностей. What does he like? спрашивает о предпочтениях, а What does he look like? — о внешности."
      ]
    ],
    "examples": [
      [
        "Who are you talking to?",
        "С кем ты разговариваешь?"
      ],
      [
        "What is your town like?",
        "Какой у тебя город?"
      ],
      [
        "Who are you waiting for?",
        "Кого ты ждёшь?"
      ],
      [
        "What is your flat like?",
        "Какая у тебя квартира?"
      ],
      [
        "What are they talking about?",
        ""
      ],
      [
        "Who did you go with yesterday?",
        ""
      ],
      [
        "Who is Mia speaking to?",
        ""
      ],
      [
        "What was the hotel like?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "What are they talking about?",
        "Talk about означает обсуждать что-либо."
      ],
      [
        "",
        "Who did you go with yesterday?",
        "Go with somebody означает идти с кем-то; предлог with остаётся в конце вопроса."
      ],
      [
        "",
        "Who is Mia speaking to?",
        "Speak to somebody означает разговаривать с кем-либо."
      ]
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
    ],
    "details": [
      [
        "Свободный или ограниченный выбор",
        "What оставляет ответ открытым. Which предлагает выбор из понятного набора. Оба слова могут стоять перед существительным. Для вопроса о разновидности используй What kind of + название предмета."
      ],
      [
        "Уточнения с how",
        "How old спрашивает возраст, how often — частоту, how far — расстояние. Для цены или количества вещества подойдёт how much, для количества отдельных предметов — how many и существительное во множественном числе."
      ]
    ],
    "examples": [
      [
        "What music do you like?",
        "Какую музыку ты любишь?"
      ],
      [
        "Which of these songs do you prefer?",
        "Какая из этих песен тебе больше нравится?"
      ],
      [
        "What colour is your coat?",
        "Какого цвета твоё пальто?"
      ],
      [
        "Which of these two books do you want?",
        "Какую из этих двух книг ты хочешь?"
      ],
      [
        "How old is your son?",
        ""
      ],
      [
        "How much is this ticket?",
        ""
      ],
      [
        "What kind of music do you listen to?",
        ""
      ],
      [
        "How often do you go swimming?",
        ""
      ]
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
    ],
    "details": [
      [
        "Длительность действия",
        "Чтобы сказать, сколько времени занимает дело, используй It takes + время + to + действие. Если уточняешь, кому нужно это время, поставь me, you, him или другое дополнение сразу после takes."
      ],
      [
        "Как спросить о времени",
        "Начни с How long. В настоящем получится does it take, в прошлом did it take, в будущем will it take. В ответе прошедшего времени восстанови took. После to используй глагол без окончания."
      ]
    ],
    "examples": [
      [
        "How long does it take to get there?",
        "Сколько времени занимает дорога туда?"
      ],
      [
        "It took me an hour to get there.",
        "Я добрался туда за час."
      ],
      [
        "How long does it take to walk there?",
        "Сколько времени идти туда?"
      ],
      [
        "It takes me twenty minutes to get ready.",
        "Мне требуется двадцать минут, чтобы собраться."
      ],
      [
        "How long did it take yesterday?",
        ""
      ],
      [
        "It took her an hour to finish the task.",
        ""
      ],
      [
        "How long will it take to drive there?",
        ""
      ],
      [
        "It took two days to repair the roof.",
        ""
      ]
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
    ],
    "details": [
      [
        "Вопрос внутри другой фразы",
        "После Do you know или I don’t know ставь вопросительное слово, затем подлежащее и глагол как в утверждении. Внутренние do, does или did убираются, а время возвращается к глаголу — where she lives, when he left."
      ],
      [
        "Когда вопросительного слова нет",
        "Если исходный вопрос допускает ответ «да» или «нет», вставь if или whether в значении «ли». Знак в конце зависит от внешней фразы. Do you know…? — вопрос, I don’t know… — сообщение."
      ]
    ],
    "examples": [
      [
        "Where is the station?",
        "Где вокзал?"
      ],
      [
        "Do you know where the nearest station is?",
        "Вы знаете, где ближайшая станция?"
      ],
      [
        "Do you know where the station is?",
        "Ты знаешь, где вокзал?"
      ],
      [
        "I don't know when she arrives.",
        "Я не знаю, когда она приезжает."
      ],
      [
        "Can you tell me what this means?",
        ""
      ],
      [
        "I don't know if he's at home.",
        ""
      ],
      [
        "Do you know how much it costs?",
        ""
      ],
      [
        "I wonder why they left.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как пересказать чужие слова",
        "После said или told можно добавить that. Посмотри, кто теперь говорит и о ком, затем измени местоимения. При пересказе в прошлом am и is часто становятся was, are — were, can — could, will — would."
      ],
      [
        "Кому это сказали",
        "После told обычно сразу назови адресата — told me. С said адресат необязателен, а если он нужен, используй said to me. Если сообщение по-прежнему верно, в некоторых контекстах настоящее время можно сохранить."
      ]
    ],
    "examples": [
      [
        "Anna said she was tired.",
        "Анна сказала, что устала."
      ],
      [
        "Anna told me she could help.",
        "Анна сказала мне, что может помочь."
      ],
      [
        "He said that he was tired.",
        "Он сказал, что устал."
      ],
      [
        "She told me that she was busy.",
        "Она сказала мне, что занята."
      ],
      [
        "They said they were late.",
        ""
      ],
      [
        "He told us that he lived nearby.",
        ""
      ],
      [
        "She said she could help.",
        ""
      ],
      [
        "He said that he didn't know.",
        ""
      ]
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
    ],
    "details": [
      [
        "Что определяет форму второго глагола",
        "Посмотри на слово перед действием. После can, must, will и вспомогательного do нужна начальная форма без to. После want и decide обычно идёт to с начальной формой. После enjoy нужна форма на -ing."
      ],
      [
        "Одинаковое окончание с разными ролями",
        "В I am drawing сочетание be и drawing показывает процесс. В I enjoy drawing слово drawing называет любимое занятие. Не добавляй am во второй фразе, поскольку enjoy уже выполняет роль сказуемого."
      ]
    ],
    "examples": [
      [
        "I can draw.",
        "Я умею рисовать."
      ],
      [
        "I’m drawing a tree.",
        "Я рисую дерево."
      ],
      [
        "He can draw well.",
        "Он умеет хорошо рисовать."
      ],
      [
        "She is working now.",
        "Она сейчас работает."
      ],
      [
        "I want to leave early.",
        ""
      ],
      [
        "Did you go there?",
        ""
      ],
      [
        "We must be careful.",
        ""
      ],
      [
        "He's going home.",
        ""
      ]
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
    ],
    "details": [
      [
        "Какие сочетания учить вместе",
        "После want, hope, decide, plan и would like обычно нужен инфинитив с to. После enjoy, finish, mind и keep выбирай -ing. Запоминай связку с примером, поскольку русский перевод двух глаголов часто выглядит одинаково."
      ],
      [
        "Когда возможны обе формы",
        "С like и love часто допустимы обе конструкции, особенно для привычных занятий. Со stop значение меняется — stop working означает прекратить работу, stop to rest означает остановиться ради отдыха."
      ]
    ],
    "examples": [
      [
        "I enjoy reading.",
        "Мне нравится читать."
      ],
      [
        "I want to read this book.",
        "Я хочу прочитать эту книгу."
      ],
      [
        "I decided to stay at home.",
        "Я решил остаться дома."
      ],
      [
        "She enjoys drawing.",
        "Она любит рисовать."
      ],
      [
        "He finished reading the book.",
        ""
      ],
      [
        "We hope to see you soon.",
        ""
      ],
      [
        "Do you mind waiting?",
        ""
      ],
      [
        "They plan to move next year.",
        ""
      ]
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
    ],
    "details": [
      [
        "Кто выполнит второе действие",
        "В I want to leave уйти хочу я. Если уйти должен кто-то другой, поставь его между want и to. Для местоимения выбери объектную форму — me, him, her, us или them. Так же строятся просьбы с ask и указания с tell."
      ],
      [
        "Отрицание и особые глаголы",
        "В told me not to wait слово not относится к ожиданию. Сравни с didn’t tell me to wait — указания не было. После let и make в активной конструкции используй глагол без to."
      ]
    ],
    "examples": [
      [
        "I asked him to wait.",
        "Я попросил его подождать."
      ],
      [
        "She let me leave.",
        "Она разрешила мне уйти."
      ],
      [
        "I want you to stay here.",
        "Я хочу, чтобы ты остался здесь."
      ],
      [
        "She told me to wait.",
        "Она сказала мне подождать."
      ],
      [
        "He asked us to help.",
        ""
      ],
      [
        "My boss wants me to call him.",
        ""
      ],
      [
        "Let me explain.",
        ""
      ],
      [
        "They made him apologise.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как объяснить цель",
        "Если второе действие отвечает на вопрос «зачем?», поставь перед ним to. Действующее лицо обычно общее для обеих частей. В I went out to buy bread один и тот же человек вышел и хотел купить хлеб."
      ],
      [
        "Если цель названа предметом",
        "Перед существительным можно использовать for — for milk, for a walk. Для назначения инструмента встречается for + -ing, например a knife for cutting bread. Когда говоришь о своей цели, выбирай to + действие."
      ]
    ],
    "examples": [
      [
        "I went to the shop for milk.",
        "Я пошёл в магазин за молоком."
      ],
      [
        "I went to the shop to buy milk.",
        "Я пошёл в магазин купить молока."
      ],
      [
        "I went to the market to buy fruit.",
        "Я пошёл на рынок купить фрукты."
      ],
      [
        "She called me to ask a question.",
        "Она позвонила мне, чтобы задать вопрос."
      ],
      [
        "He stopped to rest.",
        ""
      ],
      [
        "We use this knife to cut bread.",
        ""
      ],
      [
        "I came here to see you.",
        ""
      ],
      [
        "They went out for a walk.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "He stopped to rest.",
        "To rest обозначает цель остановки."
      ],
      [
        "",
        "We use this knife to cut bread.",
        "После to в инфинитиве цели нужна начальная cut."
      ],
      [
        "",
        "I came here to see you.",
        "To see означает «чтобы увидеть»; for see не употребляется."
      ]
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
    ],
    "details": [
      [
        "Как назвать место и занятие",
        "Для направления обычно используй go to + место, например go to the station. С home, here и there предлог to не нужен. Если речь о занятии, запомни устойчивые сочетания go swimming, go shopping и go skiing."
      ],
      [
        "Короткий выход или поездка",
        "Для прогулки и пробежки обычны go for a walk и go for a run. С путешествием или отпуском — go on a trip и go on holiday. Выбор зависит от всего выражения, поэтому учи его целиком."
      ]
    ],
    "examples": [
      [
        "We went for a walk.",
        "Мы пошли прогуляться."
      ],
      [
        "We went home at six.",
        "В шесть мы пошли домой."
      ],
      [
        "We went to the museum.",
        "Мы пошли в музей."
      ],
      [
        "She goes swimming on Sundays.",
        "Она ходит плавать по воскресеньям."
      ],
      [
        "They went on holiday.",
        ""
      ],
      [
        "I'm going for a walk after lunch.",
        ""
      ],
      [
        "He went home.",
        ""
      ],
      [
        "Let's go shopping.",
        ""
      ]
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
    ],
    "details": [
      [
        "Что означает get",
        "Посмотри на следующее слово. С предметом get может означать «получать» или «доставать». С прилагательным речь часто о перемене состояния — get cold, get better. С названием места get to значит «добираться»."
      ],
      [
        "Транспорт и дом",
        "Говори get home без to. Для автобуса и поезда обычно используют get on и get off, для машины — get in и get out of. В прошедшем времени во всех этих сочетаниях get меняется на got."
      ]
    ],
    "examples": [
      [
        "I got a message.",
        "Я получил сообщение."
      ],
      [
        "It’s getting dark.",
        "Темнеет."
      ],
      [
        "It's getting dark.",
        "Темнеет."
      ],
      [
        "What time did you get home?",
        "Когда ты добрался домой?"
      ],
      [
        "I got a letter yesterday.",
        ""
      ],
      [
        "She got to the station at seven.",
        ""
      ],
      [
        "We got off the train.",
        ""
      ],
      [
        "He is getting better now.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как различать do и make",
        "Do часто обозначает выполнение дела, занятия или обязанности. Make часто связано с созданием результата. Это ориентир, у устойчивых сочетаний есть свои правила. Запомни do homework, do the washing-up, make dinner, make a mistake."
      ],
      [
        "Как менять время",
        "Формы do — did — done и make — made — made. В вопросе What did you do? первое did обозначает прошлое, второе do называет действие. После did нельзя повторять прошедшую форму."
      ]
    ],
    "examples": [
      [
        "I did the shopping.",
        "Я сходил за покупками."
      ],
      [
        "I made a shopping list.",
        "Я составил список покупок."
      ],
      [
        "I need to do my homework.",
        "Мне нужно сделать домашнее задание."
      ],
      [
        "She made a cake yesterday.",
        "Вчера она испекла торт."
      ],
      [
        "Don't make a noise.",
        ""
      ],
      [
        "He does the washing-up every evening.",
        ""
      ],
      [
        "We made a mistake.",
        ""
      ],
      [
        "Can you do me a favour?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Don't make a noise.",
        "Make a noise — устойчивое сочетание."
      ],
      [
        "",
        "He does the washing-up every evening.",
        "Do the washing-up — выполнять домашнюю работу; he does."
      ],
      [
        "",
        "We made a mistake.",
        "Make a mistake — совершить ошибку."
      ]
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
    ],
    "details": [
      [
        "Владение или событие",
        "Have может обозначать связь с предметом или целое действие. Have a car — иметь машину, have a shower — принять душ, have lunch — пообедать. На русский такие сочетания часто переводятся одним глаголом."
      ],
      [
        "Можно ли сказать having",
        "Для текущего действия можно сказать I’m having lunch. Для владения выбирай I have a car или I’ve got a car. В вопросе о привычке используй do — What time do you have breakfast?"
      ]
    ],
    "examples": [
      [
        "We have a big kitchen.",
        "У нас большая кухня."
      ],
      [
        "We’re having dinner.",
        "Мы сейчас ужинаем."
      ],
      [
        "We have lunch at noon every day.",
        "Мы обедаем каждый день в полдень."
      ],
      [
        "She's having a shower now.",
        "Она сейчас принимает душ."
      ],
      [
        "Did you have a good time?",
        ""
      ],
      [
        "I had breakfast at seven.",
        ""
      ],
      [
        "Let's have a break.",
        ""
      ],
      [
        "He is having a party tonight.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Did you have a good time?",
        "В вопросе после Did нужна базовая have; have got описывает обладание."
      ],
      [
        "",
        "I had breakfast at seven.",
        "Had breakfast — прошедшая форма действия; had got не нужно."
      ],
      [
        "",
        "Let's have a break.",
        "Have a break означает отдохнуть; have got — обладание."
      ]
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
    ],
    "details": [
      [
        "Кто действует и к кому обращаются",
        "Перед глаголом в роли подлежащего выбирай I, you, he, she, it, we, they. В роли дополнения нужны me, you, him, her, it, us, them. У you и it обе формы совпадают."
      ],
      [
        "После предлогов",
        "После for, with, to и других предлогов выбирай объектную форму. Проверяй составную группу, временно убрав имя друга — with me, значит with Ben and me. В начале фразы подойдёт Ben and I."
      ]
    ],
    "examples": [
      [
        "She knows me.",
        "Она знает меня."
      ],
      [
        "I know her.",
        "Я знаю её."
      ],
      [
        "She knows my brother.",
        "Она знает моего брата."
      ],
      [
        "Please wait for me.",
        "Пожалуйста, подожди меня."
      ],
      [
        "I saw him yesterday.",
        ""
      ],
      [
        "Can you help us?",
        ""
      ],
      [
        "They live nearby.",
        ""
      ],
      [
        "I'll call her later.",
        ""
      ]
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
    ],
    "details": [
      [
        "Кому принадлежит вещь",
        "Перед названием вещи поставь my, your, his, her, its, our или their. Выбор зависит от владельца. Мужчине принадлежит книга — his book, женщине — her book. Число и род самой вещи форму не меняют."
      ],
      [
        "Как избежать лишних слов",
        "Перед my или our артикль не ставится. Русское «свой» переводи по владельцу — I take my bag, she takes her bag. Отличай its со значением принадлежности от it’s, которое раскрывается как it is или it has."
      ]
    ],
    "examples": [
      [
        "Anna and her brother are here.",
        "Анна и её брат здесь."
      ],
      [
        "The dog is in its bed.",
        "Собака на своей лежанке."
      ],
      [
        "This is my notebook.",
        "Это моя тетрадь."
      ],
      [
        "Leo lost his phone.",
        "Лео потерял свой телефон."
      ],
      [
        "Anna is with her sister.",
        ""
      ],
      [
        "We like our new flat.",
        ""
      ],
      [
        "The cat is eating its food.",
        ""
      ],
      [
        "They sold their car.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Anna is with her sister.",
        "Anna — владелица, поэтому her sister."
      ],
      [
        "",
        "We like our new flat.",
        "Перед flat нужна притяжательная форма our."
      ],
      [
        "",
        "The cat is eating its food.",
        "Its означает «его/её» у животного; it's сокращает it is/has."
      ]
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
    ],
    "details": [
      [
        "Когда название предмета уже понятно",
        "Если существительное не повторяется, вместо my book скажи mine. Другие пары — your и yours, her и hers, our и ours, their и theirs. Форма his одинакова в обоих случаях. Апостроф в yours и hers не нужен."
      ],
      [
        "Как спросить о владельце",
        "Whose можно поставить перед предметом или использовать отдельно. Выбирай is или are по числу предметов. Отличай whose — «чей» от who’s — сокращения who is или who has."
      ]
    ],
    "examples": [
      [
        "Whose keys are these?",
        "Чьи это ключи?"
      ],
      [
        "They’re ours.",
        "Они наши."
      ],
      [
        "This pen is mine.",
        "Эта ручка моя."
      ],
      [
        "Whose bag is this? — It's hers.",
        "Чья это сумка? — Её."
      ],
      [
        "Our room is bigger than theirs.",
        ""
      ],
      [
        "Is this jacket yours?",
        ""
      ],
      [
        "The blue car is ours.",
        ""
      ],
      [
        "That isn't my phone. It's his.",
        ""
      ]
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
    ],
    "details": [
      [
        "Четыре роли одного человека",
        "В I called Tom слово I выполняет действие. В Tom called me слово me обозначает того, кому позвонили. В my phone за притяжательной формой есть предмет, а mine заменяет сочетание целиком."
      ],
      [
        "Как выбрать без перевода",
        "Сначала определи роль, затем нужный ряд. Для he последовательность he, him, his, his. Для she — she, her, her, hers. Форма her в I see her и her coat совпадает, но во втором случае она относится к coat."
      ]
    ],
    "examples": [
      [
        "He gave me his number.",
        "Он дал мне свой номер."
      ],
      [
        "I gave him mine.",
        "Я дал ему свой."
      ],
      [
        "I know that woman.",
        "Я знаю ту женщину."
      ],
      [
        "That's my coat.",
        "Это моё пальто."
      ],
      [
        "Can you see me?",
        ""
      ],
      [
        "This seat is mine.",
        ""
      ],
      [
        "She gave him a book.",
        ""
      ],
      [
        "Their keys are here, but ours are missing.",
        ""
      ]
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
    ],
    "details": [
      [
        "Когда действие возвращается к человеку",
        "Если действующее лицо и объект совпадают, выбирай возвратное местоимение. Для единственного числа — myself, yourself, himself, herself, itself. Для множественного — ourselves, yourselves, themselves. Сравни «она увидела её» и «она увидела себя»."
      ],
      [
        "Сам или самостоятельно",
        "I made it myself подчёркивает, кто это сделал. By myself может означать «один» или «без помощи». Для взаимного действия нескольких людей чаще нужно each other — друг друга. Русское окончание -ся не всегда требует возвратного слова."
      ]
    ],
    "examples": [
      [
        "She saw herself in the mirror.",
        "Она увидела себя в зеркале."
      ],
      [
        "We helped each other.",
        "Мы помогли друг другу."
      ],
      [
        "I cut myself while cooking.",
        "Я порезался, когда готовил."
      ],
      [
        "They enjoyed themselves at the party.",
        "Они хорошо провели время на вечеринке."
      ],
      [
        "She taught herself Spanish.",
        ""
      ],
      [
        "He repaired it himself.",
        ""
      ],
      [
        "We made this ourselves.",
        ""
      ],
      [
        "The children dressed themselves.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "She taught herself Spanish.",
        "She учила саму себя: herself."
      ],
      [
        "",
        "He repaired it himself.",
        "Возвратная форма he — himself, не hisself."
      ],
      [
        "",
        "We made this ourselves.",
        "Для we возвратное местоимение ourselves."
      ]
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
    ],
    "details": [
      [
        "Где поставить апостроф",
        "Сначала назови владельца, затем вещь. После имени или слова в единственном числе добавь ’s. После обычного множественного числа на -s добавь только апостроф. Неправильное множественное без -s снова требует ’s — children’s books."
      ],
      [
        "Один владелец или несколько",
        "В my sister’s room владелица одна. В my sisters’ room комната принадлежит нескольким сёстрам. Если два человека владеют одним предметом вместе, обычно ставь ’s у второго имени — Tom and Mia’s flat."
      ]
    ],
    "examples": [
      [
        "This is my friend’s car.",
        "Это машина моего друга."
      ],
      [
        "This is my friends’ car.",
        "Это машина моих друзей."
      ],
      [
        "This is Lena's bicycle.",
        "Это велосипед Лены."
      ],
      [
        "My parents' house is small.",
        "Дом моих родителей маленький."
      ],
      [
        "The children's room is upstairs.",
        ""
      ],
      [
        "Where is Ben's phone?",
        ""
      ],
      [
        "My sister's bag is blue.",
        ""
      ],
      [
        "The men's shoes are over there.",
        ""
      ]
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
    ],
    "details": [
      [
        "Когда нужен артикль",
        "Если называешь один предмет из многих и слушатель ещё не знает какой, поставь a или an. При описании профессии тоже называешь одного представителя группы. Перед множественным числом и неисчисляемым веществом такой артикль не ставят."
      ],
      [
        "Слушай первый звук",
        "Смотри на ближайшее произносимое слово. В an old house гласный начинает old, хотя house начинается с согласного. У hour буква h не звучит, а university начинается со звука, похожего на русский «й»."
      ]
    ],
    "examples": [
      [
        "It’s a university.",
        "Это университет."
      ],
      [
        "It’s an unusual building.",
        "Это необычное здание."
      ],
      [
        "She's an engineer.",
        "Она инженер."
      ],
      [
        "He bought a lamp.",
        "Он купил лампу."
      ],
      [
        "It's an unusual idea.",
        ""
      ],
      [
        "I need a uniform.",
        ""
      ],
      [
        "Sam is a teacher.",
        ""
      ],
      [
        "We waited for an hour.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как образовать множественное число",
        "Обычно достаточно -s. После звуков, как в bus, box, dish, watch, добавляется -es. Если перед y согласная, замени y на ies — city → cities. После гласной просто добавь s — boy → boys."
      ],
      [
        "Какие формы запомнить",
        "Man → men, woman → women, child → children, foot → feet, tooth → teeth, person → people. Вместе с числом меняй соседние слова — this child is превращается в these children are. Для пары ножниц используй a pair of scissors."
      ]
    ],
    "examples": [
      [
        "There is one box.",
        "Здесь одна коробка."
      ],
      [
        "There are three boxes.",
        "Здесь три коробки."
      ],
      [
        "There are three chairs here.",
        "Здесь три стула."
      ],
      [
        "They have two children.",
        "У них двое детей."
      ],
      [
        "She washed the dishes.",
        ""
      ],
      [
        "I visited several cities.",
        ""
      ],
      [
        "His feet are cold.",
        ""
      ],
      [
        "We bought two boxes.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как определить, можно ли считать",
        "Проверь, можно ли в этом значении поставить перед словом число без единицы измерения. Bottle можно посчитать, water измеряют бутылками или литрами. В a bottle of water артикль относится к бутылке. В two bottles of water меняется только bottles."
      ],
      [
        "Почему русский перевод может мешать",
        "Advice, information, furniture, luggage и news в обычных значениях неисчисляемы. С ними ставь глагол в единственном числе. Для одной единицы скажи a piece of advice или an item of furniture. Для неопределённого количества подойдёт some."
      ]
    ],
    "examples": [
      [
        "The information is useful.",
        "Информация полезна."
      ],
      [
        "I need two pieces of advice.",
        "Мне нужны два совета."
      ],
      [
        "I need some advice.",
        "Мне нужен совет."
      ],
      [
        "We bought a bottle of water.",
        "Мы купили бутылку воды."
      ],
      [
        "The furniture is expensive.",
        ""
      ],
      [
        "I'd like some rice.",
        ""
      ],
      [
        "She gave me a piece of information.",
        ""
      ],
      [
        "There is some milk in the fridge.",
        ""
      ],
      [
        "There isn’t any milk.",
        ""
      ],
      [
        "I have a few ideas.",
        "У меня есть несколько идей."
      ],
      [
        "How much furniture have you got?",
        ""
      ]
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
    ],
    "details": [
      [
        "Смотри на значение в ситуации",
        "Одно слово может называть целый предмет и вещество. A cake — целый торт, some cake — некоторое количество торта, some cakes — несколько целых изделий. Выбор зависит от того, что именно покупают или едят."
      ],
      [
        "Как заказывать в кафе",
        "Coffee как напиток не требует подсчёта. В заказе a coffee часто означает одну чашку, two coffees — две порции. Сравни также a chicken — птица и chicken — мясо. Перевод на русский не всегда показывает разницу."
      ]
    ],
    "examples": [
      [
        "We bought a cake.",
        "Мы купили целый торт."
      ],
      [
        "Would you like some cake?",
        "Хочешь немного торта?"
      ],
      [
        "I'd like some bread.",
        "Я хотел бы немного хлеба."
      ],
      [
        "We need a new chair for this desk.",
        "Нам нужен один новый стул для этого стола."
      ],
      [
        "She bought some apples.",
        ""
      ],
      [
        "I ate some chicken for lunch.",
        ""
      ],
      [
        "There are some cakes in the box.",
        ""
      ],
      [
        "He drank some coffee.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "She bought some apples.",
        "Apples — множественное число; some, не an."
      ],
      [
        "",
        "I ate some chicken for lunch.",
        "Здесь имеется в виду порция мяса. С a chicken речь шла бы о целой курице."
      ],
      [
        "",
        "There are some cakes in the box.",
        "Cakes — множественное число, поэтому some."
      ]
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
    ],
    "details": [
      [
        "Может ли слушатель узнать предмет",
        "Когда сообщаешь об одном новом предмете, часто подходит a или an. Если собеседнику понятно, какой предмет имеется в виду, выбери the. Подсказкой может быть прошлая фраза, указание места или обстановка."
      ],
      [
        "Почему первое упоминание не всегда с a",
        "В комнате с одной дверью можно сразу попросить Close the door. Обоим ясно, какая дверь. Если подходит любой объект, скажи I need a pen. С конкретным множественным числом и веществом the тоже возможен."
      ]
    ],
    "examples": [
      [
        "I saw a dog.",
        "Я увидел собаку."
      ],
      [
        "The dog was wet.",
        "Эта собака была мокрой."
      ],
      [
        "I saw a dog. The dog was black.",
        "Я увидел собаку. Собака была чёрной."
      ],
      [
        "She needs a pen — any pen will do.",
        "Ей нужна любая ручка."
      ],
      [
        "I bought an umbrella yesterday.",
        ""
      ],
      [
        "There is a shop nearby. The shop closes at nine.",
        ""
      ],
      [
        "I found a coin. The coin was old.",
        ""
      ],
      [
        "We stayed in a hotel. The hotel was quiet.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "I bought an umbrella yesterday.",
        "Umbrella начинается с гласного звука, поэтому an."
      ],
      [
        "",
        "There is a shop nearby. The shop closes at nine.",
        "Shop уже назван в предыдущем предложении, поэтому the."
      ],
      [
        "",
        "I found a coin. The coin was old.",
        "Coin уже упомянута, поэтому the coin."
      ]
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
    ],
    "details": [
      [
        "Общий контекст",
        "The помогает указать на единственный подходящий объект. Это может быть the sun для всех или the kitchen в конкретной квартире. Уточнение после существительного помогает, когда оно выделяет нужный объект — the book on my desk."
      ],
      [
        "Устойчивые сочетания",
        "Запомни in the morning, in the afternoon, in the evening, но at night. Говорят listen to the radio, но watch TV. Если речь идёт о самом телевизоре как о предмете, уместно the TV."
      ]
    ],
    "examples": [
      [
        "The sun is out.",
        "Светит солнце."
      ],
      [
        "Please turn off the TV.",
        "Пожалуйста, выключи телевизор."
      ],
      [
        "Please close the door.",
        "Закрой дверь, пожалуйста."
      ],
      [
        "The sun is shining.",
        "Солнце светит."
      ],
      [
        "Where is the nearest station?",
        ""
      ],
      [
        "What's the name of this street?",
        ""
      ],
      [
        "Look at the moon.",
        ""
      ],
      [
        "Can you turn off the light in this room?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Where is the nearest station?",
        "Nearest station — единственная ближайшая станция, поэтому the."
      ],
      [
        "",
        "What's the name of this street?",
        "У этой улицы имеется конкретное название, поэтому the name."
      ],
      [
        "",
        "Look at the moon.",
        "Moon — знакомый единственный спутник Земли в этом контексте, поэтому the."
      ]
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
    ],
    "details": [
      [
        "Назначение места",
        "В go to school человек идёт учиться, а в go to the school направляется к конкретному зданию. Похожая разница есть между go to bed — лечь спать и sit on the bed — сесть на кровать."
      ],
      [
        "Что запомнить целиком",
        "В обычном значении говорят go to work, be at work, go home, be at home. Перед home после go нет to. Для досуга запомни go to the cinema и go to the theatre. В британском английском пациент может быть in hospital."
      ]
    ],
    "examples": [
      [
        "My son is at school.",
        "Мой сын на занятиях в школе."
      ],
      [
        "I’m outside the school.",
        "Я у здания школы."
      ],
      [
        "I go to work by bus.",
        "Я езжу на работу на автобусе."
      ],
      [
        "She's at home.",
        "Она дома."
      ],
      [
        "We went to the cinema.",
        ""
      ],
      [
        "He went to bed early.",
        ""
      ],
      [
        "The children are at school.",
        ""
      ],
      [
        "She went home.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "We went to the cinema.",
        "Go to the cinema — стандартное сочетание с the."
      ],
      [
        "",
        "He went to bed early.",
        "Go to bed означает ложиться спать без артикля."
      ],
      [
        "",
        "The children are at school.",
        "At school означает быть на занятиях, без the."
      ]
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
    ],
    "details": [
      [
        "Общее значение",
        "Когда говоришь о предметах целого класса, используй множественное число без the. Для общих понятий вроде music или history артикль тоже обычно не нужен. Названия языков, видов спорта и учебных предметов часто употребляются так же."
      ],
      [
        "Как сузить значение",
        "Если говоришь о конкретной музыке, которую слышали вчера, или о конкретных собаках во дворе, появляется the. Не добавляй the только потому, что предмет тебе нравится или хорошо знаком."
      ]
    ],
    "examples": [
      [
        "I love music.",
        "Я люблю музыку."
      ],
      [
        "I love the music in this film.",
        "Мне нравится музыка в этом фильме."
      ],
      [
        "I love music in general.",
        "Я вообще люблю музыку."
      ],
      [
        "Dogs are popular pets.",
        "Собаки — популярные домашние животные."
      ],
      [
        "She speaks Spanish.",
        ""
      ],
      [
        "We play tennis every week.",
        ""
      ],
      [
        "He studies history at school.",
        ""
      ],
      [
        "I like tea.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "She speaks Spanish.",
        "Названия языков обычно без the."
      ],
      [
        "",
        "We play tennis every week.",
        "Вид спорта tennis употребляется без the."
      ],
      [
        "",
        "He studies history at school.",
        "Школьный предмет history — без the."
      ]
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
    ],
    "details": [
      [
        "Имена без артикля",
        "Большинство названий городов, стран и континентов используются без the. Так же обычно ведут себя названия с Mount и Lake перед именем — Mount Fuji, Lake Victoria. Названия улиц вроде Baker Street тоже часто без артикля."
      ],
      [
        "Где обычно появляется the",
        "Реки, океаны, моря, горные цепи и группы островов часто требуют the. Запомни the Thames, the Atlantic, the Alps. У стран есть исключения — the Netherlands, the United States, the United Kingdom. Учи название сразу с артиклем."
      ]
    ],
    "examples": [
      [
        "We went to London.",
        "Мы поехали в Лондон."
      ],
      [
        "Our hotel is near the Thames.",
        "Наш отель находится недалеко от Темзы."
      ],
      [
        "We live in Germany.",
        "Мы живём в Германии."
      ],
      [
        "They sailed across the Atlantic.",
        "Они пересекли Атлантику."
      ],
      [
        "She visited the Netherlands.",
        ""
      ],
      [
        "He climbed Mount Fuji.",
        ""
      ],
      [
        "We walked along the Thames.",
        ""
      ],
      [
        "They went skiing in the Alps.",
        ""
      ]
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
    ],
    "details": [
      [
        "Два решения перед выбором",
        "Сначала определи число, затем расстояние от говорящего. Один предмет рядом — this, дальше — that. Несколько рядом — these, дальше — those. Прилагательное между указателем и предметом не меняет выбор."
      ],
      [
        "С предметом и без него",
        "Можно сказать this bag или просто this, когда предмет виден. Вопрос What’s this? относится к одному, What are those? — к нескольким. Второй определитель вроде the после this не ставится."
      ]
    ],
    "examples": [
      [
        "This chair is free.",
        "Этот стул свободен."
      ],
      [
        "Are those chairs free?",
        "Те стулья свободны?"
      ],
      [
        "This pen in my hand is yours.",
        "Эта ручка у меня в руке твоя."
      ],
      [
        "Those mountains over there are beautiful.",
        "Те горы вдалеке прекрасны."
      ],
      [
        "These shoes here are comfortable.",
        ""
      ],
      [
        "That building over there is old.",
        ""
      ],
      [
        "Are these your keys?",
        ""
      ],
      [
        "What's that over there?",
        ""
      ]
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
    ],
    "details": [
      [
        "Как не повторять существительное",
        "Если уже понятно, о каких предметах идёт речь, одно исчисляемое существительное можно заменить на one, несколько — на ones. Цвет, размер и другие признаки сохраняются. Вместе с ними сохраняй подходящий определитель."
      ],
      [
        "Один из таких или тот же самый",
        "I need one означает «мне нужен такой предмет», I need it — «мне нужен именно он». Для неопределённого количества вещества обычно ставят some, поскольку one предполагает отдельный предмет."
      ]
    ],
    "examples": [
      [
        "I like the green one.",
        "Мне нравится зелёный вариант."
      ],
      [
        "Which ones are yours?",
        "Какие из них твои?"
      ],
      [
        "I need a pen. Have you got one?",
        "Мне нужна ручка. У тебя есть одна?"
      ],
      [
        "Which shoes? The black ones.",
        "Какие туфли? Чёрные."
      ],
      [
        "I don't like this chair. I want a blue one.",
        ""
      ],
      [
        "These cups are dirty. Give me clean ones.",
        ""
      ],
      [
        "Which bag? The small one.",
        ""
      ],
      [
        "Would you like one of these biscuits?",
        ""
      ]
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
    ],
    "details": [
      [
        "Как сообщить о количестве",
        "В утверждении с множественным числом или веществом часто ставь some. В отрицании и нейтральном вопросе обычно подходит any. На русский эти слова могут переводиться как «немного», «какие-нибудь» или вообще опускаться."
      ],
      [
        "Когда вопрос требует some",
        "Если предлагаешь или просишь что-то конкретное, естественно some — Would you like some tea? В утвердительном предложении any также может означать свободный выбор — any day, любой день."
      ]
    ],
    "examples": [
      [
        "Is there any milk?",
        "Есть молоко?"
      ],
      [
        "Can I have some milk?",
        "Можно мне немного молока?"
      ],
      [
        "We have some fruit.",
        "У нас есть немного фруктов."
      ],
      [
        "There isn't any milk.",
        "Молока нет."
      ],
      [
        "Have you got any change?",
        ""
      ],
      [
        "Would you like some coffee?",
        ""
      ],
      [
        "I didn't buy any bread.",
        ""
      ],
      [
        "Could I have some water, please?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Have you got any change?",
        "В нейтральном вопросе о наличии денег используется any change."
      ],
      [
        "",
        "Would you like some coffee?",
        "При предложении кофе some употребляется даже в вопросе."
      ],
      [
        "",
        "I didn't buy any bread.",
        "При нейтральном отрицании количества употребляется any bread."
      ]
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
    ],
    "details": [
      [
        "Два способа сказать «нет»",
        "У отрицательного глагола используй any перед предметом. У утвердительного по форме глагола поставь no перед предметом. Общее значение будет отрицательным в обоих случаях. В стандартной речи не соединяй два отрицания."
      ],
      [
        "Когда название опускается",
        "Если предмет уже назван, вместо no + предмет можно использовать none. Для части известной группы скажи none of them. На вопрос How many? подходит None, а на вопрос Who? — Nobody."
      ]
    ],
    "examples": [
      [
        "We have no tickets.",
        "У нас нет билетов."
      ],
      [
        "There aren’t any tickets.",
        "Билетов нет."
      ],
      [
        "There are no seats left.",
        "Свободных мест нет."
      ],
      [
        "I don't have any cash.",
        "У меня нет наличных."
      ],
      [
        "How many tickets are left? — None.",
        ""
      ],
      [
        "There is no sugar.",
        ""
      ],
      [
        "She hasn't got any pencils.",
        ""
      ],
      [
        "How much milk is left? — None.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "How many tickets are left? — None.",
        "None заменяет всё сочетание no tickets."
      ],
      [
        "",
        "There is no sugar.",
        "Перед существительным sugar требуется no, не none."
      ],
      [
        "",
        "She hasn't got any pencils.",
        "Haven't уже содержит отрицание, поэтому any pencils."
      ]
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
    ],
    "details": [
      [
        "Человек или вещь",
        "Для людей выбирай anyone, anybody, no one или nobody. Для предметов и событий — anything или nothing. После отрицательного глагола подходит вариант с any, после утвердительного по форме можно поставить слово с no."
      ],
      [
        "Если отрицательное слово в начале",
        "В Nobody knows глагол стоит в единственном числе, а отрицание уже содержится в nobody. Добавлять doesn’t не нужно. Раздельное написание no one отличается от слитных nobody и nothing."
      ]
    ],
    "examples": [
      [
        "I didn’t hear anything.",
        "Я ничего не слышал."
      ],
      [
        "Nobody answered.",
        "Никто не ответил."
      ],
      [
        "I didn't see anybody.",
        "Я никого не видел."
      ],
      [
        "Nobody knows the answer.",
        "Никто не знает ответа."
      ],
      [
        "There is nothing in the box.",
        ""
      ],
      [
        "She didn't say anything.",
        ""
      ],
      [
        "No-one called me.",
        ""
      ],
      [
        "I have nothing to add.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "There is nothing in the box.",
        "Nothing означает «ничего»; not nothing меняет смысл."
      ],
      [
        "",
        "She didn't say anything.",
        "Didn't уже отрицание, поэтому anything."
      ],
      [
        "",
        "No-one called me.",
        "No-one означает «никто» и не требует not."
      ]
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
    ],
    "details": [
      [
        "Собери слово из двух частей",
        "Начало some- часто указывает на неопределённый объект, any- подходит для нейтрального вопроса или отрицания, no- отрицает наличие. Конец -body или -one относится к людям, -thing к вещам, -where к местам."
      ],
      [
        "Куда поставить описание",
        "С такими словами признак идёт после них — something warm, someone new, somewhere quiet. Когда someone или something выполняет действие, ставь глагол в единственном числе. Перед somewhere после go предлог to не нужен."
      ]
    ],
    "examples": [
      [
        "Let’s go somewhere quiet.",
        "Давай пойдём в тихое место."
      ],
      [
        "Someone is at the door.",
        "У двери кто-то стоит."
      ],
      [
        "Somebody is at the door.",
        "Кто-то у двери."
      ],
      [
        "I can't find my wallet anywhere.",
        "Я нигде не могу найти кошелёк."
      ],
      [
        "Is there anything in the bag?",
        ""
      ],
      [
        "Let's buy something nice.",
        ""
      ],
      [
        "She has nowhere to stay.",
        ""
      ],
      [
        "I need someone to help me.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Is there anything in the bag?",
        "Anything — неопределённое «что-нибудь» в вопросе."
      ],
      [
        "",
        "Let's buy something nice.",
        "Прилагательное после something: something nice, не nicely."
      ],
      [
        "",
        "She has nowhere to stay.",
        "Nowhere означает «негде» и уже имеет отрицательный смысл."
      ]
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
    ],
    "details": [
      [
        "Каждый отдельно и все вместе",
        "После every назови один предмет в единственном числе и согласуй с ним глагол. После all с исчисляемыми предметами обычно идёт множественное число. Everyone и everything требуют глагола в единственном числе."
      ],
      [
        "Как говорить о времени",
        "Every day значит «каждый день», а all day — «весь день». У every day два слова. Слитное everyday — прилагательное «повседневный», как в everyday life."
      ]
    ],
    "examples": [
      [
        "Every bedroom has a balcony.",
        "В каждой спальне есть балкон."
      ],
      [
        "All the bedrooms have balconies.",
        "Во всех спальнях есть балконы."
      ],
      [
        "Every room has a window.",
        "В каждой комнате есть окно."
      ],
      [
        "All the windows are open.",
        "Все окна открыты."
      ],
      [
        "Everybody is ready.",
        ""
      ],
      [
        "I worked all day yesterday.",
        ""
      ],
      [
        "Every child has a book.",
        ""
      ],
      [
        "Everything looks fine.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Everybody is ready.",
        "Everybody согласуется с глаголом в единственном числе: is."
      ],
      [
        "",
        "I worked all day yesterday.",
        "All day означает «весь день»; every day — «каждый день»."
      ],
      [
        "",
        "Every child has a book.",
        "Every child — единственное число, поэтому has."
      ]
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
    ],
    "details": [
      [
        "О людях вообще или о знакомой группе",
        "Для обобщения ставь most, some или all прямо перед существительным. Перед the, my, these и другими указателями конкретной группы после most и some вставь of. С местоимениями тоже нужно of — most of us."
      ],
      [
        "Особенности all и none",
        "Можно сказать all the books или all of the books. Перед them сохраняй of — all of them. Для нулевого количества перед предметом ставь no, а при выборе из группы — none of the books."
      ]
    ],
    "examples": [
      [
        "Most people like holidays.",
        "Большинство людей любит отпуск."
      ],
      [
        "Most of my friends work here.",
        "Большинство моих друзей работает здесь."
      ],
      [
        "Most people need sleep.",
        "Большинству людей нужен сон."
      ],
      [
        "Some of my friends live abroad.",
        "Некоторые мои друзья живут за границей."
      ],
      [
        "None of the tickets are left.",
        ""
      ],
      [
        "Do you know any of these people?",
        ""
      ],
      [
        "All children need care.",
        ""
      ],
      [
        "She read most of the book.",
        ""
      ]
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
    ],
    "details": [
      [
        "Выбор из двух",
        "Both включает оба варианта, either допускает любой из двух, neither исключает оба. После both ставь множественное число. После either или neither непосредственно перед существительным используй единственное число."
      ],
      [
        "Если варианты уже названы",
        "Перед the two, my или them используй both of, either of, neither of. В нейтральной учебной письменной речи с neither of часто выбирают глагол в единственном числе. Neither уже выражает отрицание."
      ]
    ],
    "examples": [
      [
        "Both buses go to town.",
        "Оба автобуса идут в город."
      ],
      [
        "Neither bus stops here.",
        "Ни один из двух автобусов здесь не останавливается."
      ],
      [
        "Both sisters are doctors.",
        "Обе сестры — врачи."
      ],
      [
        "Neither of the two answers is correct.",
        "Ни один из двух ответов не верен."
      ],
      [
        "You can take either seat.",
        ""
      ],
      [
        "Both of my parents work.",
        ""
      ],
      [
        "Neither bus goes there.",
        ""
      ],
      [
        "Either of the two routes is fine.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "You can take either seat.",
        "После either нужен один предмет — seat."
      ],
      [
        "",
        "Both of my parents work.",
        "Перед my parents допустимо both of."
      ],
      [
        "",
        "Neither bus goes there.",
        "После neither существительное bus стоит в единственном числе."
      ]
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
    ],
    "details": [
      [
        "Можно ли пересчитать",
        "Для отдельных предметов во множественном числе используй many. Для вещества, времени или денег как общего количества — much. Вопросы строятся с how many и how much. Для цены можно просто спросить How much is it?"
      ],
      [
        "Естественное утверждение",
        "В обычной утвердительной фразе a lot of подходит для обоих типов. В отрицаниях и вопросах привычны much и many. Если существительное опущено, у a lot исчезает of — I travel a lot."
      ]
    ],
    "examples": [
      [
        "How many bags do you have?",
        "Сколько у тебя сумок?"
      ],
      [
        "We don’t have much time.",
        "У нас мало времени."
      ],
      [
        "How much time do you have?",
        "Сколько у тебя времени?"
      ],
      [
        "There are a lot of people here.",
        "Здесь много людей."
      ],
      [
        "How many chairs are there?",
        ""
      ],
      [
        "We don't have much money.",
        ""
      ],
      [
        "She has many books.",
        ""
      ],
      [
        "I drink a lot of water.",
        ""
      ]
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
    ],
    "details": [
      [
        "Что можно сосчитать",
        "Для нескольких предметов во множественном числе выбирай a few. Для небольшого количества вещества или времени — a little. Сравни a few minutes и a little time. Перевод «немного» подходит в обоих случаях."
      ],
      [
        "Зачем нужен a",
        "С артиклем говорящий отмечает, что некоторое количество всё-таки есть. Без артикля few и little часто подчёркивают нехватку. Речь может идти об одном и том же количестве с разной оценкой."
      ]
    ],
    "examples": [
      [
        "We have a little time.",
        "У нас есть немного времени."
      ],
      [
        "We have little time.",
        "Времени у нас мало."
      ],
      [
        "I have a few friends here.",
        "У меня здесь несколько друзей."
      ],
      [
        "There is a little milk left.",
        "Осталось немного молока."
      ],
      [
        "We have little time — hurry!",
        ""
      ],
      [
        "She has few books.",
        ""
      ],
      [
        "I'd like a little sugar.",
        ""
      ],
      [
        "Only a few seats are left.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "We have little time — hurry!",
        "Time неисчисляемое, спешка показывает недостаток времени — little."
      ],
      [
        "",
        "She has few books.",
        "Books можно пересчитать, поэтому few."
      ],
      [
        "",
        "I'd like a little sugar.",
        "Sugar неисчисляемое, поэтому a little."
      ]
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
    ],
    "details": [
      [
        "Где стоит признак",
        "Прилагательное идёт перед существительным или после связки be. Оно не получает окончания множественного числа. В сочетании с одним исчисляемым предметом поставь артикль перед всей группой — an old house."
      ],
      [
        "После look, feel и sound",
        "Если описываешь впечатление или состояние, используй прилагательное — look tired, feel happy, sound good. В He looks tired слово tired описывает человека. Если говоришь о способе выполнения действия, понадобится наречие."
      ]
    ],
    "examples": [
      [
        "It’s a quiet street.",
        "Это тихая улица."
      ],
      [
        "The streets are quiet.",
        "На улицах тихо."
      ],
      [
        "It's a beautiful garden.",
        "Это красивый сад."
      ],
      [
        "The soup smells good.",
        "Суп вкусно пахнет."
      ],
      [
        "These are old houses.",
        ""
      ],
      [
        "She looks tired.",
        ""
      ],
      [
        "I bought a blue coat.",
        ""
      ],
      [
        "The children are happy.",
        ""
      ]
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
    ],
    "details": [
      [
        "Что именно описываешь",
        "Прилагательное описывает человека или предмет. Наречие показывает, как совершается действие. Для многих наречий добавь -ly — quiet → quietly. После согласной y может перейти в i — happy → happily."
      ],
      [
        "Исключения и порядок",
        "Good превращается в well, а fast и hard часто сохраняют форму. Hardly означает «едва», поэтому не заменяет hard в work hard. Если есть прямое дополнение, наречие образа действия обычно ставь после него."
      ]
    ],
    "examples": [
      [
        "She is a careful driver.",
        "Она осторожный водитель."
      ],
      [
        "She drives carefully.",
        "Она водит осторожно."
      ],
      [
        "She speaks quietly.",
        "Она говорит тихо."
      ],
      [
        "He plays chess well.",
        "Он хорошо играет в шахматы."
      ],
      [
        "The train moves slowly.",
        ""
      ],
      [
        "They worked hard all day.",
        ""
      ],
      [
        "She answered politely.",
        ""
      ],
      [
        "He runs very fast.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "The train moves slowly.",
        "В нейтральной письменной речи движение описывает slowly."
      ],
      [
        "",
        "They worked hard all day.",
        "Hard означает усердно, hardly — едва."
      ],
      [
        "",
        "She answered politely.",
        "Образ действия answered выражает politely."
      ]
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
    ],
    "details": [
      [
        "Как построить сравнительную степень",
        "У короткого прилагательного обычно добавь -er, после e достаточно -r. В big удвой g, в happy замени y на i. У длинных прилагательных чаще ставь more перед словом. Две схемы одновременно не используй."
      ],
      [
        "Особые формы",
        "Good → better, bad → worse, far → farther или further. У двухсложных слов есть варианты, поэтому запоминай частые сочетания — easier, quieter, more useful. Если второй предмет уже понятен, его можно не называть."
      ]
    ],
    "examples": [
      [
        "The new office is bigger.",
        "Новый офис больше."
      ],
      [
        "These seats are more comfortable.",
        "Эти сиденья удобнее."
      ],
      [
        "This room is bigger.",
        "Эта комната больше."
      ],
      [
        "The new chair is more comfortable.",
        "Новый стул удобнее."
      ],
      [
        "I'm happier today.",
        ""
      ],
      [
        "The weather is better.",
        ""
      ],
      [
        "This bag is heavier.",
        ""
      ],
      [
        "The test was easier.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как назвать второй объект",
        "После сравнительной формы поставь than и предмет сравнения. Если используешь местоимение, в разговоре естественно than me. Полный вариант — than I am. Различай than «чем» и then «затем»."
      ],
      [
        "Насколько велика разница",
        "Перед сравнением можно поставить much или a lot для большой разницы и a bit или a little для небольшой. Вместо very cheaper говори much cheaper. Эти усилители работают и перед more expensive."
      ]
    ],
    "examples": [
      [
        "This bus is a bit faster than ours.",
        "Этот автобус немного быстрее нашего."
      ],
      [
        "The train is much more expensive.",
        "Поезд гораздо дороже."
      ],
      [
        "Leo is taller than his brother.",
        "Лео выше своего брата."
      ],
      [
        "This flat is more expensive than ours.",
        "Эта квартира дороже нашей."
      ],
      [
        "The train is faster than the bus.",
        ""
      ],
      [
        "Today is much colder than yesterday.",
        ""
      ],
      [
        "Your bag is heavier than mine.",
        ""
      ],
      [
        "This road is a bit longer than that one.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как сказать «такой же»",
        "Поставь обычную форму признака между двумя as. После второго as назови объект сравнения. Внутри конструкции не нужны -er и more. Для одинакового количества используй as many + предметы или as much + вещество."
      ],
      [
        "Как выразить меньшую степень",
        "Добавь not перед первым as. A is not as tall as B значит, что A ниже B. При переходе к сравнению с taller поменяй участников местами. Для существительного можно сказать the same size as."
      ]
    ],
    "examples": [
      [
        "My room is as big as yours.",
        "Моя комната такая же большая, как твоя."
      ],
      [
        "My room isn’t as bright as yours.",
        "Моя комната не такая светлая, как твоя."
      ],
      [
        "My room is not as big as yours.",
        "Моя комната не такая большая, как твоя."
      ],
      [
        "This coat is as warm as that one.",
        "Это пальто такое же тёплое, как то."
      ],
      [
        "I'm not as tired as yesterday.",
        ""
      ],
      [
        "She is as tall as her sister.",
        ""
      ],
      [
        "The second film isn't as good as the first.",
        ""
      ],
      [
        "It's not as cold as last week.",
        ""
      ]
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
    ],
    "details": [
      [
        "Один среди всей группы",
        "Если выбираешь обладателя максимального признака, используй the и форму на -est или the most + прилагательное. Сравни big → biggest, easy → easiest, interesting → most interesting. Good даёт best, bad — worst."
      ],
      [
        "Как обозначить группу",
        "Перед местом обычно употребляют in — in the city, перед перечисленной группой возможен of — of the three. В one of the best cafés существительное стоит во множественном числе. В my best friend вместо the уже есть my."
      ]
    ],
    "examples": [
      [
        "This is the oldest house in town.",
        "Это самый старый дом в городе."
      ],
      [
        "It’s the best of the three.",
        "Это лучший из трёх вариантов."
      ],
      [
        "This is the tallest building in town.",
        "Это самое высокое здание в городе."
      ],
      [
        "She chose the most interesting book.",
        "Она выбрала самую интересную книгу."
      ],
      [
        "It's the best cafe here.",
        ""
      ],
      [
        "He is the youngest of the three.",
        ""
      ],
      [
        "That was the worst day.",
        ""
      ],
      [
        "This is the cheapest option.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "It's the best cafe here.",
        "Превосходная форма good — best."
      ],
      [
        "",
        "He is the youngest of the three.",
        "Из трёх выбирается самый младший — youngest."
      ],
      [
        "",
        "That was the worst day.",
        "Превосходная форма bad — worst."
      ]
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
    ],
    "details": [
      [
        "Перед словом или после него",
        "Когда речь о количестве предметов или вещества, enough ставится перед существительным — enough money. Когда оцениваешь степень признака или способ действия, enough идёт после прилагательного или наречия — warm enough, quickly enough."
      ],
      [
        "Достаточно для чего",
        "Добавь to + действие, чтобы назвать цель. Если важно, для кого этого достаточно, вставь for + человека перед to. В отрицании not enough показывает, что необходимого уровня не достигли."
      ]
    ],
    "examples": [
      [
        "There are enough chairs for everyone.",
        "Стульев хватит на всех."
      ],
      [
        "The room is big enough for us to work in.",
        "Комната достаточно большая, чтобы мы могли в ней работать."
      ],
      [
        "The room is warm enough.",
        "В комнате достаточно тепло."
      ],
      [
        "We have enough chairs.",
        "У нас достаточно стульев."
      ],
      [
        "He's old enough to drive.",
        ""
      ],
      [
        "I don't have enough time.",
        ""
      ],
      [
        "She didn't run fast enough.",
        ""
      ],
      [
        "The bag is big enough for my laptop.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "He's old enough to drive.",
        "После old enough действие вводит инфинитив to drive."
      ],
      [
        "",
        "I don't have enough time.",
        "Перед существительным time ставим enough."
      ],
      [
        "",
        "She didn't run fast enough.",
        "После наречия fast ставим enough."
      ]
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
    ],
    "details": [
      [
        "Где проходит предел",
        "Very просто усиливает признак. Too показывает, что превышена подходящая мера и это мешает. Поставь too перед прилагательным или наречием. Затем можно добавить to + глагол, чтобы показать, какое действие стало невозможным."
      ],
      [
        "Избыток предметов или вещества",
        "Перед множественным числом ставь too many, перед неисчисляемым названием — too much. Сравни too many cars и too much traffic. В конце утвердительной реплики too может иметь другое значение — «тоже»."
      ]
    ],
    "examples": [
      [
        "The coffee is very hot.",
        "Кофе очень горячий."
      ],
      [
        "The coffee is too hot to drink.",
        "Кофе слишком горячий, чтобы его пить."
      ],
      [
        "The coffee is too hot.",
        "Кофе слишком горячий."
      ],
      [
        "There are too many people here.",
        "Здесь слишком много людей."
      ],
      [
        "You added too much salt.",
        ""
      ],
      [
        "It's too late to call her.",
        ""
      ],
      [
        "She drives too fast.",
        ""
      ],
      [
        "The box is too heavy to lift.",
        ""
      ]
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
    ],
    "details": [
      [
        "Сохраняй глагол рядом с объектом",
        "Начни с того, кто выполняет действие, добавь глагол, затем прямое дополнение. Слова well, very much и другие пояснения обычно идут после дополнения. Поэтому естественный порядок — speak English well."
      ],
      [
        "Где и когда",
        "В нейтральном предложении после действия и объекта часто называют место, затем время. Время можно вынести в начало, если оно задаёт фон. Подлежащее при этом по-прежнему стоит перед глаголом."
      ]
    ],
    "examples": [
      [
        "I met Ben at the station yesterday.",
        "Вчера я встретил Бена на вокзале."
      ],
      [
        "Every evening I read a book at home.",
        "Каждый вечер я читаю дома книгу."
      ],
      [
        "She plays the piano well.",
        "Она хорошо играет на пианино."
      ],
      [
        "I met Sam at the cafe.",
        "Я встретил Сэма в кафе."
      ],
      [
        "He reads books every night.",
        ""
      ],
      [
        "We like this city very much.",
        ""
      ],
      [
        "She speaks French fluently.",
        ""
      ],
      [
        "They arrived home at six.",
        ""
      ]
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
    ],
    "details": [
      [
        "Найди первый глагол",
        "Перед обычным смысловым глаголом поставь usually, often, always или never. Если единственный глагол — форма be, наречие обычно идёт после неё. Never уже содержит отрицание, поэтому don’t не нужен."
      ],
      [
        "Если глаголов несколько",
        "С can, will и вспомогательными глаголами наречие часто ставится сразу после первого — can usually come, has already left. В вопросе оно обычно следует за подлежащим — Do you often cook? Sometimes также можно поставить в начало."
      ]
    ],
    "examples": [
      [
        "I usually work at home.",
        "Обычно я работаю дома."
      ],
      [
        "I am usually at home.",
        "Обычно я дома."
      ],
      [
        "I usually walk to work.",
        "Обычно я хожу на работу пешком."
      ],
      [
        "She is always friendly.",
        "Она всегда дружелюбна."
      ],
      [
        "He never eats meat.",
        ""
      ],
      [
        "We often go swimming.",
        ""
      ],
      [
        "They have already left.",
        ""
      ],
      [
        "I can also help.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "He never eats meat.",
        "Never уже содержит отрицание, поэтому doesn't лишнее."
      ],
      [
        "",
        "We often go swimming.",
        "С we глагол go употребляется без -es."
      ],
      [
        "",
        "They have already left.",
        "Already ставится между have и left."
      ]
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
    ],
    "details": [
      [
        "Что продолжается и чего ждут",
        "Still означает, что ситуация сохраняется. Ставь его перед обычным глаголом или после be. Yet обычно находится в конце вопроса или отрицания и относится к ожидаемому результату."
      ],
      [
        "Как передать оттенок ожидания",
        "Already сообщает, что результат достигнут, иногда раньше срока. В Perfect оно обычно следует после have или has. Сравни I haven’t finished yet — нейтральное «ещё не закончил» и I still haven’t finished — «до сих пор не закончил»."
      ]
    ],
    "examples": [
      [
        "She is still working.",
        "Она всё ещё работает."
      ],
      [
        "She has already sent the file.",
        "Она уже отправила файл."
      ],
      [
        "She's still waiting for us.",
        "Она всё ещё ждёт нас."
      ],
      [
        "I haven't finished yet.",
        "Я ещё не закончил."
      ],
      [
        "Has he arrived yet?",
        ""
      ],
      [
        "We have already booked a table.",
        ""
      ],
      [
        "He is still asleep.",
        ""
      ],
      [
        "I still don't know the answer.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Has he arrived yet?",
        "В конце вопроса yet означает «уже»."
      ],
      [
        "",
        "We have already booked a table.",
        "Already ставится между have и booked."
      ],
      [
        "",
        "He is still asleep.",
        "После is требуется только still, повторять is не нужно."
      ]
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
    ],
    "details": [
      [
        "Вещь и получатель",
        "С give, send, show и lend возможны два порядка. Сначала человек, потом вещь без предлога — give Anna the key. Или сначала вещь, потом to и человек — give the key to Anna. В обоих случаях получатель тот же."
      ],
      [
        "Если вещь названа местоимением",
        "С it или them удобнее поставить вещь первой и добавить to — send it to me. Для действий в чью-то пользу с buy и make часто нужен for. У explain стандартная схема explain something to someone."
      ]
    ],
    "examples": [
      [
        "I sent Ben the photos.",
        "Я отправил Бену фотографии."
      ],
      [
        "I sent them to Ben.",
        "Я отправил их Бену."
      ],
      [
        "Please give me the book.",
        "Дай мне книгу, пожалуйста."
      ],
      [
        "Send it to me.",
        "Отправь это мне."
      ],
      [
        "She showed us the picture.",
        ""
      ],
      [
        "Can you lend me a pen?",
        ""
      ],
      [
        "Please pass them to him.",
        ""
      ],
      [
        "He gave the keys to Anna.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "She showed us the picture.",
        "Перед us в позиции первого дополнения предлог не нужен."
      ],
      [
        "",
        "Can you lend me a pen?",
        "В порядке получатель плюс предмет говорим lend me a pen."
      ],
      [
        "",
        "Please pass them to him.",
        "Местоимение them ставится перед to him."
      ]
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
    ],
    "details": [
      [
        "Как связаны две мысли",
        "And добавляет информацию, but вводит контраст, or предлагает альтернативу. Если действующее лицо одно и то же, во второй части его часто можно опустить — I sat down and opened my book."
      ],
      [
        "Причина и следствие",
        "После because назови причину, после so — результат. Чтобы поменять союз без изменения смысла, поменяй части местами. В обычной английской фразе не соединяй одну и ту же пару частей сразу через because и so."
      ]
    ],
    "examples": [
      [
        "We stayed home because it rained.",
        "Мы остались дома, потому что шёл дождь."
      ],
      [
        "It rained, so we stayed home.",
        "Шёл дождь, поэтому мы остались дома."
      ],
      [
        "I was tired, so I went to bed.",
        "Я устал, поэтому лёг спать."
      ],
      [
        "We stayed home because it was raining.",
        "Мы остались дома, потому что шёл дождь."
      ],
      [
        "I like tea, but I don't like coffee.",
        ""
      ],
      [
        "Would you like tea or coffee?",
        ""
      ],
      [
        "She bought bread and cheese.",
        ""
      ],
      [
        "He was hungry, so he ate lunch.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "I like tea, but I don't like coffee.",
        "Два предпочтения противопоставлены союзом but."
      ],
      [
        "",
        "Would you like tea or coffee?",
        "Выбор между напитками выражает or."
      ],
      [
        "",
        "She bought bread and cheese.",
        "Два товара перечисляются через and."
      ]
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
    ],
    "details": [
      [
        "Когда одно событие задаёт время другого",
        "В рассказе о прошлом подбери время по ситуации — When I arrived, he was cooking. Для будущего в части со значением «когда это случится» обычно ставь Present Simple, а в главной части можно использовать will или просьбу."
      ],
      [
        "Когда will всё-таки нужен",
        "Различай придаточное времени и вопрос о неизвестном времени. В I don’t know when he will arrive речь о том, во сколько он приедет. Если временная часть стоит в начале, после неё обычно ставь запятую."
      ]
    ],
    "examples": [
      [
        "When he arrives, I’ll call you.",
        "Когда он приедет, я тебе позвоню."
      ],
      [
        "When will he arrive?",
        "Когда он приедет?"
      ],
      [
        "I'll call you when I arrive.",
        "Я позвоню, когда приеду."
      ],
      [
        "When I was a child, I lived here.",
        "Когда я был ребёнком, я жил здесь."
      ],
      [
        "We'll leave when it stops raining.",
        ""
      ],
      [
        "When she gets home, she'll cook.",
        ""
      ],
      [
        "I was asleep when the phone rang.",
        ""
      ],
      [
        "Tell me when you're ready.",
        ""
      ]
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
    ],
    "details": [
      [
        "Реальное условие",
        "Если событие возможно, после if поставь Present Simple, а в результате — will + начальная форма. В части результата также возможны can или инструкция. В начале фразы после всей части с if обычно ставят запятую."
      ],
      [
        "Если или когда",
        "If оставляет событие под вопросом. When показывает, что говорящий рассчитывает на событие. Для повторяющейся закономерности обе части могут быть в Present Simple. В условии для обычного прогноза will после if не требуется."
      ]
    ],
    "examples": [
      [
        "If you see Mia, tell her.",
        "Если увидишь Мию, скажи ей."
      ],
      [
        "I’ll wait if you need more time.",
        "Я подожду, если тебе нужно больше времени."
      ],
      [
        "If it rains, we will stay home.",
        "Если пойдёт дождь, мы останемся дома."
      ],
      [
        "If you see Ben, tell him to call.",
        "Если увидишь Бена, скажи ему позвонить."
      ],
      [
        "We'll go out if the weather is nice.",
        ""
      ],
      [
        "If she has time, she can help.",
        ""
      ],
      [
        "If you need help, ask me.",
        ""
      ],
      [
        "I'll buy it if it isn't too expensive.",
        ""
      ]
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
    ],
    "details": [
      [
        "Воображаемая ситуация",
        "Чтобы представить иной вариант настоящего или маловероятное будущее, поставь после if прошедшую форму, а в результате would + начальную. Прошедшая форма здесь выражает дистанцию от реальности. Переводи с частицей «бы»."
      ],
      [
        "Как давать совет",
        "В выражении If I were you обычно используется were. В разговорной речи с I, he или she можно встретить was в других гипотетических условиях. В обычной схеме would ставь в результате, а не в условии."
      ]
    ],
    "examples": [
      [
        "If I had time, I would travel.",
        "Если бы у меня было время, я бы путешествовал."
      ],
      [
        "If I were you, I’d wait.",
        "На твоём месте я бы подождал."
      ],
      [
        "If I had more time, I would travel.",
        "Если бы у меня было больше времени, я бы путешествовал."
      ],
      [
        "If she knew the answer, she'd tell us.",
        "Если бы она знала ответ, она бы нам сказала."
      ],
      [
        "If I were you, I'd wait.",
        ""
      ],
      [
        "He would buy it if it was cheaper.",
        ""
      ],
      [
        "If we lived near the sea, we would swim every day.",
        ""
      ],
      [
        "What would you do if you lost your phone?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "If I were you, I'd wait.",
        "В совете If I were you используется условная форма were."
      ],
      [
        "",
        "He would buy it if it was cheaper.",
        "В условной части нужна прошедшая форма was или were."
      ],
      [
        "",
        "If we lived near the sea, we would swim every day.",
        "Гипотетическое следствие выражается через would swim."
      ]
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
    ],
    "details": [
      [
        "Описание сразу после предмета",
        "Поставь уточняющую часть сразу после названия человека или вещи. Для людей подойдёт who, для вещей — which. В уточнении, необходимом для определения предмета, часто можно использовать that с обоими типами."
      ],
      [
        "Кто выполняет второе действие",
        "В a woman who works here слово who само выступает подлежащим. Не добавляй she и не пропускай who. Согласуй действие с тем, кого описываешь — a person who works, people who work."
      ]
    ],
    "examples": [
      [
        "I know a man who builds boats.",
        "Я знаю человека, который строит лодки."
      ],
      [
        "This is the bus that goes to the airport.",
        "Это автобус, который едет в аэропорт."
      ],
      [
        "The woman who lives next door is kind.",
        "Женщина, которая живёт рядом, добрая."
      ],
      [
        "This is a machine that makes coffee.",
        "Это машина, которая готовит кофе."
      ],
      [
        "I know a man who speaks four languages.",
        ""
      ],
      [
        "The dog that lives here is friendly.",
        ""
      ],
      [
        "A doctor is someone who helps sick people.",
        ""
      ],
      [
        "I like books that make me think.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "I know a man who speaks four languages.",
        "Who уже подлежащее, повторять he не нужно."
      ],
      [
        "",
        "The dog that lives here is friendly.",
        "После dog связь с придаточным выражает that."
      ],
      [
        "",
        "A doctor is someone who helps sick people.",
        "Someone обозначает человека, поэтому who."
      ]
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
    ],
    "details": [
      [
        "Когда можно убрать who или that",
        "Проверь, есть ли внутри уточнения собственное подлежащее. В the book that I bought действие выполняю я, поэтому that можно убрать. В the book that fell подлежащим служит that, и убрать его нельзя. Это правило относится к необходимому уточнению."
      ],
      [
        "Где остаётся предлог",
        "Восстанови отдельную фразу — we stayed at the hotel. Когда the hotel переносится вперёд, at остаётся в конце уточнения. Не повторяй предмет через it после bought или через them после met."
      ]
    ],
    "examples": [
      [
        "The film we watched won a prize.",
        "Фильм, который мы посмотрели, получил приз."
      ],
      [
        "This is the hotel we stayed at.",
        "Это отель, в котором мы жили."
      ],
      [
        "The book I bought yesterday is great.",
        "Книга, которую я купил вчера, отличная."
      ],
      [
        "The hotel we stayed at was cheap.",
        "Отель, в котором мы жили, был недорогой."
      ],
      [
        "The song she likes is on the radio.",
        ""
      ],
      [
        "The people we met were friendly.",
        ""
      ],
      [
        "This is the chair I sat on.",
        ""
      ],
      [
        "The film we watched was funny.",
        ""
      ]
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
    ],
    "details": [
      [
        "От точки до большого периода",
        "At подходит для точного времени и некоторых устойчивых моментов — at six, at noon, at night. On ставят перед днями и датами. In используют для месяцев, лет, сезонов и частей дня — in April, in the morning."
      ],
      [
        "Если время уточняется",
        "Когда у части дня появляется конкретный день, используй on Monday morning. Перед last, next, this и every обычно не добавляй предлог — last week, next Friday. Для выходных встречаются британское at the weekend и американское on the weekend."
      ]
    ],
    "examples": [
      [
        "The class starts at nine on Monday.",
        "Занятие начинается в понедельник в девять."
      ],
      [
        "We start next Monday.",
        "Мы начинаем в следующий понедельник."
      ],
      [
        "The lesson starts at nine.",
        "Урок начинается в девять."
      ],
      [
        "Her birthday is in November.",
        "Её день рождения в ноябре."
      ],
      [
        "We meet on Friday.",
        ""
      ],
      [
        "He works at night.",
        ""
      ],
      [
        "I go running in the morning.",
        ""
      ],
      [
        "We arrived last week.",
        ""
      ]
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
    ],
    "details": [
      [
        "Начало, конец и длительность",
        "From … to … задаёт обе границы периода. Until указывает момент, до которого продолжается действие. Если нужно назвать крайний срок завершения, обычно используют by — finish by six. Сравни с work until six."
      ],
      [
        "Когда период продолжается сейчас",
        "С since назови точку отсчёта, а с for — продолжительность. Если начали в прошлом и продолжают сейчас, обычно нужен Present Perfect. В законченном периоде с for возможен Past Simple."
      ]
    ],
    "examples": [
      [
        "I worked from nine to five.",
        "Я работал с девяти до пяти."
      ],
      [
        "I’ve worked here since May.",
        "Я работаю здесь с мая."
      ],
      [
        "I work from nine to five.",
        "Я работаю с девяти до пяти."
      ],
      [
        "We've lived here since 2018.",
        "Мы живём здесь с 2018 года."
      ],
      [
        "Wait until six o'clock.",
        ""
      ],
      [
        "We stayed there for a week.",
        ""
      ],
      [
        "The shop is open from Monday to Friday.",
        ""
      ],
      [
        "I haven't seen him since Tuesday.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Wait until six o'clock.",
        "Until указывает, до какого момента ждать."
      ],
      [
        "",
        "We stayed there for a week.",
        "A week — продолжительность, поэтому for."
      ],
      [
        "",
        "The shop is open from Monday to Friday.",
        "Начало диапазона Monday to Friday вводит from."
      ]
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
    ],
    "details": [
      [
        "Что идёт после «во время»",
        "После during назови событие существительным — during the lesson. После while обычно идёт часть со своим подлежащим и глаголом — while we were studying. Для ответа на «как долго?» используй for + длительность."
      ],
      [
        "До и после",
        "Before и after могут стоять перед существительным, перед полной частью предложения или перед формой на -ing. В After eating, I left подразумевается, что ел и ушёл один человек. Для разных людей назови каждого."
      ]
    ],
    "examples": [
      [
        "I took notes during the talk.",
        "Я делал заметки во время выступления."
      ],
      [
        "I took notes while she was speaking.",
        "Я делал заметки, пока она говорила."
      ],
      [
        "I fell asleep during the film.",
        "Я уснул во время фильма."
      ],
      [
        "She called while I was cooking.",
        "Она позвонила, пока я готовил."
      ],
      [
        "Wash your hands before dinner.",
        ""
      ],
      [
        "We talked after the meeting ended.",
        ""
      ],
      [
        "He was ill during his holiday.",
        ""
      ],
      [
        "I'll call after I finish work.",
        ""
      ]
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
    ],
    "details": [
      [
        "Три способа увидеть место",
        "In показывает нахождение в пределах пространства — in a room, in a city. On показывает контакт с поверхностью — on the wall. At представляет место как точку встречи или ориентир — at the door, at the bus stop."
      ],
      [
        "Как меняется смысл у одного места",
        "У одного здания возможны разные предлоги. At the station сообщает, где встретиться, а in the station подчёркивает, что человек внутри. Для рисунка на странице говорят on the page, для того, что изображено на картине, — in the picture."
      ]
    ],
    "examples": [
      [
        "The keys are in the bag.",
        "Ключи в сумке."
      ],
      [
        "The bag is on the chair.",
        "Сумка на стуле."
      ],
      [
        "The keys are on the table.",
        "Ключи лежат на столе."
      ],
      [
        "She's in the kitchen.",
        "Она на кухне."
      ],
      [
        "There is a picture on the wall.",
        ""
      ],
      [
        "Meet me at the entrance.",
        ""
      ],
      [
        "The shop is on the second floor.",
        ""
      ],
      [
        "He is sitting in the car.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "There is a picture on the wall.",
        "Картина на поверхности стены — on the wall."
      ],
      [
        "",
        "Meet me at the entrance.",
        "Вход как точка встречи требует at."
      ],
      [
        "",
        "The shop is on the second floor.",
        "Для этажа употребляется on."
      ]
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
    ],
    "details": [
      [
        "Место как занятие",
        "Для типичных мест деятельности учи готовые выражения — at work, at school, at home, at a concert. С in часто важно физическое пространство — in the office, in a room. В британском английском in hospital обычно относится к пациенту."
      ],
      [
        "Как назвать транспорт",
        "В машине или такси обычно говорят in a car, in a taxi. В автобусе, поезде, самолёте — on a bus, on a train, on a plane. Для способа поездки без указания конкретного транспорта подходит by train."
      ]
    ],
    "examples": [
      [
        "She’s at work.",
        "Она на работе."
      ],
      [
        "I’m on the train.",
        "Я в поезде."
      ],
      [
        "She's in bed.",
        "Она в кровати."
      ],
      [
        "We're on the train.",
        "Мы в поезде."
      ],
      [
        "He is at work.",
        ""
      ],
      [
        "They are in a taxi.",
        ""
      ],
      [
        "I met her at a party.",
        ""
      ],
      [
        "The kids are at school.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "He is at work.",
        "На работе — at work."
      ],
      [
        "",
        "They are in a taxi.",
        "Для поездки в такси употребляется in a taxi."
      ],
      [
        "",
        "I met her at a party.",
        "Мероприятие как место встречи — at a party."
      ]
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
    ],
    "details": [
      [
        "Куда или где",
        "Для направления к цели после go, come и travel обычно нужен to. Если человек уже на месте, выбери in или at по характеру места. На вопрос Where are you going? ответь To the station, а на Where are you? — At the station."
      ],
      [
        "Особые глаголы и наречия",
        "После arrive ставь in с городом или страной и at с конкретным пунктом. После get с обычным местом нужно to. Перед home, here и there после движения to не ставится. Для нахождения дома можно сказать at home."
      ]
    ],
    "examples": [
      [
        "We went to Rome.",
        "Мы поехали в Рим."
      ],
      [
        "We arrived in Rome at night.",
        "Мы приехали в Рим ночью."
      ],
      [
        "I'm going to the library.",
        "Я иду в библиотеку."
      ],
      [
        "She's at the airport now.",
        "Она сейчас в аэропорту."
      ],
      [
        "We arrived in London.",
        ""
      ],
      [
        "They arrived at the station.",
        ""
      ],
      [
        "He went home.",
        ""
      ],
      [
        "I live in Paris.",
        ""
      ]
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
    ],
    "details": [
      [
        "Как описать расположение",
        "Назови предмет, добавь be и укажи ориентир. Under значит «под», above — «выше», behind — «позади», in front of — «перед». Next to означает, что предметы находятся непосредственно рядом, near допускает расстояние."
      ],
      [
        "Напротив или между",
        "Opposite удобно для объектов по разные стороны дороги. Between связывает два ориентира через and. В in front of не теряй of, а в next to — to. После предлога для человека используй объектную форму, например behind me."
      ]
    ],
    "examples": [
      [
        "The bank is opposite the café.",
        "Банк напротив кафе."
      ],
      [
        "The shop is between the bank and the park.",
        "Магазин между банком и парком."
      ],
      [
        "The cat is under the table.",
        "Кошка под столом."
      ],
      [
        "The bank is opposite the station.",
        "Банк напротив вокзала."
      ],
      [
        "The garden is behind the house.",
        ""
      ],
      [
        "The shop is between the cafe and the bank.",
        ""
      ],
      [
        "Sit next to me.",
        ""
      ],
      [
        "The bus is in front of the museum.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "The garden is behind the house.",
        "Behind обозначает положение позади дома."
      ],
      [
        "",
        "The shop is between the cafe and the bank.",
        "Between связывает два ориентира через and."
      ],
      [
        "",
        "Sit next to me.",
        "Next to означает рядом с человеком."
      ]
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
    ],
    "details": [
      [
        "Представь путь",
        "Across ведёт с одной стороны на другую по пространству, through — через внутреннюю часть, along — вдоль линии, over — над препятствием или через него. Выбор зависит от траектории. Для подъёма используй up, для спуска down."
      ],
      [
        "Граница пространства",
        "In описывает положение внутри, into — движение внутрь. Для выхода используй out of. On обозначает положение на поверхности, onto — движение на неё. Назови путь после подходящего глагола walk, run, climb или jump."
      ]
    ],
    "examples": [
      [
        "We walked across the square.",
        "Мы пересекли площадь пешком."
      ],
      [
        "We drove through a long tunnel.",
        "Мы проехали через длинный тоннель."
      ],
      [
        "We walked through the tunnel.",
        "Мы прошли через туннель."
      ],
      [
        "She went up the stairs.",
        "Она поднялась по лестнице."
      ],
      [
        "He jumped over the fence.",
        ""
      ],
      [
        "They walked across the street.",
        ""
      ],
      [
        "We walked along the river.",
        ""
      ],
      [
        "The cat ran out of the room.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "He jumped over the fence.",
        "Over означает движение через верх препятствия."
      ],
      [
        "",
        "They walked across the street.",
        "Across обозначает переход на другую сторону."
      ],
      [
        "",
        "We walked along the river.",
        "Along означает движение вдоль реки."
      ]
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
    ],
    "details": [
      [
        "Как добирались и чем пользовались",
        "Для способа передвижения скажи by bus, by car или by train без артикля. Пешком — on foot. Для конкретного транспорта с определителем используй in my car или on the bus. Инструмент обычно вводит with."
      ],
      [
        "Что ещё может выражать предлог",
        "By может называть автора работы, with — спутника, about — тему разговора. At часто обозначает возраст или скорость — at the age of ten, at 60 kilometres an hour. On используется в on holiday и on the phone."
      ]
    ],
    "examples": [
      [
        "We travelled by train.",
        "Мы путешествовали на поезде."
      ],
      [
        "She cut the paper with scissors.",
        "Она разрезала бумагу ножницами."
      ],
      [
        "We went there by bus.",
        "Мы поехали туда на автобусе."
      ],
      [
        "She's on holiday.",
        "Она в отпуске."
      ],
      [
        "I cut the paper with scissors.",
        ""
      ],
      [
        "He left school at the age of sixteen.",
        ""
      ],
      [
        "We talked about the film.",
        ""
      ],
      [
        "This book was written by a young author.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "I cut the paper with scissors.",
        "Инструмент scissors вводится через with."
      ],
      [
        "",
        "He left school at the age of sixteen.",
        "Возраст выражается сочетанием at the age of."
      ],
      [
        "",
        "We talked about the film.",
        "About вводит тему разговора."
      ]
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
    ],
    "details": [
      [
        "Учи прилагательное с предлогом",
        "Запоминай сразу связку с примером — afraid of dogs, good at maths, interested in art, different from mine, kind to me. Предлог в английском сочетании может отличаться от того, который подсказывает русский перевод."
      ],
      [
        "Если дальше идёт действие",
        "После предлога глагол обычно принимает форму на -ing. Поэтому good at drawing и interested in learning. Вежливая благодарность строится так же — Thank you for helping. После предлога возможно и местоимение — afraid of it."
      ]
    ],
    "examples": [
      [
        "He’s good at drawing faces.",
        "Он хорошо рисует лица."
      ],
      [
        "She’s afraid of flying.",
        "Она боится летать."
      ],
      [
        "I'm interested in history.",
        "Я интересуюсь историей."
      ],
      [
        "She's good at drawing.",
        "Она хорошо рисует."
      ],
      [
        "He's afraid of dogs.",
        ""
      ],
      [
        "Thank you for helping me.",
        ""
      ],
      [
        "I'm tired of waiting.",
        ""
      ],
      [
        "Are you interested in learning French?",
        ""
      ]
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
    ],
    "details": [
      [
        "Как соединить действие с объектом",
        "Слушать кого-то — listen to, ждать — wait for, смотреть на — look at, зависеть от — depend on. Учи глагол вместе с предлогом и дополнением. Русский глагол может присоединять объект напрямую, английскому всё равно нужен предлог."
      ],
      [
        "Как предлог меняет смысл",
        "Look at значит направить взгляд, look for — искать, look after — присматривать. В вопросе объект может уйти в начало, но предлог остаётся. Сравни также hear something — услышать и listen to something — слушать намеренно."
      ]
    ],
    "examples": [
      [
        "I’m looking at the map.",
        "Я смотрю на карту."
      ],
      [
        "What are you looking for?",
        "Что ты ищешь?"
      ],
      [
        "Listen to this song.",
        "Послушай эту песню."
      ],
      [
        "We're waiting for the bus.",
        "Мы ждём автобус."
      ],
      [
        "Look at the picture.",
        ""
      ],
      [
        "It depends on the weather.",
        ""
      ],
      [
        "This bag belongs to me.",
        ""
      ],
      [
        "She asked for a glass of water.",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Look at the picture.",
        "Look at означает направить взгляд на предмет."
      ],
      [
        "",
        "It depends on the weather.",
        "Depend сочетается с on."
      ],
      [
        "",
        "This bag belongs to me.",
        "Belong to выражает принадлежность."
      ]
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
    ],
    "details": [
      [
        "Что добавляет частица",
        "В come in, go out, sit down, stand up и run away второе слово уточняет направление или переход в другое положение. Такая фраза может быть законченной без названия предмета. Back часто передаёт возвращение, away — удаление."
      ],
      [
        "Когда перевод по частям мешает",
        "Некоторые сочетания приобретают самостоятельный смысл. Wake up — проснуться, break down о машине — сломаться, go on — продолжаться. Время и лицо выражает первый глагол, частица сохраняется — went out, came back."
      ]
    ],
    "examples": [
      [
        "The puppy ran away.",
        "Щенок убежал."
      ],
      [
        "The bus broke down.",
        "Автобус сломался."
      ],
      [
        "Please come in.",
        "Пожалуйста, входите."
      ],
      [
        "The plane took off.",
        "Самолёт взлетел."
      ],
      [
        "I get up at seven.",
        ""
      ],
      [
        "She went out for a walk.",
        ""
      ],
      [
        "The children ran away.",
        ""
      ],
      [
        "When did you come back?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "I get up at seven.",
        "Get up означает встать с постели."
      ],
      [
        "",
        "She went out for a walk.",
        "Go out означает выйти из дома."
      ],
      [
        "",
        "The children ran away.",
        "Run away означает убежать."
      ]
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
    ],
    "details": [
      [
        "Куда поставить предмет",
        "В разделяемых сочетаниях вроде turn off, put on, take off и pick up существительное может стоять после частицы или между двумя словами. С длинным названием предмета обычно проще оставить его в конце."
      ],
      [
        "Почему с it порядок меняется",
        "Короткое объектное местоимение ставь внутрь разделяемой пары — turn it off, put them on. Не переноси правило на сочетания с предлогом. В look after him слово him остаётся после after. Учи новый оборот сразу в примере с местоимением."
      ]
    ],
    "examples": [
      [
        "Please turn off the light.",
        "Пожалуйста, выключи свет."
      ],
      [
        "Please turn it off before you leave.",
        "Пожалуйста, выключи его перед уходом."
      ],
      [
        "Please turn it off.",
        "Пожалуйста, выключи это."
      ],
      [
        "She put them on.",
        "Она надела их."
      ],
      [
        "Pick it up.",
        ""
      ],
      [
        "He took his coat off.",
        ""
      ],
      [
        "Don't throw it away.",
        ""
      ],
      [
        "Can you turn the radio down?",
        ""
      ]
    ],
    "context25": [
      [
        "",
        "Pick it up.",
        "Местоимение it ставится между pick и up."
      ],
      [
        "",
        "He took his coat off.",
        "His coat уже обозначает объект, второе дополнение it лишнее."
      ],
      [
        "",
        "Don't throw it away.",
        "Местоимение it ставится между throw и away."
      ]
    ]
  }
];
