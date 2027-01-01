// Original examples and focused rules for English Space 3.3.0.
const revision34 = [
  {
    "n": 1,
    "focus": "Определи подлежащее, затем выбери am/is/are. В описании без действия глагол be всё равно нужен. Сокращения не меняют смысла.",
    "examples": [
      {
        "pre": "My sister ",
        "correct": "is",
        "wrong": "are",
        "post": " a nurse.",
        "ru": "Моя сестра — медсестра."
      },
      {
        "pre": "I ",
        "correct": "am not",
        "wrong": "is not",
        "post": " afraid of dogs.",
        "ru": "Я не боюсь собак."
      },
      {
        "pre": "These sandwiches ",
        "correct": "are",
        "wrong": "is",
        "post": " for you.",
        "ru": "Эти бутерброды для тебя."
      },
      {
        "pre": "The shop ",
        "correct": "isn't",
        "wrong": "aren't",
        "post": " open today.",
        "ru": "Магазин сегодня не открыт."
      }
    ]
  },
  {
    "n": 2,
    "focus": "Начни вопрос с am/is/are, затем назови подлежащее. В кратком утвердительном ответе не сокращай последний глагол.",
    "examples": [
      {
        "pre": "Why ",
        "correct": "are",
        "wrong": "is",
        "post": " the children upset?",
        "ru": "Почему дети расстроены?"
      },
      {
        "pre": "",
        "correct": "Is",
        "wrong": "Are",
        "post": " your coat in the hall?",
        "ru": "Твоё пальто в прихожей?"
      },
      {
        "pre": "Where ",
        "correct": "am",
        "wrong": "is",
        "post": " I on this map?",
        "ru": "Где я на этой карте?"
      },
      {
        "pre": "Are you cold? — Yes, I ",
        "correct": "am",
        "wrong": "'m",
        "post": ".",
        "ru": "Тебе холодно? — Да."
      }
    ]
  },
  {
    "n": 3,
    "focus": "Для временного действия нужны обе части: форма be и -ing. Не забывай, что now не является частью грамматической формы.",
    "examples": [
      {
        "pre": "Please be quiet. The baby ",
        "correct": "is sleeping",
        "wrong": "sleeps",
        "post": ".",
        "ru": "Пожалуйста, потише. Ребёнок сейчас спит."
      },
      {
        "pre": "I ",
        "correct": "am looking",
        "wrong": "look",
        "post": " for my keys right now.",
        "ru": "Я сейчас ищу ключи."
      },
      {
        "pre": "We ",
        "correct": "are staying",
        "wrong": "is staying",
        "post": " with friends this week.",
        "ru": "На этой неделе мы гостим у друзей."
      },
      {
        "pre": "The sun ",
        "correct": "is shining",
        "wrong": "is shine",
        "post": " at the moment.",
        "ru": "Сейчас светит солнце."
      }
    ]
  },
  {
    "n": 4,
    "focus": "Вопрос к процессу строится как be + подлежащее + -ing. Do/does для этой конструкции не нужны.",
    "examples": [
      {
        "pre": "What ",
        "correct": "are you reading",
        "wrong": "you are reading",
        "post": " at the moment?",
        "ru": "Что ты сейчас читаешь?"
      },
      {
        "pre": "",
        "correct": "Is",
        "wrong": "Does",
        "post": " your brother making dinner?",
        "ru": "Твой брат сейчас готовит ужин?"
      },
      {
        "pre": "Why ",
        "correct": "are they laughing",
        "wrong": "they are laughing",
        "post": "?",
        "ru": "Почему они смеются?"
      },
      {
        "pre": "Are you listening? — No, I ",
        "correct": "am not",
        "wrong": "don't",
        "post": ".",
        "ru": "Ты слушаешь? — Нет."
      }
    ]
  },
  {
    "n": 5,
    "focus": "Сначала проверь, что речь о привычке, факте или расписании. После he/she/it добавь -s/-es; остальные лица используют базовую форму.",
    "examples": [
      {
        "pre": "My dad ",
        "correct": "catches",
        "wrong": "catch",
        "post": " the bus at seven every morning.",
        "ru": "Мой папа каждое утро садится на автобус в семь."
      },
      {
        "pre": "These birds ",
        "correct": "fly",
        "wrong": "flies",
        "post": " south in winter.",
        "ru": "Эти птицы улетают на юг зимой."
      },
      {
        "pre": "She ",
        "correct": "studies",
        "wrong": "studys",
        "post": " English after work.",
        "ru": "Она учит английский после работы."
      },
      {
        "pre": "The museum ",
        "correct": "closes",
        "wrong": "close",
        "post": " at six on weekdays.",
        "ru": "По будням музей закрывается в шесть."
      }
    ]
  },
  {
    "n": 6,
    "focus": "Отрицание обычного действия: don't/doesn't + начальная форма. Окончание -s не сохраняется после doesn't.",
    "examples": [
      {
        "pre": "My brother ",
        "correct": "doesn't play",
        "wrong": "don't play",
        "post": " football.",
        "ru": "Мой брат не играет в футбол."
      },
      {
        "pre": "I ",
        "correct": "don't understand",
        "wrong": "am not understand",
        "post": " this question.",
        "ru": "Я не понимаю этот вопрос."
      },
      {
        "pre": "The shop doesn't ",
        "correct": "sell",
        "wrong": "sells",
        "post": " fruit.",
        "ru": "В этом магазине не продают фрукты."
      },
      {
        "pre": "We ",
        "correct": "do not need",
        "wrong": "does not need",
        "post": " a taxi.",
        "ru": "Нам не нужно такси."
      }
    ]
  },
  {
    "n": 7,
    "focus": "Для общего вопроса используй Do/Does, для специального поставь вопросительное слово перед ним. После does глагол без -s.",
    "examples": [
      {
        "pre": "",
        "correct": "Does",
        "wrong": "Do",
        "post": " this bus stop near the hospital?",
        "ru": "Этот автобус останавливается около больницы?"
      },
      {
        "pre": "How often ",
        "correct": "do you visit",
        "wrong": "you visit",
        "post": " your grandparents?",
        "ru": "Как часто ты навещаешь бабушку и дедушку?"
      },
      {
        "pre": "Where does she ",
        "correct": "keep",
        "wrong": "keeps",
        "post": " her glasses?",
        "ru": "Где она хранит очки?"
      },
      {
        "pre": "Do they live here? — Yes, they ",
        "correct": "do",
        "wrong": "are",
        "post": ".",
        "ru": "Они здесь живут? — Да."
      }
    ]
  },
  {
    "n": 8,
    "focus": "Сравни действие сейчас и регулярную привычку. С глаголами состояния, например know, like, understand, обычно выбирают simple.",
    "examples": [
      {
        "pre": "Listen! Someone ",
        "correct": "is knocking",
        "wrong": "knocks",
        "post": " at the door.",
        "ru": "Послушай! Кто-то сейчас стучит в дверь."
      },
      {
        "pre": "He normally ",
        "correct": "takes",
        "wrong": "is taking",
        "post": " the bus to work.",
        "ru": "Обычно он ездит на работу на автобусе."
      },
      {
        "pre": "I ",
        "correct": "believe",
        "wrong": "am believing",
        "post": " you.",
        "ru": "Я тебе верю."
      },
      {
        "pre": "She usually works at home, but today she ",
        "correct": "is working",
        "wrong": "works",
        "post": " in the office.",
        "ru": "Обычно она работает дома, но сегодня она работает в офисе."
      }
    ]
  },
  {
    "n": 9,
    "focus": "Для обладания возможны have и have got. Не смешивай схемы: Does she have...? или Has she got...?, но не Does she got...?",
    "examples": [
      {
        "pre": "They ",
        "correct": "have got",
        "wrong": "has got",
        "post": " a small garden.",
        "ru": "У них есть небольшой сад."
      },
      {
        "pre": "",
        "correct": "Has",
        "wrong": "Does",
        "post": " your sister got a bicycle?",
        "ru": "У твоей сестры есть велосипед?"
      },
      {
        "pre": "He doesn't ",
        "correct": "have",
        "wrong": "has",
        "post": " a passport.",
        "ru": "У него нет паспорта."
      },
      {
        "pre": "We ",
        "correct": "haven't got",
        "wrong": "don't got",
        "post": " enough money.",
        "ru": "У нас недостаточно денег."
      }
    ]
  },
  {
    "n": 10,
    "focus": "Was/were — прошедшие формы be. Вопрос строится перестановкой, отрицание — добавлением not, без did.",
    "examples": [
      {
        "pre": "The weather ",
        "correct": "was",
        "wrong": "were",
        "post": " lovely yesterday.",
        "ru": "Вчера была прекрасная погода."
      },
      {
        "pre": "My parents ",
        "correct": "were",
        "wrong": "was",
        "post": " at the concert last night.",
        "ru": "Мои родители вчера вечером были на концерте."
      },
      {
        "pre": "",
        "correct": "Were",
        "wrong": "Did",
        "post": " you at home at eight?",
        "ru": "Ты был дома в восемь?"
      },
      {
        "pre": "I ",
        "correct": "wasn't",
        "wrong": "weren't",
        "post": " ready for the test.",
        "ru": "Я не был готов к тесту."
      }
    ]
  },
  {
    "n": 11,
    "focus": "Для завершённого действия в прошлом используй V2: правильный глагол с -ed, неправильный — его особая прошедшая форма.",
    "examples": [
      {
        "pre": "We ",
        "correct": "caught",
        "wrong": "catched",
        "post": " the last train yesterday.",
        "ru": "Вчера мы успели на последний поезд."
      },
      {
        "pre": "He ",
        "correct": "stopped",
        "wrong": "stoped",
        "post": " outside the shop.",
        "ru": "Он остановился у магазина."
      },
      {
        "pre": "She ",
        "correct": "wrote",
        "wrong": "writed",
        "post": " three emails this morning.",
        "ru": "Сегодня утром она написала три письма."
      },
      {
        "pre": "I ",
        "correct": "forgot",
        "wrong": "forgetted",
        "post": " my umbrella last night.",
        "ru": "Вчера вечером я забыл зонтик."
      }
    ]
  },
  {
    "n": 12,
    "focus": "Did/didn't уже обозначает прошедшее время. Смысловой глагол после них обязательно возвращается к начальной форме.",
    "examples": [
      {
        "pre": "I didn't ",
        "correct": "hear",
        "wrong": "heard",
        "post": " the alarm this morning.",
        "ru": "Я не услышал будильник сегодня утром."
      },
      {
        "pre": "",
        "correct": "Did",
        "wrong": "Do",
        "post": " you see the film yesterday?",
        "ru": "Ты смотрел фильм вчера?"
      },
      {
        "pre": "Why ",
        "correct": "did he leave",
        "wrong": "he left",
        "post": " so early?",
        "ru": "Почему он ушёл так рано?"
      },
      {
        "pre": "They ",
        "correct": "didn't take",
        "wrong": "didn't took",
        "post": " the bus.",
        "ru": "Они не поехали на автобусе."
      }
    ]
  },
  {
    "n": 13,
    "focus": "Was/were + -ing описывает процесс в заданный момент прошлого, а не его завершение.",
    "examples": [
      {
        "pre": "At nine last night, I ",
        "correct": "was washing",
        "wrong": "washed",
        "post": " the dishes.",
        "ru": "В девять вечера я мыл посуду."
      },
      {
        "pre": "We ",
        "correct": "were having",
        "wrong": "was having",
        "post": " breakfast when you called.",
        "ru": "Мы завтракали, когда ты позвонил."
      },
      {
        "pre": "What ",
        "correct": "were you doing",
        "wrong": "you were doing",
        "post": " at noon?",
        "ru": "Что ты делал в полдень?"
      },
      {
        "pre": "He ",
        "correct": "wasn't wearing",
        "wrong": "didn't wearing",
        "post": " a jacket at the time.",
        "ru": "В тот момент он был без куртки."
      }
    ]
  },
  {
    "n": 14,
    "focus": "Длительный фон обычно выражается Past Continuous; короткое событие на этом фоне — Past Simple. Смысл важнее союза when/while.",
    "examples": [
      {
        "pre": "I was taking a shower when the doorbell ",
        "correct": "rang",
        "wrong": "ringed",
        "post": ".",
        "ru": "Я принимал душ, когда зазвонил дверной звонок."
      },
      {
        "pre": "While she ",
        "correct": "was cycling",
        "wrong": "cycled",
        "post": " home, it started to rain.",
        "ru": "Когда она ехала домой на велосипеде, начался дождь."
      },
      {
        "pre": "We ",
        "correct": "were waiting",
        "wrong": "waited",
        "post": " for the bus when we saw the accident.",
        "ru": "Мы ждали автобус, когда увидели аварию."
      },
      {
        "pre": "The lights ",
        "correct": "went",
        "wrong": "were going",
        "post": " out while I was reading.",
        "ru": "Свет погас, когда я читал."
      }
    ]
  },
  {
    "n": 15,
    "focus": "Present Perfect = have/has + V3. Используй его, когда прошлое важно своим результатом сейчас, без названного завершённого момента.",
    "examples": [
      {
        "pre": "I ",
        "correct": "have dropped",
        "wrong": "have drop",
        "post": " my phone. The screen is broken.",
        "ru": "Я уронил телефон. Экран разбит."
      },
      {
        "pre": "Oh no! Someone ",
        "correct": "has eaten",
        "wrong": "has ate",
        "post": " my sandwich.",
        "ru": "О нет! Кто-то съел мой бутерброд."
      },
      {
        "pre": "The rain ",
        "correct": "has stopped",
        "wrong": "have stopped",
        "post": ". We can go out.",
        "ru": "Дождь прекратился. Мы можем выйти."
      },
      {
        "pre": "They ",
        "correct": "have found",
        "wrong": "have find",
        "post": " a cheaper hotel.",
        "ru": "Они нашли гостиницу подешевле."
      }
    ]
  },
  {
    "n": 16,
    "focus": "Just — только что; already — уже; yet обычно в конце вопросов и отрицаний. Все три слова работают с контекстом результата.",
    "examples": [
      {
        "pre": "The kettle has ",
        "correct": "just",
        "wrong": "yet",
        "post": " boiled; it's still steaming.",
        "ru": "Чайник только что вскипел, из него ещё идёт пар."
      },
      {
        "pre": "I've ",
        "correct": "already",
        "wrong": "yet",
        "post": " booked the tickets, so you don't need to.",
        "ru": "Я уже забронировал билеты, поэтому тебе не нужно."
      },
      {
        "pre": "Have you fed the cat ",
        "correct": "yet",
        "wrong": "ago",
        "post": "?",
        "ru": "Ты уже покормил кота?"
      },
      {
        "pre": "The parcel ",
        "correct": "hasn't arrived yet",
        "wrong": "hasn't arrived already",
        "post": ".",
        "ru": "Посылка ещё не пришла."
      }
    ]
  },
  {
    "n": 17,
    "focus": "Ever спрашивает про жизненный опыт до сих пор; never выражает отсутствие опыта без дополнительного not. Been to означает, что поездка завершилась.",
    "examples": [
      {
        "pre": "Have you ever ",
        "correct": "ridden",
        "wrong": "rode",
        "post": " a horse?",
        "ru": "Ты когда-нибудь ездил верхом?"
      },
      {
        "pre": "I have ",
        "correct": "never",
        "wrong": "ever not",
        "post": " slept in a tent.",
        "ru": "Я никогда не спал в палатке."
      },
      {
        "pre": "Mia has ",
        "correct": "been",
        "wrong": "was",
        "post": " to Egypt twice.",
        "ru": "Мия дважды была в Египте."
      },
      {
        "pre": "Has he ever ",
        "correct": "met",
        "wrong": "meet",
        "post": " your parents?",
        "ru": "Он когда-нибудь встречался с твоими родителями?"
      }
    ]
  },
  {
    "n": 18,
    "focus": "Если период начался в прошлом и продолжается сейчас, вместо How long do...? используй How long have/has...? Состояния обычно в простой форме perfect.",
    "examples": [
      {
        "pre": "How long ",
        "correct": "have you had",
        "wrong": "do you have",
        "post": " this guitar?",
        "ru": "Как давно у тебя эта гитара?"
      },
      {
        "pre": "She ",
        "correct": "has known",
        "wrong": "knows",
        "post": " him since school.",
        "ru": "Она знает его со школы."
      },
      {
        "pre": "We ",
        "correct": "have been",
        "wrong": "are",
        "post": " here for an hour.",
        "ru": "Мы здесь уже час."
      },
      {
        "pre": "How long ",
        "correct": "has your car been",
        "wrong": "is your car",
        "post": " broken?",
        "ru": "Как давно сломана твоя машина?"
      }
    ]
  },
  {
    "n": 19,
    "focus": "For + длительность, since + начало, ago + расстояние от настоящего назад. С ago обычно Past Simple.",
    "examples": [
      {
        "pre": "I've had this coat ",
        "correct": "for",
        "wrong": "since",
        "post": " five winters.",
        "ru": "У меня это пальто уже пять зим."
      },
      {
        "pre": "She has worked here ",
        "correct": "since",
        "wrong": "for",
        "post": " Monday.",
        "ru": "Она работает здесь с понедельника."
      },
      {
        "pre": "The bus left ten minutes ",
        "correct": "ago",
        "wrong": "since",
        "post": ".",
        "ru": "Автобус ушёл десять минут назад."
      },
      {
        "pre": "We haven't met ",
        "correct": "since",
        "wrong": "ago",
        "post": " the wedding.",
        "ru": "Мы не встречались со свадьбы."
      }
    ]
  },
  {
    "n": 20,
    "focus": "Названный законченный момент требует Past Simple; актуальный результат или опыт без такого момента — Present Perfect. Уточнение when обычно переводит разговор в Past Simple.",
    "examples": [
      {
        "pre": "I ",
        "correct": "lost",
        "wrong": "have lost",
        "post": " my card last Friday.",
        "ru": "Я потерял карту в прошлую пятницу."
      },
      {
        "pre": "Look! The parcel ",
        "correct": "has arrived",
        "wrong": "has arrive",
        "post": " at last.",
        "ru": "Смотри! Посылка наконец пришла."
      },
      {
        "pre": "When ",
        "correct": "did you buy",
        "wrong": "have you bought",
        "post": " that coat?",
        "ru": "Когда ты купил это пальто?"
      },
      {
        "pre": "I ",
        "correct": "have never tried",
        "wrong": "never have try",
        "post": " sushi in my life.",
        "ru": "Я никогда в жизни не пробовал суши."
      }
    ]
  },
  {
    "n": 21,
    "focus": "Если важен объект действия, а не исполнитель, выбери be + V3. Время определяется формой be.",
    "examples": [
      {
        "pre": "These cakes ",
        "correct": "are made",
        "wrong": "are make",
        "post": " every morning.",
        "ru": "Эти пирожные готовят каждое утро."
      },
      {
        "pre": "The bridge ",
        "correct": "was opened",
        "wrong": "was open by",
        "post": " in 1998.",
        "ru": "Мост открыли в 1998 году."
      },
      {
        "pre": "English ",
        "correct": "is spoken",
        "wrong": "is spoke",
        "post": " in many countries.",
        "ru": "На английском говорят во многих странах."
      },
      {
        "pre": "The parcel ",
        "correct": "was delivered",
        "wrong": "were delivered",
        "post": " yesterday.",
        "ru": "Посылку доставили вчера."
      }
    ]
  },
  {
    "n": 22,
    "focus": "Be being + V3 означает происходящий сейчас пассивный процесс; have/has been + V3 — завершённое действие с результатом.",
    "examples": [
      {
        "pre": "Please use another door. This one ",
        "correct": "is being painted",
        "wrong": "is been painted",
        "post": ".",
        "ru": "Пожалуйста, воспользуйтесь другой дверью. Эту сейчас красят."
      },
      {
        "pre": "The tickets ",
        "correct": "have been sold",
        "wrong": "have being sold",
        "post": ". There are none left.",
        "ru": "Билеты проданы. Их больше нет."
      },
      {
        "pre": "Our kitchen ",
        "correct": "is being cleaned",
        "wrong": "is being clean",
        "post": " at the moment.",
        "ru": "Нашу кухню сейчас убирают."
      },
      {
        "pre": "Your order ",
        "correct": "has been sent",
        "wrong": "has been send",
        "post": ".",
        "ru": "Ваш заказ отправлен."
      }
    ]
  },
  {
    "n": 23,
    "focus": "Be помогает строить continuous и passive, have — perfect, do — вопрос и отрицание simple. После помощника выбери правильную форму глагола.",
    "examples": [
      {
        "pre": "",
        "correct": "Did",
        "wrong": "Was",
        "post": " you enjoy the concert?",
        "ru": "Тебе понравился концерт?"
      },
      {
        "pre": "She ",
        "correct": "has written",
        "wrong": "is written",
        "post": " a report.",
        "ru": "Она написала отчёт."
      },
      {
        "pre": "We ",
        "correct": "were looking",
        "wrong": "did looking",
        "post": " for the address.",
        "ru": "Мы искали адрес."
      },
      {
        "pre": "",
        "correct": "Have",
        "wrong": "Are",
        "post": " they repaired the lift?",
        "ru": "Они починили лифт?"
      }
    ]
  },
  {
    "n": 24,
    "focus": "V2 нужна в Past Simple, V3 — после have/has и в пассиве. У неправильных глаголов эти формы могут различаться.",
    "examples": [
      {
        "pre": "She ",
        "correct": "chose",
        "wrong": "choosed",
        "post": " the red dress yesterday.",
        "ru": "Вчера она выбрала красное платье."
      },
      {
        "pre": "I've ",
        "correct": "broken",
        "wrong": "broke",
        "post": " my favourite cup.",
        "ru": "Я разбил любимую чашку."
      },
      {
        "pre": "He ",
        "correct": "carried",
        "wrong": "carryed",
        "post": " the boxes upstairs.",
        "ru": "Он отнёс коробки наверх."
      },
      {
        "pre": "We have ",
        "correct": "drunk",
        "wrong": "drank",
        "post": " all the juice.",
        "ru": "Мы выпили весь сок."
      }
    ]
  },
  {
    "n": 25,
    "focus": "Present Continuous с будущим временем обозначает уже устроенную договорённость. Простое намерение без организации чаще выражается going to.",
    "examples": [
      {
        "pre": "I ",
        "correct": "am seeing",
        "wrong": "am see",
        "post": " my dentist at ten tomorrow.",
        "ru": "Завтра в десять я иду к стоматологу."
      },
      {
        "pre": "We ",
        "correct": "are staying",
        "wrong": "is staying",
        "post": " at a hotel on Saturday; the room is booked.",
        "ru": "В субботу мы остановимся в гостинице; номер забронирован."
      },
      {
        "pre": "What time ",
        "correct": "are you meeting",
        "wrong": "you are meeting",
        "post": " your client tomorrow?",
        "ru": "Во сколько ты встречаешься с клиентом завтра?"
      },
      {
        "pre": "They ",
        "correct": "are having",
        "wrong": "are have",
        "post": " dinner with us on Friday.",
        "ru": "В пятницу они ужинают с нами."
      }
    ]
  },
  {
    "n": 26,
    "focus": "Going to + V1 — намерение или прогноз по видимому признаку. Не забывай согласовать be с подлежащим.",
    "examples": [
      {
        "pre": "Look at that glass on the edge! It ",
        "correct": "is going to fall",
        "wrong": "is going fall",
        "post": ".",
        "ru": "Смотри, стакан на краю! Он сейчас упадёт."
      },
      {
        "pre": "We ",
        "correct": "are going to paint",
        "wrong": "are going paint",
        "post": " the kitchen this weekend.",
        "ru": "Мы собираемся покрасить кухню на выходных."
      },
      {
        "pre": "What ",
        "correct": "are you going to do",
        "wrong": "you are going to do",
        "post": " after lunch?",
        "ru": "Что ты собираешься делать после обеда?"
      },
      {
        "pre": "He ",
        "correct": "isn't going to buy",
        "wrong": "doesn't going to buy",
        "post": " a car this year.",
        "ru": "Он не собирается покупать машину в этом году."
      }
    ]
  },
  {
    "n": 27,
    "focus": "Will + начальная форма подходит для прогнозов и предположений о будущем. Will одинаково для всех лиц; вопрос начинается с will.",
    "examples": [
      {
        "pre": "I think the journey ",
        "correct": "will take",
        "wrong": "will takes",
        "post": " two hours.",
        "ru": "Думаю, поездка займёт два часа."
      },
      {
        "pre": "Perhaps the shops ",
        "correct": "will be",
        "wrong": "will are",
        "post": " busy tomorrow.",
        "ru": "Возможно, завтра в магазинах будет много людей."
      },
      {
        "pre": "It probably ",
        "correct": "won't snow",
        "wrong": "won't snows",
        "post": " tonight.",
        "ru": "Вероятно, сегодня ночью снег не пойдёт."
      },
      {
        "pre": "",
        "correct": "Will",
        "wrong": "Does",
        "post": " the weather be better on Sunday?",
        "ru": "В воскресенье погода будет лучше?"
      }
    ]
  },
  {
    "n": 28,
    "focus": "Will часто выражает решение, обещание или предложение в момент речи. Shall I...? — предложить помощь; Shall we...? — предложить совместное действие.",
    "examples": [
      {
        "pre": "These bags are heavy. I ",
        "correct": "will carry",
        "wrong": "will carrying",
        "post": " one for you.",
        "ru": "Эти сумки тяжёлые. Я понесу одну за тебя."
      },
      {
        "pre": "",
        "correct": "Shall",
        "wrong": "Do",
        "post": " we sit outside?",
        "ru": "Сядем на улице?"
      },
      {
        "pre": "I'm sorry. I ",
        "correct": "won't do",
        "wrong": "won't doing",
        "post": " it again.",
        "ru": "Прости. Я больше так не буду."
      },
      {
        "pre": "",
        "correct": "Shall I",
        "wrong": "Am I",
        "post": " turn on the light?",
        "ru": "Мне включить свет?"
      }
    ]
  },
  {
    "n": 29,
    "focus": "Might показывает возможность, а не уверенность. После might используй обычную форму без to; might not — возможно, не.",
    "examples": [
      {
        "pre": "Take an umbrella. It ",
        "correct": "might rain",
        "wrong": "might rains",
        "post": " later.",
        "ru": "Возьми зонтик. Позже может пойти дождь."
      },
      {
        "pre": "She ",
        "correct": "might not know",
        "wrong": "might doesn't know",
        "post": " the address.",
        "ru": "Возможно, она не знает адрес."
      },
      {
        "pre": "I ",
        "correct": "might stay",
        "wrong": "might to stay",
        "post": " at home tonight.",
        "ru": "Возможно, я останусь сегодня дома."
      },
      {
        "pre": "The keys might ",
        "correct": "be",
        "wrong": "are",
        "post": " in your coat pocket.",
        "ru": "Ключи могут быть в кармане пальто."
      }
    ]
  },
  {
    "n": 30,
    "focus": "Can — умение, возможность или разрешение; could — умение в прошлом или вежливая просьба. После модального глагола не ставь to.",
    "examples": [
      {
        "pre": "My grandmother ",
        "correct": "could swim",
        "wrong": "can swim",
        "post": " when she was five.",
        "ru": "Моя бабушка умела плавать в пять лет."
      },
      {
        "pre": "",
        "correct": "Could",
        "wrong": "Do",
        "post": " you open the window, please?",
        "ru": "Не могли бы вы открыть окно?"
      },
      {
        "pre": "I ",
        "correct": "can't hear",
        "wrong": "can't to hear",
        "post": " you.",
        "ru": "Я тебя не слышу."
      },
      {
        "pre": "He can ",
        "correct": "repair",
        "wrong": "repairs",
        "post": " bicycles.",
        "ru": "Он умеет ремонтировать велосипеды."
      }
    ]
  },
  {
    "n": 31,
    "focus": "Must — необходимо; mustn't — запрещено; don't need to — не обязательно. Запрет не равен отсутствию необходимости.",
    "examples": [
      {
        "pre": "You ",
        "correct": "mustn't park",
        "wrong": "must not to park",
        "post": " here. It's forbidden.",
        "ru": "Здесь нельзя парковаться. Это запрещено."
      },
      {
        "pre": "You ",
        "correct": "don't need to pay",
        "wrong": "don't need pay",
        "post": "; entry is free.",
        "ru": "Платить не нужно; вход бесплатный."
      },
      {
        "pre": "Visitors ",
        "correct": "must show",
        "wrong": "must shows",
        "post": " their tickets.",
        "ru": "Посетители должны показать билеты."
      },
      {
        "pre": "We ",
        "correct": "don't need to hurry",
        "wrong": "don't need hurry",
        "post": "; we have plenty of time.",
        "ru": "Нам не нужно спешить; времени много."
      }
    ]
  },
  {
    "n": 32,
    "focus": "Should + V1 — совет или мнение о правильном поступке, а не строгий приказ. Shouldn't — совет не делать.",
    "examples": [
      {
        "pre": "You look tired. You ",
        "correct": "should go",
        "wrong": "should to go",
        "post": " to bed early.",
        "ru": "Ты выглядишь уставшим. Тебе стоит лечь спать пораньше."
      },
      {
        "pre": "He ",
        "correct": "shouldn't spend",
        "wrong": "shouldn't spends",
        "post": " so much money.",
        "ru": "Ему не стоит тратить столько денег."
      },
      {
        "pre": "What ",
        "correct": "should I wear",
        "wrong": "I should wear",
        "post": " to the interview?",
        "ru": "Что мне надеть на собеседование?"
      },
      {
        "pre": "I think we ",
        "correct": "should ask",
        "wrong": "should asking",
        "post": " for help.",
        "ru": "Думаю, нам стоит попросить помощи."
      }
    ]
  },
  {
    "n": 33,
    "focus": "Have to меняется по лицам и временам: has to, had to. Вопросы и отрицания требуют do/does/did, затем have to.",
    "examples": [
      {
        "pre": "She ",
        "correct": "has to wear",
        "wrong": "have to wear",
        "post": " a uniform at work.",
        "ru": "На работе она должна носить форму."
      },
      {
        "pre": "We ",
        "correct": "had to wait",
        "wrong": "have to waited",
        "post": " for an hour yesterday.",
        "ru": "Вчера нам пришлось ждать час."
      },
      {
        "pre": "Do I ",
        "correct": "have to sign",
        "wrong": "has to sign",
        "post": " this form?",
        "ru": "Мне нужно подписать эту форму?"
      },
      {
        "pre": "He ",
        "correct": "doesn't have to",
        "wrong": "doesn't has to",
        "post": " work on Sundays.",
        "ru": "Ему не нужно работать по воскресеньям."
      }
    ]
  },
  {
    "n": 34,
    "focus": "Would like + существительное или to + глагол выражает конкретное желание. Do you like...? спрашивает о предпочтении вообще.",
    "examples": [
      {
        "pre": "Would you like ",
        "correct": "to sit",
        "wrong": "sit",
        "post": " by the window?",
        "ru": "Хотите сесть у окна?"
      },
      {
        "pre": "I'd like ",
        "correct": "a cup of tea",
        "wrong": "to a cup of tea",
        "post": ", please.",
        "ru": "Мне, пожалуйста, чашку чая."
      },
      {
        "pre": "",
        "correct": "Would you like",
        "wrong": "Would you likes",
        "post": " some more soup?",
        "ru": "Хотите ещё супа?"
      },
      {
        "pre": "She would like ",
        "correct": "to learn",
        "wrong": "learning",
        "post": " Italian.",
        "ru": "Она хотела бы выучить итальянский."
      }
    ]
  },
  {
    "n": 35,
    "focus": "Повелительная форма начинается с V1; Don't + V1 — запрет; Let's + V1 — предложение сделать что-то вместе.",
    "examples": [
      {
        "pre": "",
        "correct": "Turn",
        "wrong": "Turning",
        "post": " left at the traffic lights.",
        "ru": "Поверни налево у светофора."
      },
      {
        "pre": "",
        "correct": "Don't forget",
        "wrong": "Don't to forget",
        "post": " your passport.",
        "ru": "Не забудь паспорт."
      },
      {
        "pre": "Let's ",
        "correct": "meet",
        "wrong": "to meet",
        "post": " outside the museum.",
        "ru": "Давай встретимся у музея."
      },
      {
        "pre": "",
        "correct": "Let's not",
        "wrong": "Let's don't",
        "post": " stay here too long.",
        "ru": "Давай не будем оставаться здесь слишком долго."
      }
    ]
  },
  {
    "n": 36,
    "focus": "Used to + V1 — прошлое состояние или привычка, которой сейчас нет. После did/didn't употребляется use to.",
    "examples": [
      {
        "pre": "I ",
        "correct": "used to wear",
        "wrong": "use to wore",
        "post": " glasses, but now I don't.",
        "ru": "Раньше я носил очки, а сейчас нет."
      },
      {
        "pre": "Did she ",
        "correct": "use to live",
        "wrong": "used to live",
        "post": " here?",
        "ru": "Она раньше жила здесь?"
      },
      {
        "pre": "They ",
        "correct": "didn't use to eat",
        "wrong": "didn't used to eat",
        "post": " fish.",
        "ru": "Раньше они не ели рыбу."
      },
      {
        "pre": "There ",
        "correct": "used to be",
        "wrong": "used to was",
        "post": " a cinema on this street.",
        "ru": "На этой улице раньше был кинотеатр."
      }
    ]
  },
  {
    "n": 37,
    "focus": "There is/are сообщает, что нечто существует или находится где-то. Выбор зависит от первого называемого существительного и его числа.",
    "examples": [
      {
        "pre": "",
        "correct": "There are",
        "wrong": "There is",
        "post": " two towels in the bathroom.",
        "ru": "В ванной есть два полотенца."
      },
      {
        "pre": "",
        "correct": "There isn't",
        "wrong": "There aren't",
        "post": " any milk in the fridge.",
        "ru": "В холодильнике нет молока."
      },
      {
        "pre": "",
        "correct": "Is there",
        "wrong": "Are there",
        "post": " a lift in this building?",
        "ru": "В этом здании есть лифт?"
      },
      {
        "pre": "How many seats ",
        "correct": "are there",
        "wrong": "is there",
        "post": " in the theatre?",
        "ru": "Сколько мест в театре?"
      }
    ]
  },
  {
    "n": 38,
    "focus": "Сохрани there и измени время be: was/were, has/have been, will be. Смотри на число нового предмета.",
    "examples": [
      {
        "pre": "There ",
        "correct": "were",
        "wrong": "was",
        "post": " three messages for you yesterday.",
        "ru": "Вчера для тебя было три сообщения."
      },
      {
        "pre": "There ",
        "correct": "has been",
        "wrong": "have been",
        "post": " an accident near the bridge.",
        "ru": "Около моста произошла авария."
      },
      {
        "pre": "There ",
        "correct": "will be",
        "wrong": "will are",
        "post": " a concert tomorrow.",
        "ru": "Завтра будет концерт."
      },
      {
        "pre": "",
        "correct": "Was there",
        "wrong": "Were there",
        "post": " a problem with the lift?",
        "ru": "Была ли проблема с лифтом?"
      }
    ]
  },
  {
    "n": 39,
    "focus": "Безличное it нужно при описании времени, погоды, расстояния и ситуации. There сообщает о наличии предметов.",
    "examples": [
      {
        "pre": "",
        "correct": "It's",
        "wrong": "There is",
        "post": " getting dark outside.",
        "ru": "На улице темнеет."
      },
      {
        "pre": "",
        "correct": "It was",
        "wrong": "There were",
        "post": " windy yesterday.",
        "ru": "Вчера было ветрено."
      },
      {
        "pre": "How far ",
        "correct": "is it",
        "wrong": "is there",
        "post": " to the airport?",
        "ru": "Как далеко до аэропорта?"
      },
      {
        "pre": "",
        "correct": "It's",
        "wrong": "There's",
        "post": " difficult to find a seat today.",
        "ru": "Сегодня трудно найти место."
      }
    ]
  },
  {
    "n": 40,
    "focus": "Чтобы не повторять глагол, оставь подходящий вспомогательный глагол. Для обычного действия это do/does/did; для be, perfect и модальных — их собственная форма.",
    "examples": [
      {
        "pre": "I haven't finished, but my sister ",
        "correct": "has",
        "wrong": "does",
        "post": ".",
        "ru": "Я ещё не закончил, а моя сестра закончила."
      },
      {
        "pre": "We went to the party, but Tom ",
        "correct": "didn't",
        "wrong": "wasn't",
        "post": ".",
        "ru": "Мы пошли на вечеринку, а Том нет."
      },
      {
        "pre": "She is ready, but I ",
        "correct": "am not",
        "wrong": "don't",
        "post": ".",
        "ru": "Она готова, а я нет."
      },
      {
        "pre": "I can ski, but my brother ",
        "correct": "can't",
        "wrong": "doesn't",
        "post": ".",
        "ru": "Я умею кататься на лыжах, а мой брат нет."
      }
    ]
  },
  {
    "n": 41,
    "focus": "Короткий переспрос повторяет помощник и местоимение; разделительный вопрос обычно противоположен по знаку утверждению.",
    "examples": [
      {
        "pre": "You're tired, ",
        "correct": "aren't you",
        "wrong": "don't you",
        "post": "?",
        "ru": "Ты устал, не так ли?"
      },
      {
        "pre": "She didn't call, ",
        "correct": "did she",
        "wrong": "was she",
        "post": "?",
        "ru": "Она не позвонила, ведь так?"
      },
      {
        "pre": "I have a new job. — ",
        "correct": "Do you",
        "wrong": "Are you",
        "post": "?",
        "ru": "У меня новая работа. — Правда?"
      },
      {
        "pre": "He can drive, ",
        "correct": "can't he",
        "wrong": "doesn't he",
        "post": "?",
        "ru": "Он умеет водить, правда?"
      }
    ]
  },
  {
    "n": 42,
    "focus": "Для согласия с утверждением используй too или so + помощник + подлежащее; с отрицанием — either или neither + помощник + подлежащее.",
    "examples": [
      {
        "pre": "I was late. — ",
        "correct": "So was I",
        "wrong": "So did I",
        "post": ".",
        "ru": "Я опоздал. — Я тоже."
      },
      {
        "pre": "I'm not hungry. — ",
        "correct": "Neither am I",
        "wrong": "Neither do I",
        "post": ".",
        "ru": "Я не голоден. — Я тоже."
      },
      {
        "pre": "She likes tea, and I do ",
        "correct": "too",
        "wrong": "either",
        "post": ".",
        "ru": "Она любит чай, и я тоже."
      },
      {
        "pre": "He hasn't finished, and we haven't ",
        "correct": "either",
        "wrong": "too",
        "post": ".",
        "ru": "Он не закончил, и мы тоже."
      }
    ]
  },
  {
    "n": 43,
    "focus": "Not присоединяется к вспомогательному или модальному глаголу. В простом времени при обычном смысловом глаголе используй do/does/did + not.",
    "examples": [
      {
        "pre": "He ",
        "correct": "wasn't listening",
        "wrong": "didn't listening",
        "post": " when I spoke.",
        "ru": "Он не слушал, когда я говорил."
      },
      {
        "pre": "I ",
        "correct": "haven't seen",
        "wrong": "don't seen",
        "post": " her today.",
        "ru": "Я не видел её сегодня."
      },
      {
        "pre": "They ",
        "correct": "didn't come",
        "wrong": "didn't came",
        "post": " yesterday.",
        "ru": "Они вчера не пришли."
      },
      {
        "pre": "She ",
        "correct": "won't forget",
        "wrong": "doesn't will forget",
        "post": " your birthday.",
        "ru": "Она не забудет твой день рождения."
      }
    ]
  },
  {
    "n": 44,
    "focus": "Сначала распознай конструкцию исходной фразы, затем переставь помощник перед подлежащим. Если его нет, используй do/does/did.",
    "examples": [
      {
        "pre": "",
        "correct": "Have you found",
        "wrong": "Do you found",
        "post": " your wallet yet?",
        "ru": "Ты уже нашёл кошелёк?"
      },
      {
        "pre": "What ",
        "correct": "did she say",
        "wrong": "she did say",
        "post": " yesterday?",
        "ru": "Что она сказала вчера?"
      },
      {
        "pre": "Where ",
        "correct": "are the children playing",
        "wrong": "the children are playing",
        "post": "?",
        "ru": "Где сейчас играют дети?"
      },
      {
        "pre": "",
        "correct": "Can I",
        "wrong": "Do I can",
        "post": " borrow your charger?",
        "ru": "Можно мне одолжить твоё зарядное устройство?"
      }
    ]
  },
  {
    "n": 45,
    "focus": "Если who/what — подлежащее, не добавляй do/did. Если спрашиваешь об объекте, используй обычный порядок вопроса с помощником.",
    "examples": [
      {
        "pre": "Who ",
        "correct": "broke",
        "wrong": "did broke",
        "post": " the window?",
        "ru": "Кто разбил окно?"
      },
      {
        "pre": "Who ",
        "correct": "did you invite",
        "wrong": "you invited",
        "post": " to dinner?",
        "ru": "Кого ты пригласил на ужин?"
      },
      {
        "pre": "What ",
        "correct": "caused",
        "wrong": "did caused",
        "post": " the delay?",
        "ru": "Что вызвало задержку?"
      },
      {
        "pre": "Who did she ",
        "correct": "meet",
        "wrong": "met",
        "post": " at the station?",
        "ru": "Кого она встретила на станции?"
      }
    ]
  },
  {
    "n": 46,
    "focus": "В обычных разговорных вопросах предлог часто остаётся в конце. What ... like? просит описать человека, предмет или место.",
    "examples": [
      {
        "pre": "Who are you speaking ",
        "correct": "to",
        "wrong": "for",
        "post": " on the phone?",
        "ru": "С кем ты разговариваешь по телефону?"
      },
      {
        "pre": "What ",
        "correct": "is your new teacher like",
        "wrong": "does your new teacher like",
        "post": "?",
        "ru": "Какой у тебя новый учитель?"
      },
      {
        "pre": "What are you looking ",
        "correct": "for",
        "wrong": "at",
        "post": "? Have you lost something?",
        "ru": "Что ты ищешь? Ты что-то потерял?"
      },
      {
        "pre": "Who did you go to the concert ",
        "correct": "with",
        "wrong": "at",
        "post": "?",
        "ru": "С кем ты ходил на концерт?"
      }
    ]
  },
  {
    "n": 47,
    "focus": "What — открытый выбор, which — выбор из известных вариантов. How сочетается с old, far, long, much, many и другими признаками.",
    "examples": [
      {
        "pre": "",
        "correct": "Which",
        "wrong": "Who",
        "post": " of these jackets do you prefer?",
        "ru": "Какую из этих курток ты предпочитаешь?"
      },
      {
        "pre": "How ",
        "correct": "far",
        "wrong": "distance",
        "post": " is your office from here?",
        "ru": "Как далеко отсюда твой офис?"
      },
      {
        "pre": "",
        "correct": "What",
        "wrong": "How",
        "post": " size are your shoes?",
        "ru": "Какого размера твоя обувь?"
      },
      {
        "pre": "How ",
        "correct": "often",
        "wrong": "many",
        "post": " do you go swimming?",
        "ru": "Как часто ты ходишь плавать?"
      }
    ]
  },
  {
    "n": 48,
    "focus": "It takes + кому + сколько времени + to + действие. Вопрос начинается How long does/did it take...?",
    "examples": [
      {
        "pre": "It ",
        "correct": "takes",
        "wrong": "take",
        "post": " me fifteen minutes to walk to work.",
        "ru": "У меня уходит пятнадцать минут, чтобы дойти до работы."
      },
      {
        "pre": "How long ",
        "correct": "did it take",
        "wrong": "did it took",
        "post": " you to finish the test?",
        "ru": "Сколько времени у тебя ушло на тест?"
      },
      {
        "pre": "It took us an hour ",
        "correct": "to find",
        "wrong": "for find",
        "post": " the hotel.",
        "ru": "Нам понадобился час, чтобы найти гостиницу."
      },
      {
        "pre": "How long ",
        "correct": "does it take",
        "wrong": "it takes",
        "post": " to bake this cake?",
        "ru": "Сколько времени нужно, чтобы испечь этот пирог?"
      }
    ]
  },
  {
    "n": 49,
    "focus": "Внутри косвенного вопроса ставь подлежащее перед глаголом. Do/does/did из прямого вопроса не переносится; для yes/no используй if.",
    "examples": [
      {
        "pre": "Do you know where ",
        "correct": "Anna lives",
        "wrong": "does Anna live",
        "post": "?",
        "ru": "Ты знаешь, где живёт Анна?"
      },
      {
        "pre": "Could you tell me what ",
        "correct": "time it is",
        "wrong": "time is it",
        "post": "?",
        "ru": "Не могли бы вы сказать, который час?"
      },
      {
        "pre": "I don't know ",
        "correct": "if the shop is",
        "wrong": "is the shop",
        "post": " open.",
        "ru": "Я не знаю, открыт ли магазин."
      },
      {
        "pre": "I wonder why ",
        "correct": "he left",
        "wrong": "did he leave",
        "post": " early.",
        "ru": "Интересно, почему он ушёл рано."
      }
    ]
  },
  {
    "n": 50,
    "focus": "Say не требует прямого получателя; tell обычно требует получателя: told me/us. При пересказе в прошлом учитывай момент события и контекст.",
    "examples": [
      {
        "pre": "She ",
        "correct": "told us",
        "wrong": "said us",
        "post": " she was busy.",
        "ru": "Она сказала нам, что занята."
      },
      {
        "pre": "He ",
        "correct": "said",
        "wrong": "told",
        "post": " that he couldn't come.",
        "ru": "Он сказал, что не может прийти."
      },
      {
        "pre": "Anna said she ",
        "correct": "was",
        "wrong": "were",
        "post": " tired.",
        "ru": "Анна сказала, что устала."
      },
      {
        "pre": "They told ",
        "correct": "me",
        "wrong": "I",
        "post": " their train was late.",
        "ru": "Они сказали мне, что их поезд опаздывал."
      }
    ]
  },
  {
    "n": 51,
    "focus": "V1, to + V1 и -ing зависят от предыдущей конструкции: can + V1, want + to V1, be + V-ing, enjoy + V-ing.",
    "examples": [
      {
        "pre": "She can ",
        "correct": "speak",
        "wrong": "to speak",
        "post": " French.",
        "ru": "Она умеет говорить по-французски."
      },
      {
        "pre": "I hope ",
        "correct": "to see",
        "wrong": "seeing",
        "post": " you soon.",
        "ru": "Надеюсь скоро увидеть тебя."
      },
      {
        "pre": "They are ",
        "correct": "building",
        "wrong": "build",
        "post": " a new school.",
        "ru": "Они строят новую школу."
      },
      {
        "pre": "He enjoys ",
        "correct": "cooking",
        "wrong": "to cooking",
        "post": " for friends.",
        "ru": "Ему нравится готовить для друзей."
      }
    ]
  },
  {
    "n": 52,
    "focus": "Учить нужно связку двух глаголов: decide, hope, want + to; enjoy, finish, stop + -ing. У like/love возможны обе формы в некоторых контекстах.",
    "examples": [
      {
        "pre": "We decided ",
        "correct": "to leave",
        "wrong": "leaving",
        "post": " before dark.",
        "ru": "Мы решили уйти до темноты."
      },
      {
        "pre": "She finished ",
        "correct": "writing",
        "wrong": "to write",
        "post": " her report.",
        "ru": "Она закончила писать отчёт."
      },
      {
        "pre": "I don't mind ",
        "correct": "waiting",
        "wrong": "to wait",
        "post": " a few minutes.",
        "ru": "Я не против подождать несколько минут."
      },
      {
        "pre": "He hopes ",
        "correct": "to find",
        "wrong": "finding",
        "post": " a better job.",
        "ru": "Он надеется найти работу получше."
      }
    ]
  },
  {
    "n": 53,
    "focus": "После want/tell/ask объект показывает, кто выполняет второе действие: want him to go. Отрицание: tell him not to go.",
    "examples": [
      {
        "pre": "I want ",
        "correct": "you to listen",
        "wrong": "you listen",
        "post": " carefully.",
        "ru": "Я хочу, чтобы ты внимательно слушал."
      },
      {
        "pre": "She asked ",
        "correct": "him to carry",
        "wrong": "he to carry",
        "post": " the bags.",
        "ru": "Она попросила его отнести сумки."
      },
      {
        "pre": "The doctor told me ",
        "correct": "not to smoke",
        "wrong": "don't to smoke",
        "post": ".",
        "ru": "Врач сказал мне не курить."
      },
      {
        "pre": "We would like ",
        "correct": "them to stay",
        "wrong": "they to stay",
        "post": " for dinner.",
        "ru": "Мы хотели бы, чтобы они остались на ужин."
      }
    ]
  },
  {
    "n": 54,
    "focus": "Для ответа на вопрос «зачем?» используй to + начальная форма глагола; для цели-предмета может использоваться for + существительное.",
    "examples": [
      {
        "pre": "I opened the window ",
        "correct": "to get",
        "wrong": "for get",
        "post": " some fresh air.",
        "ru": "Я открыл окно, чтобы впустить свежий воздух."
      },
      {
        "pre": "She called the hotel ",
        "correct": "to book",
        "wrong": "for to book",
        "post": " a room.",
        "ru": "Она позвонила в гостиницу, чтобы забронировать номер."
      },
      {
        "pre": "He went upstairs ",
        "correct": "to change",
        "wrong": "for change",
        "post": " his clothes.",
        "ru": "Он поднялся наверх, чтобы переодеться."
      },
      {
        "pre": "We stopped ",
        "correct": "for",
        "wrong": "to",
        "post": " a cup of coffee.",
        "ru": "Мы остановились выпить чашку кофе."
      }
    ]
  },
  {
    "n": 55,
    "focus": "Go to + место, go on + поездка/мероприятие, go for + короткое занятие, go + -ing для многих спортивных и досуговых действий.",
    "examples": [
      {
        "pre": "Let's go ",
        "correct": "for",
        "wrong": "to",
        "post": " a swim.",
        "ru": "Давай сходим поплавать."
      },
      {
        "pre": "They went ",
        "correct": "on",
        "wrong": "at",
        "post": " a school trip.",
        "ru": "Они отправились на школьную экскурсию."
      },
      {
        "pre": "She goes ",
        "correct": "shopping",
        "wrong": "to shopping",
        "post": " on Saturdays.",
        "ru": "Она ходит за покупками по субботам."
      },
      {
        "pre": "We went ",
        "correct": "to",
        "wrong": "for",
        "post": " the library after class.",
        "ru": "Мы пошли в библиотеку после занятия."
      }
    ]
  },
  {
    "n": 56,
    "focus": "Get может означать получить, добраться или стать. Get to + место, но get home без to; get + прилагательное означает изменение состояния.",
    "examples": [
      {
        "pre": "I ",
        "correct": "got",
        "wrong": "getted",
        "post": " an email from my teacher yesterday.",
        "ru": "Вчера я получил письмо от учителя."
      },
      {
        "pre": "It's getting ",
        "correct": "colder",
        "wrong": "to colder",
        "post": " outside.",
        "ru": "На улице становится холоднее."
      },
      {
        "pre": "What time did you ",
        "correct": "get home",
        "wrong": "get to home",
        "post": " last night?",
        "ru": "Во сколько ты добрался домой вчера вечером?"
      },
      {
        "pre": "We got ",
        "correct": "to",
        "wrong": "at",
        "post": " the airport before six.",
        "ru": "Мы добрались до аэропорта до шести."
      }
    ]
  },
  {
    "n": 57,
    "focus": "Do обычно связано с делом или выполнением задачи; make — с созданием результата. Многие выражения лучше запоминать как целые сочетания.",
    "examples": [
      {
        "pre": "Could you ",
        "correct": "do",
        "wrong": "make",
        "post": " the washing-up?",
        "ru": "Не мог бы ты помыть посуду?"
      },
      {
        "pre": "She ",
        "correct": "made",
        "wrong": "did",
        "post": " a mistake in the address.",
        "ru": "Она ошиблась в адресе."
      },
      {
        "pre": "I need to ",
        "correct": "make",
        "wrong": "do",
        "post": " a phone call.",
        "ru": "Мне нужно позвонить."
      },
      {
        "pre": "He ",
        "correct": "does",
        "wrong": "makes",
        "post": " the shopping on Fridays.",
        "ru": "Он делает покупки по пятницам."
      }
    ]
  },
  {
    "n": 58,
    "focus": "Have может обозначать не только владение, но и действие или событие: have breakfast, a shower, a good time. В этом значении возможен continuous.",
    "examples": [
      {
        "pre": "We ",
        "correct": "had",
        "wrong": "had got",
        "post": " a great time at the party yesterday.",
        "ru": "Вчера мы отлично провели время на вечеринке."
      },
      {
        "pre": "I'm ",
        "correct": "having",
        "wrong": "having got",
        "post": " a bath now.",
        "ru": "Я сейчас принимаю ванну."
      },
      {
        "pre": "Did you ",
        "correct": "have",
        "wrong": "had",
        "post": " a good trip?",
        "ru": "Ты хорошо съездил?"
      },
      {
        "pre": "Let's ",
        "correct": "have",
        "wrong": "have got",
        "post": " a break.",
        "ru": "Давай сделаем перерыв."
      }
    ]
  },
  {
    "n": 59,
    "focus": "Перед глаголом-действием обычно подлежащее I/he/she/they; после глагола и предлога — me/him/her/them/us.",
    "examples": [
      {
        "pre": "",
        "correct": "They",
        "wrong": "Them",
        "post": " live upstairs.",
        "ru": "Они живут этажом выше."
      },
      {
        "pre": "Could you send ",
        "correct": "me",
        "wrong": "I",
        "post": " the address?",
        "ru": "Можешь прислать мне адрес?"
      },
      {
        "pre": "I sat next to ",
        "correct": "her",
        "wrong": "she",
        "post": " on the train.",
        "ru": "Я сидел рядом с ней в поезде."
      },
      {
        "pre": "We invited the neighbours, but ",
        "correct": "they",
        "wrong": "them",
        "post": " couldn't come.",
        "ru": "Мы пригласили соседей, но они не смогли прийти."
      }
    ]
  },
  {
    "n": 60,
    "focus": "My/his/her/our/their стоят перед существительным и обозначают владельца, а не число предметов. Не добавляй артикль перед ними.",
    "examples": [
      {
        "pre": "We left ",
        "correct": "our",
        "wrong": "us",
        "post": " coats in the car.",
        "ru": "Мы оставили наши пальто в машине."
      },
      {
        "pre": "The dog is eating ",
        "correct": "its",
        "wrong": "it's",
        "post": " food.",
        "ru": "Собака ест свой корм."
      },
      {
        "pre": "The children are doing ",
        "correct": "their",
        "wrong": "them",
        "post": " homework.",
        "ru": "Дети делают своё домашнее задание."
      },
      {
        "pre": "My sister lives with ",
        "correct": "her",
        "wrong": "his",
        "post": " husband.",
        "ru": "Моя сестра живёт со своим мужем."
      }
    ]
  },
  {
    "n": 61,
    "focus": "Mine/yours/hers/ours/theirs заменяют сочетание притяжательного слова и существительного. После них существительное не повторяется.",
    "examples": [
      {
        "pre": "My coffee is hot, but ",
        "correct": "yours",
        "wrong": "your",
        "post": " is cold.",
        "ru": "Мой кофе горячий, а твой холодный."
      },
      {
        "pre": "These gloves aren't ",
        "correct": "mine",
        "wrong": "my",
        "post": ".",
        "ru": "Эти перчатки не мои."
      },
      {
        "pre": "Is this seat ",
        "correct": "ours",
        "wrong": "our",
        "post": "?",
        "ru": "Это наше место?"
      },
      {
        "pre": "That's their dog, and this one is ",
        "correct": "hers",
        "wrong": "her",
        "post": ".",
        "ru": "Это их собака, а эта — её."
      }
    ]
  },
  {
    "n": 62,
    "focus": "Выбирай роль в предложении: I — кто; me — кому/кого; my + предмет; mine — мой предмет, когда он уже упомянут.",
    "examples": [
      {
        "pre": "",
        "correct": "He",
        "wrong": "Him",
        "post": " gave me his number.",
        "ru": "Он дал мне свой номер."
      },
      {
        "pre": "Please bring ",
        "correct": "us",
        "wrong": "our",
        "post": " some water.",
        "ru": "Принеси нам, пожалуйста, воды."
      },
      {
        "pre": "Is that ",
        "correct": "your",
        "wrong": "yours",
        "post": " jacket?",
        "ru": "Это твоя куртка?"
      },
      {
        "pre": "Her phone is newer than ",
        "correct": "mine",
        "wrong": "my",
        "post": ".",
        "ru": "Её телефон новее моего."
      }
    ]
  },
  {
    "n": 63,
    "focus": "Reflexive pronouns нужны, когда исполнитель и объект совпадают; by myself — без помощи или в одиночку.",
    "examples": [
      {
        "pre": "Be careful not to hurt ",
        "correct": "yourself",
        "wrong": "yourselves",
        "post": ", Tom.",
        "ru": "Смотри не поранься, Том."
      },
      {
        "pre": "We introduced ",
        "correct": "ourselves",
        "wrong": "ourself",
        "post": " to the teacher.",
        "ru": "Мы представились учителю."
      },
      {
        "pre": "The children made the decorations ",
        "correct": "themselves",
        "wrong": "theirselves",
        "post": ".",
        "ru": "Дети сами сделали украшения."
      },
      {
        "pre": "She looked at ",
        "correct": "herself",
        "wrong": "her",
        "post": " in the mirror.",
        "ru": "Она посмотрела на себя в зеркало."
      }
    ]
  },
  {
    "n": 64,
    "focus": "Один владелец: 's; множественное на -s: только апостроф; неправильное множественное: 's. Не путай с contraction is/has.",
    "examples": [
      {
        "pre": "This is my ",
        "correct": "daughter's",
        "wrong": "daughters",
        "post": " room.",
        "ru": "Это комната моей дочери."
      },
      {
        "pre": "The two ",
        "correct": "boys'",
        "wrong": "boy's",
        "post": " bicycles are outside.",
        "ru": "Велосипеды двух мальчиков стоят снаружи."
      },
      {
        "pre": "The ",
        "correct": "women's",
        "wrong": "womens'",
        "post": " changing room is upstairs.",
        "ru": "Женская раздевалка наверху."
      },
      {
        "pre": "We stayed at ",
        "correct": "Sam's",
        "wrong": "Sams",
        "post": " house.",
        "ru": "Мы остановились у Сэма дома."
      }
    ]
  },
  {
    "n": 65,
    "focus": "Перед исчисляемым предметом в единственном числе обычно нужен a/an, если он не определён. Выбирай по первому звуку, не по букве.",
    "examples": [
      {
        "pre": "She is ",
        "correct": "an",
        "wrong": "a",
        "post": " honest person.",
        "ru": "Она честный человек."
      },
      {
        "pre": "It took ",
        "correct": "an",
        "wrong": "a",
        "post": " hour to repair the bike.",
        "ru": "Ремонт велосипеда занял час."
      },
      {
        "pre": "He studies at ",
        "correct": "a",
        "wrong": "an",
        "post": " university.",
        "ru": "Он учится в университете."
      },
      {
        "pre": "I bought ",
        "correct": "a",
        "wrong": "an",
        "post": " useful dictionary.",
        "ru": "Я купил полезный словарь."
      }
    ]
  },
  {
    "n": 66,
    "focus": "У большинства существительных множественное образуется -s/-es, но есть формы children, men, teeth и другие. Следи за согласованием с числом.",
    "examples": [
      {
        "pre": "Two ",
        "correct": "women",
        "wrong": "womans",
        "post": " were waiting outside.",
        "ru": "Две женщины ждали снаружи."
      },
      {
        "pre": "The baby has six ",
        "correct": "teeth",
        "wrong": "tooths",
        "post": ".",
        "ru": "У малыша шесть зубов."
      },
      {
        "pre": "Please put the ",
        "correct": "glasses",
        "wrong": "glasss",
        "post": " on the table.",
        "ru": "Поставь стаканы на стол, пожалуйста."
      },
      {
        "pre": "There are three ",
        "correct": "shelves",
        "wrong": "shelfs",
        "post": " in my kitchen.",
        "ru": "На моей кухне три полки."
      }
    ]
  },
  {
    "n": 67,
    "focus": "Исчисляемые можно посчитать напрямую; неисчисляемые обычно требуют some или единицы измерения: a piece of, a cup of. Не ставь a/an перед неисчисляемым веществом.",
    "examples": [
      {
        "pre": "Can I have ",
        "correct": "a piece of",
        "wrong": "an",
        "post": " advice?",
        "ru": "Можешь дать мне один совет?"
      },
      {
        "pre": "We need two ",
        "correct": "loaves of bread",
        "wrong": "breads of loaf",
        "post": ".",
        "ru": "Нам нужны две буханки хлеба."
      },
      {
        "pre": "There is ",
        "correct": "some",
        "wrong": "a",
        "post": " information on the website.",
        "ru": "На сайте есть информация."
      },
      {
        "pre": "The ",
        "correct": "luggage is",
        "wrong": "luggage are",
        "post": " heavy.",
        "ru": "Багаж тяжёлый."
      }
    ]
  },
  {
    "n": 68,
    "focus": "Различай отдельный предмет и количество вещества: a cake — целый торт, some cake — некоторое количество торта. Значение может меняться от ситуации.",
    "examples": [
      {
        "pre": "I'd like ",
        "correct": "some",
        "wrong": "a",
        "post": " soup, please.",
        "ru": "Мне, пожалуйста, немного супа."
      },
      {
        "pre": "She bought ",
        "correct": "a",
        "wrong": "an",
        "post": " watermelon.",
        "ru": "Она купила один арбуз."
      },
      {
        "pre": "There is ",
        "correct": "some",
        "wrong": "a",
        "post": " cheese in the sandwich.",
        "ru": "В бутерброде немного сыра."
      },
      {
        "pre": "We need ",
        "correct": "some",
        "wrong": "an",
        "post": " eggs for the cake.",
        "ru": "Нам нужно несколько яиц для торта."
      }
    ]
  },
  {
    "n": 69,
    "focus": "A/an вводит один неуточнённый предмет; the обозначает предмет, понятно какой. Повторное упоминание — один из способов сделать предмет определённым.",
    "examples": [
      {
        "pre": "I saw a bird. ",
        "correct": "The",
        "wrong": "A",
        "post": " bird had a red tail.",
        "ru": "Я увидел птицу. У этой птицы был красный хвост."
      },
      {
        "pre": "Could you lend me ",
        "correct": "a",
        "wrong": "an",
        "post": " pen? Any one is fine.",
        "ru": "Можешь одолжить ручку? Подойдёт любая."
      },
      {
        "pre": "I bought a lamp. ",
        "correct": "The",
        "wrong": "An",
        "post": " lamp is on my desk.",
        "ru": "Я купил лампу. Эта лампа стоит на столе."
      },
      {
        "pre": "Where is ",
        "correct": "the",
        "wrong": "a",
        "post": " key to this room?",
        "ru": "Где ключ от этой комнаты?"
      }
    ]
  },
  {
    "n": 70,
    "focus": "The используют с конкретным известным предметом, уникальным объектом и превосходной степенью. У некоторых устойчивых сочетаний свой артикль.",
    "examples": [
      {
        "pre": "Please switch off ",
        "correct": "the",
        "wrong": "an",
        "post": " light in this room.",
        "ru": "Выключи свет в этой комнате, пожалуйста."
      },
      {
        "pre": "",
        "correct": "The",
        "wrong": "An",
        "post": " moon looks bright tonight.",
        "ru": "Сегодня ночью луна яркая."
      },
      {
        "pre": "It's ",
        "correct": "the",
        "wrong": "a",
        "post": " only bus to the airport today.",
        "ru": "Это единственный автобус до аэропорта сегодня."
      },
      {
        "pre": "Who is ",
        "correct": "the",
        "wrong": "an",
        "post": " tallest person in your family?",
        "ru": "Кто самый высокий в твоей семье?"
      }
    ]
  },
  {
    "n": 71,
    "focus": "Go to work/school/bed и go home — устойчивые конструкции без артикля. Go to the cinema — другая модель; the school может обозначать конкретное здание.",
    "examples": [
      {
        "pre": "The children are at ",
        "correct": "school",
        "wrong": "the school to",
        "post": " now.",
        "ru": "Дети сейчас в школе на занятиях."
      },
      {
        "pre": "I went ",
        "correct": "home",
        "wrong": "to home",
        "post": " after lunch.",
        "ru": "После обеда я пошёл домой."
      },
      {
        "pre": "She goes to ",
        "correct": "bed",
        "wrong": "the bed to",
        "post": " at ten.",
        "ru": "Она ложится спать в десять."
      },
      {
        "pre": "We are going to ",
        "correct": "the cinema",
        "wrong": "cinema",
        "post": " tonight.",
        "ru": "Сегодня вечером мы идём в кино."
      }
    ]
  },
  {
    "n": 72,
    "focus": "Общие категории во множественном числе и неисчисляемые понятия обычно без the. The добавляется при конкретизации известной группы.",
    "examples": [
      {
        "pre": "",
        "correct": "Cats",
        "wrong": "The cats",
        "post": " often sleep during the day.",
        "ru": "Кошки вообще часто спят днём."
      },
      {
        "pre": "I enjoy ",
        "correct": "classical music",
        "wrong": "a classical music",
        "post": ".",
        "ru": "Мне нравится классическая музыка."
      },
      {
        "pre": "",
        "correct": "The books",
        "wrong": "Books",
        "post": " on this shelf are mine.",
        "ru": "Книги на этой полке — мои."
      },
      {
        "pre": "He doesn't drink ",
        "correct": "coffee",
        "wrong": "a coffees",
        "post": " in the evening.",
        "ru": "Он не пьёт кофе по вечерам."
      }
    ]
  },
  {
    "n": 73,
    "focus": "Города и большинство стран без the; океаны, реки, группы островов и некоторые названия стран — с the. Проверяй тип географического объекта.",
    "examples": [
      {
        "pre": "We crossed ",
        "correct": "the Thames",
        "wrong": "Thames",
        "post": " by boat.",
        "ru": "Мы пересекли Темзу на лодке."
      },
      {
        "pre": "My cousin lives in ",
        "correct": "Japan",
        "wrong": "the Japan",
        "post": ".",
        "ru": "Мой двоюродный брат живёт в Японии."
      },
      {
        "pre": "She travelled around ",
        "correct": "the United States",
        "wrong": "United States",
        "post": ".",
        "ru": "Она путешествовала по Соединённым Штатам."
      },
      {
        "pre": "They spent a week in ",
        "correct": "the Alps",
        "wrong": "Alps",
        "post": ".",
        "ru": "Они провели неделю в Альпах."
      }
    ]
  },
  {
    "n": 74,
    "focus": "Выбери расстояние и число: this/these — рядом; that/those — дальше. This/that для одного предмета, these/those для нескольких.",
    "examples": [
      {
        "pre": "",
        "correct": "These",
        "wrong": "This",
        "post": " apples here are fresh.",
        "ru": "Эти яблоки здесь свежие."
      },
      {
        "pre": "",
        "correct": "That",
        "wrong": "Those",
        "post": " building over there is a library.",
        "ru": "То здание вдалеке — библиотека."
      },
      {
        "pre": "",
        "correct": "Those",
        "wrong": "That",
        "post": " clouds in the distance look dark.",
        "ru": "Те облака вдалеке выглядят тёмными."
      },
      {
        "pre": "Is ",
        "correct": "this",
        "wrong": "these",
        "post": " your bag here?",
        "ru": "Это твоя сумка здесь?"
      }
    ]
  },
  {
    "n": 75,
    "focus": "One/ones заменяют уже названное исчисляемое существительное: one для одного, ones для нескольких. Не используй ones для неисчисляемого вещества.",
    "examples": [
      {
        "pre": "These socks are too small. Have you got bigger ",
        "correct": "ones",
        "wrong": "one",
        "post": "?",
        "ru": "Эти носки слишком маленькие. Есть побольше?"
      },
      {
        "pre": "I don't want the brown chair. I'd like the white ",
        "correct": "one",
        "wrong": "ones",
        "post": ".",
        "ru": "Я не хочу коричневый стул. Я хотел бы белый."
      },
      {
        "pre": "I lost my pen, so I bought a new ",
        "correct": "one",
        "wrong": "ones",
        "post": ".",
        "ru": "Я потерял ручку, поэтому купил новую."
      },
      {
        "pre": "Which glasses? — The round ",
        "correct": "ones",
        "wrong": "one",
        "post": ".",
        "ru": "Какие очки? — Круглые."
      }
    ]
  },
  {
    "n": 76,
    "focus": "Some часто в утверждениях и предложениях/просьбах, any — в отрицаниях и нейтральных вопросах. Смысл предложения может изменить выбор.",
    "examples": [
      {
        "pre": "Could I have ",
        "correct": "some",
        "wrong": "a",
        "post": " water, please?",
        "ru": "Можно немного воды, пожалуйста?"
      },
      {
        "pre": "We haven't got ",
        "correct": "any",
        "wrong": "some",
        "post": " bread left.",
        "ru": "У нас совсем не осталось хлеба."
      },
      {
        "pre": "I bought ",
        "correct": "some",
        "wrong": "an",
        "post": " oranges yesterday.",
        "ru": "Вчера я купил несколько апельсинов."
      },
      {
        "pre": "Are there ",
        "correct": "any",
        "wrong": "an",
        "post": " free seats?",
        "ru": "Есть ли свободные места?"
      }
    ]
  },
  {
    "n": 77,
    "focus": "No + существительное и not ... any + существительное выражают отсутствие. None заменяет существительное в кратком ответе.",
    "examples": [
      {
        "pre": "There is ",
        "correct": "no",
        "wrong": "none",
        "post": " sugar in the cupboard.",
        "ru": "В шкафу нет сахара."
      },
      {
        "pre": "We don't have ",
        "correct": "any",
        "wrong": "no",
        "post": " spare keys.",
        "ru": "У нас нет запасных ключей."
      },
      {
        "pre": "How much coffee is left? — ",
        "correct": "None",
        "wrong": "No",
        "post": ".",
        "ru": "Сколько кофе осталось? — Нисколько."
      },
      {
        "pre": "There were ",
        "correct": "no",
        "wrong": "none",
        "post": " buses after midnight.",
        "ru": "После полуночи автобусов не было."
      }
    ]
  },
  {
    "n": 78,
    "focus": "Anybody/anything обычно с not; nobody/nothing уже содержат отрицание и требуют утвердительной формы глагола.",
    "examples": [
      {
        "pre": "I didn't hear ",
        "correct": "anything",
        "wrong": "nothing",
        "post": ".",
        "ru": "Я ничего не слышал."
      },
      {
        "pre": "",
        "correct": "Nobody",
        "wrong": "Anybody not",
        "post": " answered the phone.",
        "ru": "Никто не ответил на звонок."
      },
      {
        "pre": "There is ",
        "correct": "nothing",
        "wrong": "not nothing",
        "post": " in my pocket.",
        "ru": "У меня в кармане ничего нет."
      },
      {
        "pre": "We didn't tell ",
        "correct": "anyone",
        "wrong": "no one",
        "post": " about the surprise.",
        "ru": "Мы никому не рассказали о сюрпризе."
      }
    ]
  },
  {
    "n": 79,
    "focus": "Some-/any-/no- выражают неопределённость или отсутствие; -body/-one для людей, -thing для вещей, -where для места. Прилагательное ставится после такого слова.",
    "examples": [
      {
        "pre": "Let's go ",
        "correct": "somewhere",
        "wrong": "somebody",
        "post": " quiet.",
        "ru": "Давай пойдём куда-нибудь в тихое место."
      },
      {
        "pre": "Is there ",
        "correct": "anything",
        "wrong": "anywhere",
        "post": " to eat?",
        "ru": "Есть ли что-нибудь поесть?"
      },
      {
        "pre": "I have ",
        "correct": "something important",
        "wrong": "important something",
        "post": " to tell you.",
        "ru": "У меня есть кое-что важное тебе сказать."
      },
      {
        "pre": "We had ",
        "correct": "nowhere",
        "wrong": "nobody",
        "post": " to stay.",
        "ru": "Нам негде было остановиться."
      }
    ]
  },
  {
    "n": 80,
    "focus": "Every подчёркивает каждый элемент по отдельности и требует единственного числа; all относится к группе или целому периоду.",
    "examples": [
      {
        "pre": "",
        "correct": "Every",
        "wrong": "All",
        "post": " child needs love.",
        "ru": "Каждому ребёнку нужна любовь."
      },
      {
        "pre": "Yesterday she worked ",
        "correct": "all",
        "wrong": "every",
        "post": " day without a break.",
        "ru": "Вчера она работала весь день без перерыва."
      },
      {
        "pre": "Everybody ",
        "correct": "has",
        "wrong": "have",
        "post": " a ticket.",
        "ru": "У каждого есть билет."
      },
      {
        "pre": "",
        "correct": "All",
        "wrong": "Every",
        "post": " these boxes are empty.",
        "ru": "Все эти коробки пусты."
      }
    ]
  },
  {
    "n": 81,
    "focus": "Most/some/all + существительное общего значения; most/some/none of + the/these/my и т.п. перед конкретной группой.",
    "examples": [
      {
        "pre": "",
        "correct": "Most",
        "wrong": "Most of",
        "post": " shops are closed on Sundays.",
        "ru": "Большинство магазинов закрыто по воскресеньям."
      },
      {
        "pre": "",
        "correct": "Some of",
        "wrong": "Some",
        "post": " our guests arrived early.",
        "ru": "Некоторые из наших гостей пришли рано."
      },
      {
        "pre": "",
        "correct": "None of",
        "wrong": "No of",
        "post": " these keys fits the lock.",
        "ru": "Ни один из этих ключей не подходит к замку."
      },
      {
        "pre": "",
        "correct": "All",
        "wrong": "All of the",
        "post": " dogs need exercise.",
        "ru": "Всем собакам нужна физическая активность."
      }
    ]
  },
  {
    "n": 82,
    "focus": "Both — оба, either — любой из двух, neither — ни один из двух. С either/neither + существительное обычно единственное число.",
    "examples": [
      {
        "pre": "",
        "correct": "Both",
        "wrong": "Both of the",
        "post": " my parents work from home.",
        "ru": "Оба моих родителя работают из дома."
      },
      {
        "pre": "You can choose ",
        "correct": "either",
        "wrong": "either of",
        "post": " route.",
        "ru": "Можешь выбрать любой из двух маршрутов."
      },
      {
        "pre": "",
        "correct": "Neither",
        "wrong": "Neither of",
        "post": " of the two answers is right.",
        "ru": "Ни один из двух ответов не верен."
      },
      {
        "pre": "Either tea ",
        "correct": "or",
        "wrong": "nor",
        "post": " coffee is fine.",
        "ru": "Подойдёт либо чай, либо кофе."
      }
    ]
  },
  {
    "n": 83,
    "focus": "Many — с исчисляемым множественным, much — с неисчисляемым; a lot of подходит для обоих. A lot без of может стоять самостоятельно.",
    "examples": [
      {
        "pre": "How ",
        "correct": "many",
        "wrong": "much",
        "post": " people are coming?",
        "ru": "Сколько людей придёт?"
      },
      {
        "pre": "We don't have ",
        "correct": "much",
        "wrong": "many",
        "post": " time.",
        "ru": "У нас мало времени."
      },
      {
        "pre": "She has ",
        "correct": "a lot of",
        "wrong": "a lot",
        "post": " cousins.",
        "ru": "У неё много двоюродных братьев и сестёр."
      },
      {
        "pre": "How ",
        "correct": "much",
        "wrong": "many",
        "post": " sugar do you want?",
        "ru": "Сколько сахара ты хочешь?"
      }
    ]
  },
  {
    "n": 84,
    "focus": "A few/a little — есть некоторое количество; few/little — почти нет, обычно отрицательный оттенок. Few для исчисляемых, little для неисчисляемых.",
    "examples": [
      {
        "pre": "We have ",
        "correct": "a few",
        "wrong": "a little",
        "post": " minutes before the train leaves.",
        "ru": "У нас есть несколько минут до отправления поезда."
      },
      {
        "pre": "Add ",
        "correct": "a little",
        "wrong": "a few",
        "post": " salt to the soup.",
        "ru": "Добавь немного соли в суп."
      },
      {
        "pre": "There is ",
        "correct": "little",
        "wrong": "few",
        "post": " hope of finding the bag now.",
        "ru": "Теперь мало надежды найти сумку."
      },
      {
        "pre": "Only a ",
        "correct": "few",
        "wrong": "little",
        "post": " seats are left.",
        "ru": "Осталось всего несколько мест."
      }
    ]
  },
  {
    "n": 85,
    "focus": "Прилагательное перед существительным или после be/look/feel/smell/sound. Оно не получает окончания множественного числа или -ly.",
    "examples": [
      {
        "pre": "It's a ",
        "correct": "quiet street",
        "wrong": "street quiet",
        "post": ".",
        "ru": "Это тихая улица."
      },
      {
        "pre": "The children look ",
        "correct": "happy",
        "wrong": "happily",
        "post": ".",
        "ru": "Дети выглядят счастливыми."
      },
      {
        "pre": "These are ",
        "correct": "comfortable",
        "wrong": "comfortables",
        "post": " chairs.",
        "ru": "Это удобные стулья."
      },
      {
        "pre": "The flowers smell ",
        "correct": "wonderful",
        "wrong": "wonderfully",
        "post": ".",
        "ru": "Цветы чудесно пахнут."
      }
    ]
  },
  {
    "n": 86,
    "focus": "Наречие описывает, как происходит действие, а прилагательное — какой предмет. Good → well; fast и hard часто без -ly.",
    "examples": [
      {
        "pre": "Please speak ",
        "correct": "slowly",
        "wrong": "slow",
        "post": ".",
        "ru": "Говорите, пожалуйста, медленно."
      },
      {
        "pre": "She sings very ",
        "correct": "well",
        "wrong": "good",
        "post": ".",
        "ru": "Она очень хорошо поёт."
      },
      {
        "pre": "He answered ",
        "correct": "politely",
        "wrong": "polite",
        "post": ".",
        "ru": "Он ответил вежливо."
      },
      {
        "pre": "They worked ",
        "correct": "hard",
        "wrong": "hardly",
        "post": " all day.",
        "ru": "Они усердно работали весь день."
      }
    ]
  },
  {
    "n": 87,
    "focus": "Короткие прилагательные обычно + -er; длинные — more. Не сочетай more и -er. Good/bad имеют особые формы better/worse.",
    "examples": [
      {
        "pre": "This exercise is ",
        "correct": "easier",
        "wrong": "easyer",
        "post": ".",
        "ru": "Это упражнение проще."
      },
      {
        "pre": "The red bag is ",
        "correct": "more practical",
        "wrong": "practicaler",
        "post": ".",
        "ru": "Красная сумка практичнее."
      },
      {
        "pre": "I'm feeling ",
        "correct": "better",
        "wrong": "gooder",
        "post": " today.",
        "ru": "Сегодня я чувствую себя лучше."
      },
      {
        "pre": "Our kitchen is ",
        "correct": "narrower",
        "wrong": "more narrower",
        "post": ".",
        "ru": "Наша кухня уже."
      }
    ]
  },
  {
    "n": 88,
    "focus": "Сравнительная степень + than называет второй объект. Much/a bit перед сравнительной формой уточняют размер разницы.",
    "examples": [
      {
        "pre": "Your suitcase is heavier ",
        "correct": "than",
        "wrong": "then",
        "post": " mine.",
        "ru": "Твой чемодан тяжелее моего."
      },
      {
        "pre": "The bus is ",
        "correct": "cheaper than",
        "wrong": "more cheap than",
        "post": " the train.",
        "ru": "Автобус дешевле поезда."
      },
      {
        "pre": "This sofa is ",
        "correct": "much more comfortable",
        "wrong": "very more comfortable",
        "post": " than the old one.",
        "ru": "Этот диван намного удобнее старого."
      },
      {
        "pre": "She is a bit ",
        "correct": "younger than",
        "wrong": "young than",
        "post": " her brother.",
        "ru": "Она немного младше брата."
      }
    ]
  },
  {
    "n": 89,
    "focus": "As + обычная форма прилагательного + as означает равенство; not as ... as означает, что первый предмет уступает второму.",
    "examples": [
      {
        "pre": "My room isn't as ",
        "correct": "bright as",
        "wrong": "brighter as",
        "post": " yours.",
        "ru": "Моя комната не такая светлая, как твоя."
      },
      {
        "pre": "The second test was ",
        "correct": "as easy as",
        "wrong": "as easier as",
        "post": " the first.",
        "ru": "Второй тест был таким же лёгким, как первый."
      },
      {
        "pre": "The train isn't ",
        "correct": "as fast as",
        "wrong": "as fast than",
        "post": " the plane.",
        "ru": "Поезд не такой быстрый, как самолёт."
      },
      {
        "pre": "This bag is ",
        "correct": "as heavy as",
        "wrong": "as heavier as",
        "post": " that one.",
        "ru": "Эта сумка такая же тяжёлая, как та."
      }
    ]
  },
  {
    "n": 90,
    "focus": "The + -est или the most + прилагательное выделяет один предмет среди группы. Good → best, bad → worst; не смешивай сравнение и превосходную степень.",
    "examples": [
      {
        "pre": "This is ",
        "correct": "the longest",
        "wrong": "the longer",
        "post": " river in the country.",
        "ru": "Это самая длинная река в стране."
      },
      {
        "pre": "That's ",
        "correct": "the most expensive",
        "wrong": "the expensivest",
        "post": " jacket in the shop.",
        "ru": "Это самая дорогая куртка в магазине."
      },
      {
        "pre": "It was ",
        "correct": "the worst",
        "wrong": "the baddest",
        "post": " day of the trip.",
        "ru": "Это был худший день поездки."
      },
      {
        "pre": "Who is ",
        "correct": "the youngest",
        "wrong": "the younger",
        "post": " student in your class?",
        "ru": "Кто самый младший ученик в вашем классе?"
      }
    ]
  },
  {
    "n": 91,
    "focus": "Enough после прилагательного или наречия, перед существительным. Enough ... to + действие обозначает достаточность для цели.",
    "examples": [
      {
        "pre": "The tea is cool ",
        "correct": "enough",
        "wrong": "enough to cool",
        "post": " to drink.",
        "ru": "Чай достаточно остыл, чтобы его пить."
      },
      {
        "pre": "We don't have ",
        "correct": "enough plates",
        "wrong": "plates enough",
        "post": " for everyone.",
        "ru": "У нас недостаточно тарелок для всех."
      },
      {
        "pre": "She isn't ",
        "correct": "tall enough",
        "wrong": "enough tall",
        "post": " to reach the shelf.",
        "ru": "Она недостаточно высокая, чтобы достать до полки."
      },
      {
        "pre": "Is there enough time ",
        "correct": "to walk",
        "wrong": "for walk",
        "post": " to the station?",
        "ru": "Есть достаточно времени, чтобы дойти до станции?"
      }
    ]
  },
  {
    "n": 92,
    "focus": "Too — больше допустимого, а не просто very. Too + adjective/adverb, too much с неисчисляемым и too many с исчисляемым.",
    "examples": [
      {
        "pre": "This bag is ",
        "correct": "too heavy",
        "wrong": "heavy too",
        "post": " to carry.",
        "ru": "Эта сумка слишком тяжёлая, чтобы её нести."
      },
      {
        "pre": "There is ",
        "correct": "too much",
        "wrong": "too many",
        "post": " traffic today.",
        "ru": "Сегодня слишком много машин на дорогах."
      },
      {
        "pre": "We bought ",
        "correct": "too many",
        "wrong": "too much",
        "post": " biscuits.",
        "ru": "Мы купили слишком много печенья."
      },
      {
        "pre": "He spoke ",
        "correct": "too quickly",
        "wrong": "quickly too",
        "post": " for me to understand.",
        "ru": "Он говорил слишком быстро, чтобы я мог понять."
      }
    ]
  },
  {
    "n": 93,
    "focus": "Основной порядок английской фразы: subject + verb + object. Место и время обычно идут после объекта; наречие способа обычно не разрывает глагол и прямой объект.",
    "examples": [
      {
        "pre": "She ",
        "correct": "reads the newspaper",
        "wrong": "reads usually the newspaper",
        "post": " every morning.",
        "ru": "Она читает газету каждое утро."
      },
      {
        "pre": "I ",
        "correct": "left my bag in the car",
        "wrong": "left in the car my bag",
        "post": ".",
        "ru": "Я оставил сумку в машине."
      },
      {
        "pre": "They ",
        "correct": "speak English well",
        "wrong": "speak well English",
        "post": ".",
        "ru": "Они хорошо говорят по-английски."
      },
      {
        "pre": "He ",
        "correct": "opened the door quietly",
        "wrong": "opened quietly the door",
        "post": ".",
        "ru": "Он тихо открыл дверь."
      }
    ]
  },
  {
    "n": 94,
    "focus": "Always/usually/often/never обычно перед смысловым глаголом, после be и между первым помощником и смысловым глаголом.",
    "examples": [
      {
        "pre": "I ",
        "correct": "usually eat",
        "wrong": "usually eats",
        "post": " breakfast at home.",
        "ru": "Обычно я завтракаю дома."
      },
      {
        "pre": "She's ",
        "correct": "always late",
        "wrong": "late always",
        "post": " for class.",
        "ru": "Она всегда опаздывает на занятия."
      },
      {
        "pre": "We have ",
        "correct": "never been",
        "wrong": "never be",
        "post": " to Ireland.",
        "ru": "Мы никогда не были в Ирландии."
      },
      {
        "pre": "He ",
        "correct": "often forgets",
        "wrong": "often forget",
        "post": " his keys.",
        "ru": "Он часто забывает ключи."
      }
    ]
  },
  {
    "n": 95,
    "focus": "Still означает продолжение; yet — ожидаемое событие, чаще в конце вопроса или отрицания; already — уже состоявшееся событие.",
    "examples": [
      {
        "pre": "It's midnight and he's ",
        "correct": "still",
        "wrong": "yet",
        "post": " working.",
        "ru": "Полночь, а он всё ещё работает."
      },
      {
        "pre": "Is dinner ready ",
        "correct": "yet",
        "wrong": "still not",
        "post": "?",
        "ru": "Ужин уже готов?"
      },
      {
        "pre": "I've ",
        "correct": "already",
        "wrong": "yet",
        "post": " seen that film, so let's choose another.",
        "ru": "Я уже видел этот фильм, поэтому давай выберем другой."
      },
      {
        "pre": "We haven't received the order ",
        "correct": "yet",
        "wrong": "already",
        "post": ".",
        "ru": "Мы ещё не получили заказ."
      }
    ]
  },
  {
    "n": 96,
    "focus": "Give/send/show + получатель + предмет или предмет + to + получатель. Если предмет — it/them, обычно используй it/them to + получатель.",
    "examples": [
      {
        "pre": "Please ",
        "correct": "send me the photo",
        "wrong": "send to me the photo",
        "post": ".",
        "ru": "Пришли мне фотографию, пожалуйста."
      },
      {
        "pre": "Give ",
        "correct": "it to her",
        "wrong": "her it to",
        "post": ", please.",
        "ru": "Передай это ей, пожалуйста."
      },
      {
        "pre": "She showed ",
        "correct": "us her ticket",
        "wrong": "to us her ticket",
        "post": ".",
        "ru": "Она показала нам свой билет."
      },
      {
        "pre": "I lent the book ",
        "correct": "to",
        "wrong": "at",
        "post": " my neighbour.",
        "ru": "Я одолжил книгу соседу."
      }
    ]
  },
  {
    "n": 97,
    "focus": "And добавляет, but противопоставляет, or предлагает выбор, because вводит причину, so — следствие. Выбирай союз по смысловой связи.",
    "examples": [
      {
        "pre": "It was raining, ",
        "correct": "so",
        "wrong": "because",
        "post": " we took a taxi.",
        "ru": "Шёл дождь, поэтому мы взяли такси."
      },
      {
        "pre": "I stayed home ",
        "correct": "because",
        "wrong": "so",
        "post": " I was ill.",
        "ru": "Я остался дома, потому что болел."
      },
      {
        "pre": "The room is small, ",
        "correct": "but",
        "wrong": "because",
        "post": " it's comfortable.",
        "ru": "Комната маленькая, но удобная."
      },
      {
        "pre": "Would you like tea ",
        "correct": "or",
        "wrong": "because",
        "post": " coffee?",
        "ru": "Ты хочешь чай или кофе?"
      }
    ]
  },
  {
    "n": 98,
    "focus": "В придаточном времени с будущим смыслом после when обычно Present Simple. В прямом вопросе о будущем will может быть нужен.",
    "examples": [
      {
        "pre": "I'll send you a message when I ",
        "correct": "get",
        "wrong": "will get",
        "post": " home.",
        "ru": "Я напишу тебе, когда доберусь домой."
      },
      {
        "pre": "When the rain ",
        "correct": "stops",
        "wrong": "will stop",
        "post": ", we'll go out.",
        "ru": "Когда дождь прекратится, мы выйдем."
      },
      {
        "pre": "Call me when you ",
        "correct": "finish",
        "wrong": "will finish",
        "post": " work.",
        "ru": "Позвони мне, когда закончишь работу."
      },
      {
        "pre": "When I ",
        "correct": "was",
        "wrong": "were",
        "post": " a child, I had a dog.",
        "ru": "Когда я был ребёнком, у меня была собака."
      }
    ]
  },
  {
    "n": 99,
    "focus": "Для реального будущего условия if + Present Simple, результат часто will + V1 или повелительная форма. If означает «если», а не гарантированное «когда».",
    "examples": [
      {
        "pre": "If the shop ",
        "correct": "is",
        "wrong": "will be",
        "post": " open, I'll buy milk.",
        "ru": "Если магазин открыт, я куплю молоко."
      },
      {
        "pre": "If you find my keys, ",
        "correct": "call",
        "wrong": "will call you",
        "post": " me.",
        "ru": "Если найдёшь мои ключи, позвони мне."
      },
      {
        "pre": "We'll miss the train if we ",
        "correct": "don't leave",
        "wrong": "won't leave",
        "post": " now.",
        "ru": "Мы опоздаем на поезд, если не выйдем сейчас."
      },
      {
        "pre": "If it rains tomorrow, we ",
        "correct": "will stay",
        "wrong": "will stays",
        "post": " at home.",
        "ru": "Если завтра будет дождь, мы останемся дома."
      }
    ]
  },
  {
    "n": 100,
    "focus": "Для воображаемой или маловероятной ситуации if + Past Simple, результат would + V1. Форма past здесь обозначает условность, не прошлое время.",
    "examples": [
      {
        "pre": "If I had a garden, I ",
        "correct": "would grow",
        "wrong": "will grow",
        "post": " vegetables.",
        "ru": "Если бы у меня был сад, я выращивал бы овощи."
      },
      {
        "pre": "If she ",
        "correct": "knew",
        "wrong": "would know",
        "post": " the answer, she'd tell you.",
        "ru": "Если бы она знала ответ, она бы сказала тебе."
      },
      {
        "pre": "I would take a taxi if I ",
        "correct": "had",
        "wrong": "would have",
        "post": " enough money.",
        "ru": "Я бы взял такси, если бы у меня было достаточно денег."
      },
      {
        "pre": "If I were you, I ",
        "correct": "would ask",
        "wrong": "would to ask",
        "post": " for help.",
        "ru": "На твоём месте я бы попросил помощи."
      }
    ]
  },
  {
    "n": 101,
    "focus": "Who/that описывает человека, which/that — предмет. Если относительное местоимение — подлежащее второй части, его нельзя просто убрать.",
    "examples": [
      {
        "pre": "I know a woman ",
        "correct": "who",
        "wrong": "which",
        "post": " makes beautiful pots.",
        "ru": "Я знаю женщину, которая делает красивые горшки."
      },
      {
        "pre": "This is a tool ",
        "correct": "which",
        "wrong": "who",
        "post": " cuts glass.",
        "ru": "Это инструмент, который режет стекло."
      },
      {
        "pre": "He's the man ",
        "correct": "who lives",
        "wrong": "who he lives",
        "post": " next door.",
        "ru": "Он тот мужчина, который живёт по соседству."
      },
      {
        "pre": "A mechanic is someone ",
        "correct": "who repairs",
        "wrong": "which repairs",
        "post": " cars.",
        "ru": "Механик — человек, который ремонтирует машины."
      }
    ]
  },
  {
    "n": 102,
    "focus": "Если who/which/that было объектом, его можно опустить. Не повторяй объект местоимением внутри относительной части; предлог часто остаётся в конце.",
    "examples": [
      {
        "pre": "The coat I ",
        "correct": "bought",
        "wrong": "bought it",
        "post": " yesterday is too big.",
        "ru": "Пальто, которое я купил вчера, слишком большое."
      },
      {
        "pre": "That's the hotel we stayed ",
        "correct": "at",
        "wrong": "at it",
        "post": " last year.",
        "ru": "Это гостиница, в которой мы останавливались в прошлом году."
      },
      {
        "pre": "The people we ",
        "correct": "met",
        "wrong": "met them",
        "post": " were very friendly.",
        "ru": "Люди, с которыми мы познакомились, были очень дружелюбны."
      },
      {
        "pre": "The film she ",
        "correct": "recommended",
        "wrong": "recommended it",
        "post": " was funny.",
        "ru": "Фильм, который она порекомендовала, был смешным."
      }
    ]
  },
  {
    "n": 103,
    "focus": "At — точное время, on — день и дата, in — месяц, год, сезон или часть дня. Без предлога: next week, last Monday, every day.",
    "examples": [
      {
        "pre": "The train leaves ",
        "correct": "at",
        "wrong": "on",
        "post": " half past seven.",
        "ru": "Поезд отправляется в половине восьмого."
      },
      {
        "pre": "My appointment is ",
        "correct": "on",
        "wrong": "in",
        "post": " 12 May.",
        "ru": "Моя встреча 12 мая."
      },
      {
        "pre": "We usually go skiing ",
        "correct": "in",
        "wrong": "on",
        "post": " winter.",
        "ru": "Мы обычно катаемся на лыжах зимой."
      },
      {
        "pre": "I woke up ",
        "correct": "at",
        "wrong": "in",
        "post": " midnight.",
        "ru": "Я проснулся в полночь."
      }
    ]
  },
  {
    "n": 104,
    "focus": "From ... to обозначает границы; until — до указанного конца; since — с начала до настоящего; for — длительность.",
    "examples": [
      {
        "pre": "The shop is open from eight ",
        "correct": "to",
        "wrong": "until to",
        "post": " six.",
        "ru": "Магазин открыт с восьми до шести."
      },
      {
        "pre": "I'll wait here ",
        "correct": "until",
        "wrong": "since",
        "post": " you come back.",
        "ru": "Я подожду здесь, пока ты не вернёшься."
      },
      {
        "pre": "She has worked here ",
        "correct": "since",
        "wrong": "for",
        "post": " June.",
        "ru": "Она работает здесь с июня."
      },
      {
        "pre": "We stayed in Rome ",
        "correct": "for",
        "wrong": "since",
        "post": " three nights.",
        "ru": "Мы пробыли в Риме три ночи."
      }
    ]
  },
  {
    "n": 105,
    "focus": "Before/after отвечают на «до/после»; during + существительное, while + предложение. Перед/после действия без подлежащего возможна -ing.",
    "examples": [
      {
        "pre": "Please turn off your phone ",
        "correct": "during",
        "wrong": "while",
        "post": " the concert.",
        "ru": "Пожалуйста, выключите телефон во время концерта."
      },
      {
        "pre": "I listened to music ",
        "correct": "while",
        "wrong": "during",
        "post": " I was cooking.",
        "ru": "Я слушал музыку, пока готовил."
      },
      {
        "pre": "Wash your hands before ",
        "correct": "eating",
        "wrong": "eat",
        "post": ".",
        "ru": "Мой руки перед едой."
      },
      {
        "pre": "After ",
        "correct": "leaving",
        "wrong": "left",
        "post": " the office, I went home.",
        "ru": "Уйдя из офиса, я пошёл домой."
      }
    ]
  },
  {
    "n": 106,
    "focus": "In — внутри пространства; on — на поверхности; at — точка, адрес или место действия. Русский предлог не всегда соответствует английскому.",
    "examples": [
      {
        "pre": "There is a sticker ",
        "correct": "on",
        "wrong": "in",
        "post": " the fridge door.",
        "ru": "На дверце холодильника наклейка."
      },
      {
        "pre": "The milk is ",
        "correct": "in",
        "wrong": "on",
        "post": " the fridge.",
        "ru": "Молоко в холодильнике."
      },
      {
        "pre": "Meet me ",
        "correct": "at",
        "wrong": "to",
        "post": " the entrance to the museum.",
        "ru": "Встреть меня у входа в музей."
      },
      {
        "pre": "There are flowers ",
        "correct": "in",
        "wrong": "on",
        "post": " the vase.",
        "ru": "В вазе стоят цветы."
      }
    ]
  },
  {
    "n": 107,
    "focus": "Запоминай устойчивые сочетания: at work/school, in bed, on a train/bus, in a car. Учитывай разницу между местом и транспортом.",
    "examples": [
      {
        "pre": "She is ",
        "correct": "in",
        "wrong": "on",
        "post": " bed with a cold.",
        "ru": "Она лежит в постели с простудой."
      },
      {
        "pre": "We were ",
        "correct": "on",
        "wrong": "to",
        "post": " the bus when it started raining.",
        "ru": "Мы были в автобусе, когда пошёл дождь."
      },
      {
        "pre": "Dad is still ",
        "correct": "at",
        "wrong": "to",
        "post": " work.",
        "ru": "Папа всё ещё на работе."
      },
      {
        "pre": "My wallet is ",
        "correct": "in",
        "wrong": "at",
        "post": " the pocket of my coat.",
        "ru": "Мой кошелёк в кармане пальто."
      }
    ]
  },
  {
    "n": 108,
    "focus": "To показывает направление; in/at — положение. Arrive in + город/страна, arrive at + меньшая точка; go/get home без to.",
    "examples": [
      {
        "pre": "We're going ",
        "correct": "to",
        "wrong": "at",
        "post": " the airport.",
        "ru": "Мы едем в аэропорт."
      },
      {
        "pre": "She arrived ",
        "correct": "in",
        "wrong": "to",
        "post": " Madrid last night.",
        "ru": "Она приехала в Мадрид вчера вечером."
      },
      {
        "pre": "I got ",
        "correct": "home",
        "wrong": "to home",
        "post": " at midnight.",
        "ru": "Я добрался домой в полночь."
      },
      {
        "pre": "We arrived ",
        "correct": "at",
        "wrong": "to",
        "post": " the hotel before dinner.",
        "ru": "Мы приехали в гостиницу до ужина."
      }
    ]
  },
  {
    "n": 109,
    "focus": "Опиши положение относительно ориентира: under, behind, in front of, opposite, next to, between. Для правильного ответа важен пространственный смысл.",
    "examples": [
      {
        "pre": "The shoes are ",
        "correct": "under",
        "wrong": "on",
        "post": " the bed.",
        "ru": "Туфли под кроватью."
      },
      {
        "pre": "The tree is ",
        "correct": "behind",
        "wrong": "behind of",
        "post": " the house.",
        "ru": "Дерево позади дома."
      },
      {
        "pre": "The bakery is ",
        "correct": "opposite",
        "wrong": "under",
        "post": " the station.",
        "ru": "Пекарня напротив станции."
      },
      {
        "pre": "The lamp is ",
        "correct": "between",
        "wrong": "between of",
        "post": " the two armchairs.",
        "ru": "Лампа между двумя креслами."
      }
    ]
  },
  {
    "n": 110,
    "focus": "Эти предлоги описывают движение: across — с одной стороны на другую, through — сквозь пространство, into/out of — внутрь/наружу, over — над препятствием.",
    "examples": [
      {
        "pre": "We walked ",
        "correct": "across",
        "wrong": "across of",
        "post": " the bridge.",
        "ru": "Мы перешли мост."
      },
      {
        "pre": "The cat jumped ",
        "correct": "onto",
        "wrong": "out of",
        "post": " the chair.",
        "ru": "Кот запрыгнул на стул."
      },
      {
        "pre": "She took the keys ",
        "correct": "out of",
        "wrong": "into",
        "post": " her pocket.",
        "ru": "Она достала ключи из кармана."
      },
      {
        "pre": "The children ran ",
        "correct": "through",
        "wrong": "through of",
        "post": " the tunnel.",
        "ru": "Дети пробежали через туннель."
      }
    ]
  },
  {
    "n": 111,
    "focus": "Устойчивые предлоги зависят от выражения: by bus — способ, with a pen — инструмент, on holiday, about a topic. Не переводи предлоги отдельно.",
    "examples": [
      {
        "pre": "We travelled ",
        "correct": "by",
        "wrong": "with",
        "post": " plane.",
        "ru": "Мы путешествовали на самолёте."
      },
      {
        "pre": "She wrote the note ",
        "correct": "with",
        "wrong": "by",
        "post": " a pencil.",
        "ru": "Она написала записку карандашом."
      },
      {
        "pre": "They are ",
        "correct": "on",
        "wrong": "at to",
        "post": " holiday this week.",
        "ru": "На этой неделе они в отпуске."
      },
      {
        "pre": "We talked ",
        "correct": "about",
        "wrong": "about of",
        "post": " the film.",
        "ru": "Мы поговорили о фильме."
      }
    ]
  },
  {
    "n": 112,
    "focus": "Прилагательное или выражение требует своего предлога; после предлога глагол обычно имеет -ing. Учить лучше сочетанием: good at, afraid of, interested in.",
    "examples": [
      {
        "pre": "I'm interested ",
        "correct": "in",
        "wrong": "on",
        "post": " learning English.",
        "ru": "Я интересуюсь изучением английского."
      },
      {
        "pre": "She's afraid ",
        "correct": "of",
        "wrong": "from",
        "post": " spiders.",
        "ru": "Она боится пауков."
      },
      {
        "pre": "Thank you for ",
        "correct": "helping",
        "wrong": "to help",
        "post": " me.",
        "ru": "Спасибо, что помог мне."
      },
      {
        "pre": "He's good ",
        "correct": "at",
        "wrong": "in",
        "post": " solving problems.",
        "ru": "Он хорошо решает задачи."
      }
    ]
  },
  {
    "n": 113,
    "focus": "У многих глаголов свой предлог: listen to, wait for, look at/for, depend on. Значение меняется с предлогом.",
    "examples": [
      {
        "pre": "I'm waiting ",
        "correct": "for",
        "wrong": "to",
        "post": " the taxi.",
        "ru": "Я жду такси."
      },
      {
        "pre": "Please listen ",
        "correct": "to",
        "wrong": "at",
        "post": " me.",
        "ru": "Пожалуйста, послушай меня."
      },
      {
        "pre": "We're looking ",
        "correct": "for",
        "wrong": "at",
        "post": " our lost dog.",
        "ru": "Мы ищем нашу пропавшую собаку."
      },
      {
        "pre": "It depends ",
        "correct": "on",
        "wrong": "from",
        "post": " the weather.",
        "ru": "Это зависит от погоды."
      }
    ]
  },
  {
    "n": 114,
    "focus": "Частица меняет значение фразового глагола: get up, go out, come back, sit down. Не все сочетания допускают объект.",
    "examples": [
      {
        "pre": "Please sit ",
        "correct": "down",
        "wrong": "it down",
        "post": ".",
        "ru": "Пожалуйста, садись."
      },
      {
        "pre": "What time did the plane take ",
        "correct": "off",
        "wrong": "off to",
        "post": "?",
        "ru": "Во сколько взлетел самолёт?"
      },
      {
        "pre": "I need to get ",
        "correct": "up",
        "wrong": "it up",
        "post": " early tomorrow.",
        "ru": "Мне завтра нужно рано встать."
      },
      {
        "pre": "She came ",
        "correct": "back",
        "wrong": "back to",
        "post": " at midnight.",
        "ru": "Она вернулась в полночь."
      }
    ]
  },
  {
    "n": 115,
    "focus": "У разделяемых фразовых глаголов существительное часто возможно до или после частицы; местоимение it/them обязательно перед частицей.",
    "examples": [
      {
        "pre": "The light is on. Please turn ",
        "correct": "it off",
        "wrong": "off it",
        "post": ".",
        "ru": "Свет включён. Пожалуйста, выключи его."
      },
      {
        "pre": "These shoes are dirty. Take ",
        "correct": "them off",
        "wrong": "off them",
        "post": ".",
        "ru": "Эти туфли грязные. Сними их."
      },
      {
        "pre": "The keys are on the floor. Pick ",
        "correct": "them up",
        "wrong": "up them",
        "post": ".",
        "ru": "Ключи на полу. Подними их."
      },
      {
        "pre": "Your pen fell on the floor. Pick ",
        "correct": "it up",
        "wrong": "up it",
        "post": ", please.",
        "ru": "Твоя ручка упала на пол. Подними её, пожалуйста."
      }
    ]
  }
];
