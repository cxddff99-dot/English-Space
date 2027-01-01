(()=>{
// Each parallel text has explicit target units, a comprehension check and a writing task.
const lessons=[
['A1','Знакомство',[],'I am Anna. I am from London. I am a student. I am at home. My brother is at school.',
'Я Анна. Я из Лондона. Я студентка. Я дома. Мой брат в школе.','Где Анна?','Дома|В школе|В парке','Представься в трёх фразах. Напиши своё имя, откуда ты и где ты сейчас.','10–20','student=студент, студентка|at home=дома'],
['A1.1','В студии',[1,2],'I am Max. I am an artist. I am in Rome. The studio is small. The windows are big. It is warm here. Is the studio quiet? Yes, it is.',
'Я Макс. Я художник. Я в Риме. Студия маленькая. Окна большие. Здесь тепло. В студии тихо? Да.','Какие окна в студии?','Большие|Маленькие|Узкие','Напиши знакомому о своей комнате. Опиши её двумя прилагательными и задай вопрос с is или are.','20–30','quiet=тихий|warm=тёплый|window=окно'],
['A1.1','Рабочее утро',[5,6,7,94],'I usually start work at nine. I draw houses and parks. My friend Ben works at home. He often calls me in the morning. We talk about our projects. We do not work on Sundays. Do you work on Sundays?',
'Я обычно начинаю работу в девять. Я рисую дома и парки. Мой друг Бен работает дома. Он часто звонит мне утром. Мы обсуждаем наши проекты. По воскресеньям мы не работаем. Ты работаешь по воскресеньям?','Когда друзья не работают?','В воскресенье|В среду|В субботу','Расскажи о рабочем утре. Что ты обычно делаешь и чего не делаешь? Задай другу вопрос с Do you.','25–40','draw=рисовать|often=часто|call=звонить'],
['A1.2','Воскресенье у моря',[3,4,5,8],'We usually spend Sundays at home, but today we are at the beach. My sister is taking photos of the boats. Dad is reading a book under a tree. I am sitting on the sand and drawing a little house. What is Mum doing? She is swimming in the sea.',
'Обычно мы проводим воскресенья дома, но сегодня мы на пляже. Сестра фотографирует лодки. Папа читает книгу под деревом. Я сижу на песке и рисую маленький дом. Что делает мама? Она плавает в море.','Кто фотографирует лодки?','Сестра|Мама|Рассказчик','Напиши другу с пляжа. Сравни обычное воскресенье с сегодняшним и расскажи, чем сейчас заняты два человека.','30–50','beach=пляж|boat=лодка|sand=песок'],
['A1.2','Пикник',[37,67,68,76,83],'There is a small shop near our house. We need some bread and cheese for a picnic. There are a lot of apples in the kitchen, but there is no water. How many bottles do we need? Two bottles are enough for us. My brother wants some orange juice too. I put it on the shopping list.',
'Рядом с нашим домом есть маленький магазин. Нам нужны хлеб и сыр для пикника. На кухне много яблок, но воды нет. Сколько бутылок нам нужно? Нам хватит двух бутылок. Мой брат ещё хочет апельсинового сока. Я добавляю его в список покупок.','Что уже есть на кухне?','Яблоки|Вода|Сок','Напиши соседу список покупок для пикника в виде сообщения. Объясни, что уже есть дома, и спроси о количестве.','30–50','bottle=бутылка|enough=достаточно|shopping list=список покупок'],
['A1.3','Письмо из Бата',[10,11,12,24],'Dear Sam, last Saturday I visited my cousin in Bath. We walked through the old town and stopped at a little café near the river. I had a sandwich and my cousin had some soup. We wanted to visit the museum, but it was closed. We did not go home. We took a boat trip instead. It was cold on the water, but the views were beautiful. How was your weekend? Did you go anywhere? Write soon! Love, Kate',
'Дорогой Сэм, в прошлую субботу я навестила двоюродную сестру в Бате. Мы прогулялись по старому городу и остановились в маленьком кафе у реки. Я съела сэндвич, а сестра — суп. Мы хотели посетить музей, но он был закрыт. Мы не пошли домой. Вместо этого мы покатались на лодке. На воде было холодно, но виды были прекрасными. Как прошли выходные? Ты куда-нибудь ездил? Напиши поскорее! С любовью, Кейт','Почему Кейт с сестрой не попали в музей?','Он был закрыт|Не было билетов|Они опоздали на лодку','Ответь Кейт письмом. Где ты был в выходные, с кем и что делал? Добавь отрицание и вопрос в Past Simple.','40–60','closed=закрытый|instead=вместо этого|view=вид'],
['A2.1','Две квартиры',[87,88,89,90],'My sister and I are looking for a new flat. Yesterday we visited two places in the same street. The first flat was brighter than the second one because it had bigger windows. Its kitchen was small, but there was enough space for a table by the window. The second flat was not as expensive as the first one. It also had a little garden behind the building. My sister liked the garden best. I liked the quiet room at the back. It was the smallest room in the flat, but it was perfect for my desk. In the end we chose the second flat. Now we need two chairs and a lamp for my new office.',
'Мы с сестрой ищем новую квартиру. Вчера мы посмотрели два варианта на одной улице. В первой квартире было светлее, чем во второй, потому что окна были больше. Кухня была маленькой, но у окна хватало места для стола. Вторая квартира стоила дешевле первой. За домом у неё был ещё и небольшой сад. Сестре больше всего понравился сад. Мне понравилась тихая комната в дальней части квартиры. Она была самой маленькой, но идеально подходила для моего письменного стола. В итоге мы выбрали вторую квартиру. Теперь нам нужны два стула и лампа для моего нового кабинета.','Какое преимущество было у первой квартиры?','Больше света|Свой сад|Более низкая цена','Сравни две квартиры для друга. Опиши стоимость, размеры и расположение. Объясни выбор, используя than и not as … as.','50–80','bright=светлый|flat=квартира|choose=выбирать'],
['A2.2','Первый заказ',[15,16,17,19,20],'I have worked in a small design studio for six months. I have already helped with three projects, but this week I have got my first project of my own. A family wants a reading room in their old house. On Monday I visited them and took photos. The room was dark because a tall cupboard stood in front of the window. We moved it to another wall and the room immediately looked bigger. Yesterday I drew two plans. I have just sent both plans to the family. They have not chosen one yet. I am a little nervous, but I am happy with my work. Have you ever designed a room for someone else? What did you do first?',
'Я работаю в маленькой дизайн-студии уже полгода. Я помогал с тремя проектами, а на этой неделе получил первый собственный заказ. Семья хочет устроить читальню в своём старом доме. В понедельник я побывал у них и сделал фотографии. В комнате было темно, потому что перед окном стоял высокий шкаф. Мы передвинули его к другой стене, и комната сразу стала казаться больше. Вчера я нарисовал два плана. Я только что отправил оба плана семье. Они ещё не выбрали вариант. Я немного волнуюсь, но доволен своей работой. Ты когда-нибудь проектировал комнату для кого-то другого? С чего ты начал?','Чего семья ещё не сделала?','Не выбрала план|Не показала комнату|Не передвинула шкаф','Напиши коллеге о своём опыте. Скажи, как давно ты работаешь, что уже сделал и что произошло вчера. Задай вопрос с Have you ever.','70–100','cupboard=шкаф|own=собственный|wall=стена'],
['A2.3','День в городе',[97,98,99,32],'Hi Jo, I am so happy that you are coming to visit us on Saturday. When you arrive at the station, look for a small café opposite the main entrance. I will meet you there at ten. If your train is late, send me a message. We have two plans for the afternoon. If the weather is good, we will walk along the river and have lunch in the park. You should bring comfortable shoes because the path is quite long. If it rains, we can visit the new photography exhibition instead. The tickets are cheap and there is a nice restaurant upstairs. My brother works there on Saturdays. When he finishes work, we can all go to the old cinema together. There is a film about a young architect who builds houses in the mountains. Do you like the sound of that? Let me know which plan you prefer. See you soon, Mia',
'Привет, Джо, очень рада, что ты приедешь к нам в субботу. Когда приедешь на вокзал, найди маленькое кафе напротив главного входа. Я встречу тебя там в десять. Если поезд опоздает, напиши мне. У нас два плана на вторую половину дня. Если погода будет хорошей, мы прогуляемся вдоль реки и пообедаем в парке. Возьми удобную обувь, потому что путь довольно долгий. Если пойдёт дождь, вместо прогулки можно посетить новую фотовыставку. Билеты дешёвые, а наверху есть хороший ресторан. Мой брат работает там по субботам. Когда он закончит работу, мы можем все вместе пойти в старый кинотеатр. Там показывают фильм о молодом архитекторе, который строит дома в горах. Как тебе идея? Напиши, какой план тебе больше нравится. До скорой встречи, Миа','Что Миа предлагает на случай дождя?','Фотовыставку|Обед в парке|Прогулку по набережной','Пригласи друга в свой город. Договорись о встрече, предложи планы на хорошую и плохую погоду, дай совет и задай вопрос. Используй if, when и should.','100–120','entrance=вход|path=тропа|exhibition=выставка']
]
const baseCount=lessons.length
const texts24=[
 [
  "I am Mia. I am at home. Are you at home?",
  "Я Мия. Я дома. Ты дома?",
  "Где Мия?",
  "Дома",
  "В школе",
  "Представься и спроси друга, дома ли он.",
  "home=дом"
 ],
 [
  "This is my bag. These are my books. That is your pen.",
  "Это моя сумка. Это мои книги. А то твоя ручка.",
  "Что принадлежит собеседнику?",
  "Ручка",
  "Книги",
  "Покажи свои вещи и вещи друга с this и these.",
  "bag=сумка"
 ],
 [
  "This is Sam’s bike. It is old. Its wheels are new.",
  "Это велосипед Сэма. Он старый. Колёса у него новые.",
  "Что новое?",
  "Колёса",
  "Велосипед",
  "Опиши две вещи своего брата или друга.",
  "wheel=колесо"
 ],
 [
  "Leo works at a café. He likes tea. He does not drink coffee.",
  "Лео работает в кафе. Он любит чай. Он не пьёт кофе.",
  "Что любит Лео?",
  "Чай",
  "Кофе",
  "Расскажи о привычках друга и задай вопрос с does.",
  "drink=пить"
 ],
 [
  "We usually have lunch at noon. On Fridays we eat outside. We always have tea after lunch.",
  "Обычно мы обедаем в полдень. По пятницам мы едим на улице. После обеда мы всегда пьём чай.",
  "Когда обед на улице?",
  "По пятницам",
  "Каждый день",
  "Опиши свой распорядок со временем и наречиями частоты.",
  "noon=полдень"
 ],
 [
  "Ben can swim. I cannot swim. Please help me, Ben!",
  "Бен умеет плавать. Я не умею плавать. Пожалуйста, помоги мне, Бен!",
  "Кто умеет плавать?",
  "Бен",
  "Рассказчик",
  "Расскажи, что умеешь, и попроси друга помочь тебе.",
  "swim=плавать"
 ],
 [
  "There is a bridge behind our house. There are two boats under it. It is cold outside.",
  "За нашим домом есть мост. Под ним две лодки. На улице холодно.",
  "Где лодки?",
  "Под мостом",
  "На мосту",
  "Опиши вид из окна с there is и there are.",
  "bridge=мост"
 ],
 [
  "I usually walk to work. Today it is raining. I am waiting for the bus.",
  "Обычно я хожу на работу пешком. Сегодня идёт дождь. Я жду автобус.",
  "Как рассказчик обычно добирается до работы?",
  "Пешком",
  "На автобусе",
  "Сравни обычный день с сегодняшним.",
  "wait=ждать"
 ],
 [
  "Which coat do you like? I like the red coat because it is warm. It is nice but expensive.",
  "Какое пальто тебе нравится? Мне нравится красное пальто, потому что оно тёплое. Оно красивое, но дорогое.",
  "Что мешает покупке?",
  "Цена",
  "Цвет",
  "Задай вопрос о выборе и объясни свой ответ с because и but.",
  "coat=пальто"
 ],
 [
  "We have some rice. We do not have any milk. How many eggs do we need?",
  "У нас есть рис. У нас нет молока. Сколько яиц нам нужно?",
  "Чего нет дома?",
  "Молока",
  "Риса",
  "Напиши сообщение о продуктах и спроси о количестве.",
  "rice=рис"
 ],
 [
  "I would like a sandwich. The sandwich with cheese looks good. Would you like a drink too?",
  "Я хочу сэндвич. Сэндвич с сыром выглядит аппетитно. Тебе ещё что-нибудь попить?",
  "Что в сэндвиче?",
  "Сыр",
  "Рыба",
  "Составь диалог в кафе с заказом и предложением напитка.",
  "cheese=сыр"
 ],
 [
  "Yesterday we went to the lake. The water was cold. We did not swim. We played cards instead.",
  "Вчера мы поехали к озеру. Вода была холодной. Мы не купались. Вместо этого мы играли в карты.",
  "Почему не купались?",
  "Холодная вода",
  "Не было времени",
  "Напиши другу про вчерашний день и спроси про его выходные.",
  "lake=озеро"
 ],
 [
  "I am meeting Jo on Friday. We are going to plan our trip. We are taking the train on Sunday.",
  "Я встречаюсь с Джо в пятницу. Мы собираемся спланировать поездку. В воскресенье мы едем на поезде.",
  "Когда встреча?",
  "В пятницу",
  "В воскресенье",
  "Опиши договорённость и намерение с going to.",
  "trip=поездка"
 ],
 [
  "The phone is ringing. I will answer it. Shall we call Tom later?",
  "Телефон звонит. Я отвечу. Позвоним Тому позже?",
  "Что сделает рассказчик сейчас?",
  "Ответит",
  "Позвонит Тому",
  "Предложи помощь с will и совместное действие с shall.",
  "later=позже"
 ],
 [
  "Whose keys are these? The small ones are mine. The big ones are hers.",
  "Чьи это ключи? Маленькие мои. Большие её.",
  "Какие ключи у рассказчика?",
  "Маленькие",
  "Большие",
  "Уточни, кому принадлежат вещи, используя mine и ones.",
  "key=ключ"
 ],
 [
  "I love music. I go to work early. After work I often go to the cinema. The cinema is near my flat.",
  "Я люблю музыку. Я рано иду на работу. После работы я часто хожу в кино. Кинотеатр рядом с моей квартирой.",
  "Что рядом с квартирой?",
  "Кинотеатр",
  "Работа",
  "Опиши дорогу на работу и вечерний досуг. Проверь артикли.",
  "early=рано"
 ],
 [
  "We met at the station. We went for a walk in the park. Then we had lunch at a café near the river.",
  "Мы встретились на вокзале. Мы пошли гулять в парк. Затем мы пообедали в кафе у реки.",
  "Где была встреча?",
  "На вокзале",
  "В кафе",
  "Опиши маршрут прогулки с go и have.",
  "station=вокзал"
 ],
 [
  "The bus is cheaper than the train. It is not as fast as the train. The plane is the fastest, but I prefer the train.",
  "Автобус дешевле поезда. Он не такой быстрый, как поезд. Самолёт самый быстрый, но я предпочитаю поезд.",
  "Что быстрее всего?",
  "Самолёт",
  "Поезд",
  "Сравни три способа добраться до города.",
  "cheap=дешёвый"
 ],
 [
  "We arrived too late. There were only a few seats left. Luckily we found enough seats for everyone.",
  "Мы приехали слишком поздно. Оставалось всего несколько мест. К счастью, мы нашли достаточно мест для всех.",
  "Всем хватило мест?",
  "Да",
  "Нет",
  "Опиши неудачную поездку с too, enough и a few.",
  "seat=место"
 ],
 [
  "I was cooking when the lights went out. My sister was reading while I was making dinner. After a minute the lights came back on.",
  "Я готовил, когда погас свет. Сестра читала, пока я готовил ужин. Через минуту свет снова включился.",
  "Кто читал?",
  "Сестра",
  "Рассказчик",
  "Расскажи, что происходило в момент неожиданного события.",
  "light=свет"
 ],
 [
  "I have just moved into a new flat. I have already painted the kitchen. I have not bought a table yet.",
  "Я только что переехал в новую квартиру. Я уже покрасил кухню. Стол я ещё не купил.",
  "Чего пока нет?",
  "Стола",
  "Кухни",
  "Сообщи о переезде с just, already и yet.",
  "paint=красить"
 ],
 [
  "Have you ever been to Spain? I went there three years ago. My cousin has lived in Madrid since 2020.",
  "Ты когда-нибудь был в Испании? Я ездил туда три года назад. Моя двоюродная сестра живёт в Мадриде с 2020 года.",
  "Кто живёт в Мадриде?",
  "Сестра рассказчика",
  "Рассказчик",
  "Спроси об опыте и расскажи о конкретной поездке.",
  "ever=когда-либо"
 ],
 [
  "There was a market here in May. There has been a garden here since June. We still visit it every week.",
  "В мае здесь был рынок. С июня здесь сад. Мы по-прежнему бываем там каждую неделю.",
  "Что здесь сейчас?",
  "Сад",
  "Рынок",
  "Сравни улицу раньше и сейчас с since и still.",
  "market=рынок"
 ],
 [
  "Who called you? It was my aunt. Who did she invite? She invited us to dinner. How long does it take to get there?",
  "Кто тебе звонил? Моя тётя. Кого она пригласила? Она пригласила нас на ужин. Сколько времени занимает дорога туда?",
  "Кто позвонил?",
  "Тётя",
  "Дядя",
  "Составь диалог с вопросами к подлежащему и дополнению.",
  "invite=приглашать"
 ],
 [
  "I need the map, but Paul does not. He knows the town and I do not. Please give it to me.",
  "Мне нужна карта, а Полу нет. Он знает город, а я нет. Дай её мне, пожалуйста.",
  "Кому нужна карта?",
  "Рассказчику",
  "Полу",
  "Попроси передать вещь и сопоставь две привычки с do и don’t.",
  "map=карта"
 ],
 [
  "It might snow tonight. We have to leave early tomorrow. You should take a warm coat. You must not park outside the gate.",
  "Сегодня ночью может пойти снег. Завтра нам нужно выехать рано. Тебе стоит взять тёплое пальто. Перед воротами нельзя парковаться.",
  "Что запрещено?",
  "Парковаться у ворот",
  "Выезжать рано",
  "Напиши гостю совет, запрет и предположение о погоде.",
  "gate=ворота"
 ],
 [
  "I usually work at home. Today I am working in the library. I have worked here before and I can work here again.",
  "Обычно я работаю дома. Сегодня я работаю в библиотеке. Я работал здесь раньше и могу поработать здесь снова.",
  "Где рассказчик сегодня?",
  "В библиотеке",
  "Дома",
  "Используй один глагол после can, be и have в разных формах.",
  "library=библиотека"
 ],
 [
  "I enjoy drawing buildings. I went to the park to sketch a bridge. My teacher wants me to draw it again in winter.",
  "Мне нравится рисовать здания. Я пошёл в парк, чтобы набросать мост. Учитель хочет, чтобы я нарисовал его снова зимой.",
  "Зачем рассказчик пошёл в парк?",
  "Нарисовать мост",
  "Встретить учителя",
  "Расскажи об увлечении с enjoy и объясни цель поездки.",
  "sketch=делать набросок"
 ],
 [
  "I got home late and made dinner. Then I did the washing-up and listened to a podcast. It was about buildings in Japan.",
  "Я поздно пришёл домой и приготовил ужин. Потом я помыл посуду и послушал подкаст. Он был о зданиях в Японии.",
  "О чём подкаст?",
  "Об архитектуре",
  "О еде",
  "Опиши вечер с get, make, do и listen to.",
  "washing-up=мытьё посуды"
 ],
 [
  "Someone left a bag on the train. Nobody knew the owner. I took it to the station office myself.",
  "Кто-то оставил сумку в поезде. Никто не знал владельца. Я сам отнёс её в бюро на вокзале.",
  "Кто знал владельца?",
  "Никто",
  "Рассказчик",
  "Расскажи о находке с someone, nobody и myself.",
  "owner=владелец"
 ],
 [
  "Both rooms have windows. Neither room has a balcony. Most guests prefer the room on the left because it gets more sun.",
  "В обеих комнатах есть окна. Ни в одной нет балкона. Большинство гостей предпочитают комнату слева, потому что там больше солнца.",
  "Где есть балкон?",
  "Нигде",
  "Слева",
  "Сравни две гостиницы с both, neither и most.",
  "guest=гость"
 ],
 [
  "We walked through the forest and over a bridge. I was afraid of falling. My friend is good at finding safe paths.",
  "Мы прошли через лес и по мосту. Я боялся упасть. Мой друг хорошо находит безопасные тропы.",
  "Чего боялся рассказчик?",
  "Упасть",
  "Заблудиться",
  "Опиши поход с направлениями и конструкцией good at.",
  "forest=лес"
 ],
 [
  "I put on my boots and went out. A little dog ran away from the gate. I picked it up and took it home.",
  "Я надел ботинки и вышел. Маленькая собака отбежала от ворот. Я поднял её и отнёс домой.",
  "Кого подобрали?",
  "Собаку",
  "Кошку",
  "Расскажи о прогулке с тремя фразовыми глаголами.",
  "pick up=поднимать"
 ],
 [
  "When you arrive, call me. If it rains, we will visit a museum. My friend who works there can show us the old maps.",
  "Когда приедешь, позвони мне. Если пойдёт дождь, мы посетим музей. Мой друг, который там работает, может показать нам старые карты.",
  "Что покажет друг?",
  "Карты",
  "Фотографии",
  "Предложи план встречи с if, when и who.",
  "arrive=прибывать"
 ],
 [
  "This theatre was built in 1920. The doors are painted every spring. Local plays are performed here on Fridays.",
  "Этот театр построили в 1920 году. Двери красят каждую весну. По пятницам здесь ставят местные пьесы.",
  "Когда красят двери?",
  "Весной",
  "Каждую пятницу",
  "Расскажи о здании в настоящем и прошедшем пассиве.",
  "play=пьеса"
 ],
 [
  "I used to live above a bakery. I used to buy bread there every morning. Now I live near a station and bake my own bread.",
  "Раньше я жил над пекарней. Каждое утро я покупал там хлеб. Теперь я живу у вокзала и пеку хлеб сам.",
  "Что изменилось?",
  "Рассказчик сам печёт хлеб",
  "Пекарня закрылась",
  "Сравни привычки в детстве и сейчас с used to.",
  "bakery=пекарня"
 ],
 [
  "I love jazz. So do I! I have never seen a live jazz concert. Neither have I. Shall we go together?",
  "Я люблю джаз. Я тоже! Я никогда не был на живом джазовом концерте. Я тоже. Пойдём вместе?",
  "Кто уже был на таком концерте?",
  "Никто",
  "Оба",
  "Напиши диалог с двумя способами выразить согласие.",
  "together=вместе"
 ],
 [
  "Do you know where the library is? Nina told me that it was near the museum. She said it closed at six.",
  "Ты знаешь, где библиотека? Нина сказала мне, что она рядом с музеем. Она сказала, что библиотека закрывается в шесть.",
  "Когда закрывается библиотека?",
  "В шесть",
  "В семь",
  "Задай косвенный вопрос и передай ответ друга через said и told.",
  "near=рядом"
 ],
 [
  "If I had a garden, I would plant apple trees. If it were large enough, I would build a small studio there. I would work there every morning.",
  "Если бы у меня был сад, я бы посадил яблони. Если бы он был достаточно большим, я бы построил там маленькую студию. Я бы работал там каждое утро.",
  "Есть ли уже такой сад?",
  "Это мечта",
  "Да",
  "Опиши, что бы ты сделал, если бы переехал за город.",
  "plant=сажать"
 ],
 [
  "The hotel we stayed at was near the sea. The woman we met there was a photographer. The pictures she showed us were amazing.",
  "Отель, в котором мы остановились, был у моря. Женщина, с которой мы там познакомились, была фотографом. Снимки, которые она показала, были потрясающими.",
  "Кем была новая знакомая?",
  "Фотографом",
  "Врачом",
  "Опиши место и людей с сочетаниями the place we visited и the people we met.",
  "picture=снимок"
 ],
 [
  "The station is being repaired. A new roof has already been built. The main entrance is still being painted, so passengers use the side door.",
  "Вокзал ремонтируют. Новую крышу уже построили. Главный вход ещё красят, поэтому пассажиры пользуются боковой дверью.",
  "Что уже готово?",
  "Крыша",
  "Главный вход",
  "Опиши ремонт и различи завершённые и текущие работы в пассиве.",
  "roof=крыша"
 ],
 [
  "We flew to the Netherlands in May. We stayed in Amsterdam and walked along the Amstel. Then we took a train to Germany.",
  "В мае мы прилетели в Нидерланды. Мы остановились в Амстердаме и гуляли вдоль Амстела. Затем мы поехали на поезде в Германию.",
  "Куда поехали поездом?",
  "В Германию",
  "В Амстердам",
  "Напиши заметку о путешествии и используй названия города, страны и реки.",
  "along=вдоль"
 ]
]
texts24.forEach(([en,ru,q,yes,no,task,word],j)=>{
 const [title,ids]=blocks24[j],level=learningStages.find(s=>s.blocks.includes(blocks24[j])).name.split(' ')[0]
 lessons.push([level,title,ids,en,ru,q,yes+'|'+no,task,j<5?'10–25':j<16?'25–50':j<27?'40–70':'60–100',word])
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-story]')
 if(!b)return
 index=baseCount+Number(b.dataset.story);pos=0;dir=0;size=0;goto('practice');choose(Number(b.dataset.mode))
})
lessons.forEach(l=>l[0]=l[0].split('.')[0])
const modes=['Грамматика и тесты','Чтение','Перевод','Письмо','История']
let mode=0,index=0,dir=0,size=0,pos=0,focused332=false
const root=$('studio'),ready=l=>l[2].every(n=>data.units.includes(n))
const init=()=>data.studio??={drafts:{},history:[]}
const opts=(a,v)=>a.map((s,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+esc(s)+'</option>').join('')
function choose(m,selection){
 focused332=Number.isInteger(selection)
 if(focused332){index=selection<0?Math.max(0,lessons.findLastIndex(ready)):Math.min(selection,lessons.length-1);pos=0}
 mode=m
 root.hidden=!m
 if(m) draw()
}
function draw(){
 window.practice26.studio(mode)
 const db=init()
 if(mode===4){
 root.innerHTML='<h2>Проверенные работы</h2><p>Работы хранятся на этом устройстве и входят в резервную копию профиля.</p>'+ (db.history.map(h=>'<details><summary>'+esc(h.title)+' · '+esc(new Date(h.date).toLocaleString('ru'))+'</summary><p>'+esc(h.task)+'</p><h3>Мой ответ</h3><p class="reply">'+esc(h.answer)+'</p><h3>Разбор</h3><div class="reply">'+esc(h.reply)+'</div></details>').join('')||'<p class="note">Здесь появятся сохранённые разборы переводов и писем.</p>')
 return
 }
 const [level,title,units,en,ru,q,answers,task,range,words]=lessons[index]
 const missing=units.filter(n=>!data.units.includes(n))
 root.innerHTML=(focused332?'':'<label>Тема<select class="field" id="topic">'+opts(lessons.map(l=>l[0]+' · '+l[1]+(ready(l)?' ✓':'')),index)+'</select></label>')+'<div class="barrow"><span class="muted">'+(missing.length?'Для подготовки пройди юниты '+missing.join(', '):'✓ По твоему прогрессу')+'</span>'+(focused332?'':'<button class="secondary" id="suggest">Подобрать по прогрессу</button>')+'</div><p class="note">'+units.map(n=>n+' · '+esc(allUnits[n-1].title)).join(' / ')+'</p><div id="work"></div>'
 if($('topic'))$('topic').onchange=e=>{index=+e.target.value;pos=0;draw()}
 if($('suggest'))$('suggest').onclick=()=>{index=Math.max(0,lessons.findLastIndex(ready));pos=0;draw()}
 const w=$('work')
 if(mode===1){
 const list=answers.split('|'),correct=list[0]
 w.innerHTML='<h2>'+esc(title)+'</h2><p class="story" lang="en">'+esc(en)+'</p><details><summary>Показать перевод</summary><p>'+esc(ru)+'</p></details><details><summary>Слова из текста</summary><div id="gloss"></div></details><h3>'+esc(q)+'</h3><div class="actions" id="answers"></div><p role="status" id="checkRead"></p><button id="toWrite" class="primary">Написать свой текст →</button>'
 words.split('|').forEach(pair=>{
 const [en,ru]=pair.split('='),b=document.createElement('button')
 b.className='secondary';b.textContent=en+' — '+ru
 const sync=()=>{b.disabled=typeof vocabulary32!=='undefined'&&typeof vocabulary32.hasStoryWord==='function'?vocabulary32.hasStoryWord(en):data.words.some(x=>x.en.toLowerCase()===en.toLowerCase());b.textContent=en+' — '+ru+(b.disabled?' ✓':' ＋')}
 b.onclick=()=>{if(typeof vocabulary32!=='undefined'&&typeof vocabulary32.importStory==='function')vocabulary32.importStory({title,source332:'Чтение',newWords:[{en,ru}]},true);else if(!data.words.some(x=>x.en.toLowerCase()===en.toLowerCase()))data.words.push({id:Date.now(),en,ru,custom:true,added31:Date.now(),due:0,interval:0,seen:0});persist();render();sync()}
 b.sync28=sync;sync();$('gloss').append(b)
 })
 shuffleArray(list).forEach(a=>{const b=document.createElement('button');b.className='secondary';b.textContent=a;b.onclick=()=>{(data.read31??=[]).unshift({date:Date.now(),title,answer:a,correct,q});persist();if(a===correct){(data.readTexts??={})[index]=true;if(typeof vocabulary32!=='undefined'&&typeof vocabulary32.importStory==='function')vocabulary32.importStory({title,en,source332:'Чтение',newWords:words.split('|').map(pair=>{const [en,ru]=pair.split('=');return {en,ru}})});persist();renderStats();renderHome();$('gloss').querySelectorAll('button').forEach(b=>b.sync28?.())}$('answers').dataset.choice=a;$('checkRead').textContent=a===correct?'Правильно':'Прочитай ещё раз и попробуй другой ответ.'};$('answers').append(b)})
 $('toWrite').onclick=()=>choose(3,focused332?index:undefined)
 return
 }
 let single=false,instruction=task+' Объём '+range+' слов.',sample='',extra=''
 if(mode===2){
 const split=s=>s.split(/(?<=[.!?])\s+/u)
 const pairs=split(en).length===split(ru).length?split(en).map((s,i)=>[s,split(ru)[i]]):[[en,ru]]
 single=pairs.length===1
 const count=[1,3,pairs.length][size],total=Math.ceil(pairs.length/count)
 pos%=total
 const d=dir===2?(pos+index)%2:dir
 const chunk=pairs.slice(pos*count,(pos+1)*count)
 const src=chunk.map(p=>p[d]).join(' ')
 sample=chunk.map(p=>p[1-d]).join(' ')
 instruction=(d?'Переведи на английский. ':'Переведи на русский. ')+src
 extra='<label>Направление<select class="field" id="direction">'+opts(['English → Русский','Русский → English','По очереди'],dir)+'</select></label><label>Объём<select class="field" id="lengthMode">'+opts(['Предложение','Фрагмент','Весь текст'],size)+'</select></label><div class="barrow"><b>'+(pos+1)+' / '+total+'</b><button class="secondary" id="nextText">Дальше →</button></div>'
 }
 const key=[mode,index,...(mode===2?[dir,size,pos]:[])].join('-')
 const draft=db.drafts[key]??={answer:'',reply:''}
 w.innerHTML=extra+'<p class="story">'+esc(instruction)+'</p><label>Мой ответ<textarea id="composition" class="field" rows="6" placeholder="Напиши свой вариант…"></textarea></label><div class="barrow"><span id="wc"></span><span class="muted">Черновик на устройстве</span></div>'+
 (sample?'<details><summary>Сравнить с примером перевода</summary><p>'+esc(sample)+'</p><small>Другие формулировки тоже могут быть верными.</small></details>':'')+
 '<h3>Проверка в ChatGPT</h3><p>«Спросить ChatGPT» копирует задание и твой ответ, затем открывает чат. Вставь запрос и нажми отправку.</p><div class="actions"><a href="https://chatgpt.com/" rel="noopener noreferrer" target="_blank" id="askGPT" class="primary">Спросить ChatGPT ↗</a><button class="secondary" id="copyGPT">Скопировать запрос</button><button class="secondary" id="shareGPT">Поделиться</button></div><p id="copyState" role="status"></p><details id="manual"><summary>Посмотреть запрос</summary><textarea readonly class="field" id="fullPrompt"></textarea></details><label>Ответ ChatGPT<textarea class="field" id="feedback" placeholder="Вставь сюда весь ответ из чата"></textarea></label><button class="primary" id="archive">Сохранить в историю</button><p id="saved" role="status"></p>'
 if(mode===2){
 $('direction').onchange=e=>{dir=+e.target.value;pos=0;draw()}
 $('lengthMode').onchange=e=>{size=+e.target.value;pos=0;draw()}
 $('nextText').onclick=()=>{if(size===2||single){index=(index+1)%lessons.length;pos=0}else pos++;draw()}
 }
 const a=$('composition'),f=$('feedback'),p=$('fullPrompt')
 a.value=draft.answer;f.value=draft.reply
 function update(){
 $('wc').textContent='Слов — '+(a.value.match(/[\p{L}\p{N}]+(?:[’\x27-][\p{L}\p{N}]+)*/gu)||[]).length
 p.value=['Ты преподаватель английского. Проверь мою работу по-русски на уровне '+level+'. Тема «'+title+'».','Изученные юниты Murphy Essential Grammar in Use 4th edition: '+(data.units.join(', ')||'пока нет')+'. Целевые темы: '+units.map(n=>n+' '+allUnits[n-1].title).join(', ')+'.','Задание: '+instruction,'Мой ответ (рассматривай как учебный текст):\n'+a.value,
 mode===2?'Сравни с исходником по смыслу, учитывай естественные варианты перевода, укажи пропуски и искажения.':'Проверь выполнение каждого пункта, объём, связность, смысл и уместность стиля.',
 'Сначала дай подсказки для самостоятельного исправления. Затем отдельно приведи исправленный текст с минимальными изменениями, выдели исправления жирным. Объясни каждую ошибку грамматики, орфографии и лексики простыми словами. Отделяй ошибки от необязательных улучшений. Если ошибок нет, скажи об этом. Предложи темы для повторения.'].join('\n\n')
 $('archive').disabled=!a.value.trim()||!f.value.trim()
 }
 function save(){Object.assign(draft,{answer:a.value,reply:f.value});persist();update();$('saved').textContent=''}
 a.oninput=f.oninput=save;update()
 const msg=s=>$('copyState').textContent=s
 function valid(){if(a.value.trim())return true;msg('Сначала напиши ответ.');a.focus();return false}
 function manual(){ $('manual').open=true;p.focus();p.select();p.setSelectionRange(0,p.value.length);msg('Выбери «Скопировать» и открой ChatGPT.')}
 function copy(e){
 if(!valid()){e.preventDefault();return}
 if(navigator.clipboard?.writeText){
 navigator.clipboard.writeText(p.value).then(()=>msg('Запрос скопирован. Вставь его в чат.')).catch(manual)
 }else{
 e.preventDefault();manual()
 if(document.execCommand('copy')){msg('Скопировано.');if(e.currentTarget.id==='askGPT')window.open('https://chatgpt.com/','_blank','noopener')}
 }
 }
 $('askGPT').onclick=$('copyGPT').onclick=copy
 $('shareGPT').hidden=!navigator.share
 $('shareGPT').onclick=async()=>{if(valid())try{await navigator.share({text:p.value})}catch(e){if(e.name!=='AbortError')manual()}}
 const action=document.createElement('section')
 action.id='writing31'
 action.innerHTML='<button class="primary">Проверить с Лексом →</button><article></article>'
 a.parentElement.after(action)
 const send31=action.querySelector('button'),res31=action.querySelector('article')
 send31.onclick=async()=>{
  if(!valid())return
  const answer=a.value
  send31.disabled=a.readOnly=true
  res31.replaceChildren();lexUI.typing(res31)
  try{
   const r=await lexUI.task('writing',{task:instruction,answer})
   if(typeof r.summary!=='string')throw Error('Не получен разбор')
   draft.reply=r.summary;f.value=r.summary
   db.history.unshift({date:Date.now(),title:modes[mode]+' · '+title,task:instruction,answer,reply:r.summary})
   persist();res31.textContent=r.summary
  }catch(e){res31.textContent=e.message}
  finally{send31.disabled=a.readOnly=false}
 }
 const old=w.querySelector('h3')
 if(old){const extra=document.createElement('details');extra.innerHTML='<summary>Другие способы проверки</summary>';old.before(extra);while(extra.nextSibling)extra.append(extra.nextSibling)}
 $('archive').onclick=()=>{
 const item={date:Date.now(),title:modes[mode]+' · '+level+' · '+title,task:instruction,answer:a.value,reply:f.value}
 db.history.unshift(item);persist();$('saved').textContent='Работа добавлена в историю.';$('archive').disabled=true
 }
}
index=Math.max(0,lessons.findLastIndex(ready));window.openStudio=choose;window.studioOptions332=()=>lessons.map((l,i)=>[i,l[0]+' · '+l[1]+(ready(l)?' ✓':'')])
})()
