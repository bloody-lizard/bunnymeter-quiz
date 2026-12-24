/* Bunnymeter — application logic */
'use strict';

const QUESTIONS=[
  [
    "Твоё идеальное субботнее утро начинается с...",
    "Your ideal Saturday morning starts with...",
    [
      [
        "Ещё пяти минуточек под самым мягким пледом",
        "Five more minutes under the softest blanket",
        [
          -2,
          0,
          2,
          -1,
          0
        ]
      ],
      [
        "Бодрой прогулки или утреннего забега",
        "A brisk walk or an energetic morning run",
        [
          2,
          1,
          -2,
          1,
          0
        ]
      ],
      [
        "Неспешного завтрака с любимыми вкусностями",
        "A slow breakfast with your favorite treats",
        [
          0,
          0,
          2,
          0,
          1
        ]
      ],
      [
        "Внезапной идеи переставить мебель в комнате",
        "A sudden urge to rearrange the furniture",
        [
          1,
          -1,
          0,
          2,
          1
        ]
      ],
      [
        "Утренних сообщений и голосовых друзьям",
        "Morning texts and voice notes to friends",
        [
          1,
          2,
          0,
          0,
          1
        ]
      ]
    ]
  ],
  [
    "Как ты реагируешь на шумную вечеринку?",
    "How do you react to a loud party?",
    [
      [
        "Я в центре внимания, задаю настроение всем",
        "I am the life of the party, setting the vibe",
        [
          2,
          2,
          -1,
          1,
          2
        ]
      ],
      [
        "Найду тихий уголок и буду гладить питомца",
        "Find a quiet corner and pet the house bunny",
        [
          -1,
          -2,
          2,
          0,
          -1
        ]
      ],
      [
        "Буду методично дегустировать всё у стола",
        "Methodically taste everything at the snack table",
        [
          0,
          1,
          1,
          1,
          0
        ]
      ],
      [
        "Наблюдаю за всеми со стороны как исследователь",
        "Observe everyone from afar like a researcher",
        [
          0,
          -1,
          0,
          2,
          1
        ]
      ],
      [
        "Поболтаю с парочкой близких и уйду пораньше",
        "Chat with a couple of close friends and leave early",
        [
          -1,
          0,
          2,
          -1,
          0
        ]
      ]
    ]
  ],
  [
    "Если бы ты был десертом, то каким?",
    "If you were a dessert, which one would you be?",
    [
      [
        "Воздушная сахарная вата",
        "Fluffy cloud-like cotton candy",
        [
          0,
          1,
          2,
          0,
          2
        ]
      ],
      [
        "Горький шоколад с перчинкой и морской солью",
        "Dark chocolate with chili and sea salt",
        [
          2,
          0,
          -1,
          2,
          2
        ]
      ],
      [
        "Тёплый домашний яблочный пирог с корицей",
        "Warm homemade cinnamon apple pie",
        [
          -1,
          2,
          2,
          -1,
          -1
        ]
      ],
      [
        "Освежающий цитрусовый сорбет",
        "Refreshing zesty citrus sorbet",
        [
          1,
          1,
          -1,
          1,
          0
        ]
      ],
      [
        "Изысканное пирожное макарон с необычным вкусом",
        "Delicate macaron with a rare exotic flavor",
        [
          0,
          0,
          0,
          2,
          2
        ]
      ]
    ]
  ],
  [
    "Твоя реакция на внезапную перемену планов?",
    "Your reaction to a sudden change of plans?",
    [
      [
        "Топну лапкой и устрою красивую мини-драму",
        "Thump my foot and stage an artistic mini-drama",
        [
          0,
          0,
          1,
          -1,
          2
        ]
      ],
      [
        "Обрадуюсь - обожаю спонтанные приключения!",
        "Get excited - I love spontaneous adventures!",
        [
          2,
          1,
          -2,
          2,
          0
        ]
      ],
      [
        "С облегчением останусь дома пить тёплый чай",
        "Happily stay home with a warm cup of tea",
        [
          -2,
          -1,
          2,
          -1,
          0
        ]
      ],
      [
        "За пару минут составлю чёткий план Б",
        "Put together a clear Plan B in two minutes",
        [
          1,
          0,
          0,
          1,
          -1
        ]
      ],
      [
        "Сразу позвоню друзьям, чтобы придумать замену",
        "Call friends right away to brainstorm a backup",
        [
          1,
          2,
          -1,
          1,
          0
        ]
      ]
    ]
  ],
  [
    "Что лежит у тебя на тумбочке возле кровати?",
    "What is on your bedside nightstand?",
    [
      [
        "Стопка книг и блокнот для внезапных идей",
        "A stack of books and a notebook for sudden ideas",
        [
          -1,
          -1,
          1,
          2,
          0
        ]
      ],
      [
        "Аромасвеча, крем и мягкая маска для сна",
        "A scented candle, hand cream, and a soft sleep mask",
        [
          -1,
          0,
          2,
          -1,
          1
        ]
      ],
      [
        "Наушники и зарядка - я всегда на связи",
        "Headphones and a charger - always connected",
        [
          1,
          2,
          0,
          1,
          0
        ]
      ],
      [
        "Тайный запас хрустящих снеков на ночь",
        "A secret stash of crunchy midnight snacks",
        [
          0,
          0,
          2,
          1,
          1
        ]
      ],
      [
        "Идеальная пустота и порядок без лишних вещей",
        "Minimalist emptiness and spotless order",
        [
          0,
          -1,
          0,
          -1,
          1
        ]
      ]
    ]
  ],
  [
    "Какая погода вызывает у тебя душевный подъём?",
    "What kind of weather lifts your spirits?",
    [
      [
        "Тёплый дождь за окном, когда ты в пледе",
        "Warm rain outside while you are wrapped in a blanket",
        [
          -2,
          -1,
          2,
          0,
          1
        ]
      ],
      [
        "Яркое весеннее солнце и первая зелень",
        "Bright spring sunshine and fresh green leaves",
        [
          2,
          2,
          -1,
          1,
          0
        ]
      ],
      [
        "Пушистый хрустящий снег и морозный воздух",
        "Fluffy crisp snow and frosty fresh air",
        [
          1,
          0,
          1,
          1,
          1
        ]
      ],
      [
        "Лёгкий ветерок и причудливые облака",
        "A gentle breeze and whimsical clouds",
        [
          0,
          1,
          0,
          2,
          0
        ]
      ],
      [
        "Таинственный утренний туман на рассвете",
        "Mysterious morning mist at dawn",
        [
          -1,
          -2,
          1,
          2,
          1
        ]
      ]
    ]
  ],
  [
    "Твой главный талант в компании друзей?",
    "Your main superpower in a group of friends?",
    [
      [
        "Утешать и создавать ощущение полного уюта",
        "Comforting others and creating total coziness",
        [
          -1,
          2,
          2,
          -1,
          0
        ]
      ],
      [
        "Генерировать безумные идеи из ниоткуда",
        "Generating wild ideas out of thin air",
        [
          2,
          1,
          -1,
          2,
          1
        ]
      ],
      [
        "Выглядеть безупречно в любой обстановке",
        "Looking effortless and stylish anywhere",
        [
          0,
          1,
          1,
          0,
          2
        ]
      ],
      [
        "Знать ответы на самые странные вопросы",
        "Knowing answers to the most random questions",
        [
          -1,
          0,
          1,
          2,
          -1
        ]
      ],
      [
        "Мирить всех и сглаживать острые углы",
        "Making peace and smoothing over tension",
        [
          0,
          2,
          1,
          -1,
          0
        ]
      ]
    ]
  ],
  [
    "Как ты выбираешь одежду на день?",
    "How do you pick your outfit for the day?",
    [
      [
        "Максимально мягкое, уютное и свободное",
        "Maximum softness, comfort, and loose fits",
        [
          -1,
          0,
          2,
          -1,
          0
        ]
      ],
      [
        "Чтобы все вокруг оценили мой вкус и стиль",
        "Something that makes everyone admire my style",
        [
          1,
          2,
          -1,
          1,
          2
        ]
      ],
      [
        "Удобное для внезапных марафонов по городу",
        "Practical gear ready for spontaneous city sprints",
        [
          2,
          1,
          -2,
          1,
          -1
        ]
      ],
      [
        "С необычной деталью или ярким акцентом",
        "With an unusual detail or bold accent",
        [
          1,
          0,
          0,
          2,
          1
        ]
      ],
      [
        "Проверенную базу, не требующую долгих сборов",
        "Reliable basics that take zero time to style",
        [
          0,
          0,
          1,
          -1,
          -1
        ]
      ]
    ]
  ],
  [
    "Твоё отношение к объятиям?",
    "How do you feel about hugs?",
    [
      [
        "Обожаю! Обнимайте меня как можно чаще",
        "Love them! Hug me as often as possible",
        [
          0,
          2,
          2,
          0,
          1
        ]
      ],
      [
        "Только с самыми близкими и по настроению",
        "Only with my closest circle when the mood is right",
        [
          -1,
          -1,
          1,
          0,
          1
        ]
      ],
      [
        "Быстро обнялись - и я побежал по делам!",
        "Quick hug - and off I hop to get things done!",
        [
          2,
          1,
          -2,
          1,
          0
        ]
      ],
      [
        "Предпочитаю вежливый кивок на дистанции",
        "I prefer a polite nod from a respectful distance",
        [
          -1,
          -2,
          1,
          1,
          2
        ]
      ],
      [
        "Люблю долгие спокойные объятия без слов",
        "I enjoy long, peaceful hugs without words",
        [
          -2,
          1,
          2,
          -1,
          0
        ]
      ]
    ]
  ],
  [
    "Что ты сделаешь, увидев закрытую дверь?",
    "What do you do when you see a closed door?",
    [
      [
        "Мне срочно нужно выяснить, что за ней!",
        "I urgently need to find out what is behind it!",
        [
          1,
          0,
          -1,
          2,
          1
        ]
      ],
      [
        "Развернусь и пойду дремать на мягком коврике",
        "Turn around and nap on a plush rug instead",
        [
          -2,
          -1,
          2,
          -2,
          0
        ]
      ],
      [
        "Вежливо постучу или позову кого-нибудь",
        "Knock politely or call someone over",
        [
          0,
          2,
          0,
          0,
          0
        ]
      ],
      [
        "Попробую открыть её с разбега на удачу",
        "Take a running leap and try my luck",
        [
          2,
          0,
          -2,
          1,
          1
        ]
      ],
      [
        "Прислушаюсь, чтобы понять, что происходит внутри",
        "Listen closely to figure out what is inside",
        [
          -1,
          -1,
          0,
          2,
          0
        ]
      ]
    ]
  ],
  [
    "Твой стиль решения сложных задач?",
    "Your style of solving tough problems?",
    [
      [
        "Сначала поем и посплю, утро вечера мудренее",
        "Eat and nap first - morning brings wisdom",
        [
          -2,
          0,
          2,
          -1,
          0
        ]
      ],
      [
        "Берусь сразу на максимальной скорости",
        "Jump straight in at top speed",
        [
          2,
          1,
          -1,
          1,
          0
        ]
      ],
      [
        "Анализирую все детали до мельчайших нюансов",
        "Analyze every tiny detail before moving",
        [
          -1,
          -1,
          1,
          2,
          -1
        ]
      ],
      [
        "Собираю друзей для совместного штурма",
        "Gather friends for a group brainstorm",
        [
          1,
          2,
          0,
          1,
          1
        ]
      ],
      [
        "Ищу нестандартный обходной путь",
        "Look for an unconventional clever shortcut",
        [
          1,
          0,
          -1,
          2,
          2
        ]
      ]
    ]
  ],
  [
    "Какую суперсилу ты бы выбрал?",
    "Which superpower would you choose?",
    [
      [
        "Телепортация прямо в кровать из любой точки",
        "Instant teleportation straight into bed",
        [
          -2,
          -1,
          2,
          0,
          1
        ]
      ],
      [
        "Суперскорость и бесконечный запас энергии",
        "Super speed and endless stamina",
        [
          2,
          1,
          -2,
          1,
          0
        ]
      ],
      [
        "Читать мысли и скрытые мотивы окружающих",
        "Reading minds and hidden motives",
        [
          0,
          1,
          0,
          2,
          1
        ]
      ],
      [
        "Очаровывать любого с первого взгляда",
        "Charming anyone at first glance",
        [
          0,
          2,
          1,
          0,
          2
        ]
      ],
      [
        "Становиться невидимым, когда хочется тишины",
        "Turning invisible whenever I crave quiet",
        [
          -1,
          -2,
          2,
          1,
          0
        ]
      ]
    ]
  ],
  [
    "Твоя идеальная роль в команде?",
    "Your ideal role on a team?",
    [
      [
        "Вдохновитель и главный генератор позитива",
        "Inspirer and chief positivity booster",
        [
          1,
          2,
          0,
          1,
          2
        ]
      ],
      [
        "Надёжный тыл и хранитель спокойствия",
        "Reliable anchor and keeper of calm",
        [
          -1,
          1,
          2,
          -1,
          -1
        ]
      ],
      [
        "Первооткрыватель новых смелых путей",
        "Trailblazer exploring bold new paths",
        [
          2,
          0,
          -1,
          2,
          0
        ]
      ],
      [
        "Стратег, который видит всю картину целиком",
        "Strategist seeing the big picture",
        [
          0,
          -1,
          1,
          2,
          0
        ]
      ],
      [
        "Дипломат, объединяющий разных людей",
        "Diplomat bringing different people together",
        [
          0,
          2,
          1,
          0,
          1
        ]
      ]
    ]
  ],
  [
    "Как часто у тебя случаются приступы внезапного веселья?",
    "How often do you get sudden bursts of zoomies?",
    [
      [
        "Каждый день! Могу запрыгать на ровном месте",
        "Every day! I can binky out of nowhere",
        [
          2,
          2,
          -1,
          1,
          1
        ]
      ],
      [
        "Улыбаюсь внутри, но сохраняю достоинство",
        "I smile inside while keeping my dignity",
        [
          -1,
          0,
          1,
          0,
          1
        ]
      ],
      [
        "Строго ближе к ночи начинается прилив сил",
        "Strictly late at night when energy peaks",
        [
          2,
          -1,
          0,
          2,
          1
        ]
      ],
      [
        "Я за ровный, спокойный и тихий дзен",
        "I prefer steady, peaceful, quiet zen",
        [
          -2,
          0,
          2,
          -1,
          -1
        ]
      ],
      [
        "Когда рядом близкие люди - смеюсь до слёз",
        "Whenever close friends are around - laughing till I cry",
        [
          1,
          2,
          1,
          0,
          1
        ]
      ]
    ]
  ],
  [
    "Что тебя быстрее всего выводит из равновесия?",
    "What throws you off balance the fastest?",
    [
      [
        "Когда я голоден, а еда сильно задерживается",
        "Being hungry when dinner is running late",
        [
          0,
          0,
          1,
          -1,
          2
        ]
      ],
      [
        "Слишком громкие звуки и лишняя суета",
        "Overly loud noises and unnecessary chaos",
        [
          -2,
          -2,
          2,
          0,
          0
        ]
      ],
      [
        "Скука, рутина и отсутствие движения",
        "Boredom, routine, and standing still",
        [
          2,
          1,
          -2,
          2,
          0
        ]
      ],
      [
        "Когда не замечают моих стараний и красоты",
        "When my effort and charm go unnoticed",
        [
          0,
          2,
          0,
          0,
          2
        ]
      ],
      [
        "Нелогичность и нарушение договорённостей",
        "Illogical actions and broken agreements",
        [
          0,
          -1,
          0,
          2,
          -1
        ]
      ]
    ]
  ],
  [
    "Твоё отношение к порядку дома?",
    "How do you feel about tidiness at home?",
    [
      [
        "Люблю, когда всё идеально на своих местах",
        "I love everything neatly in its proper spot",
        [
          0,
          0,
          1,
          0,
          1
        ]
      ],
      [
        "Творческий беспорядок - это моя уютная норка",
        "Creative clutter is my cozy burrow",
        [
          1,
          0,
          1,
          2,
          0
        ]
      ],
      [
        "Главное, чтобы диван и подушки были мягкими",
        "As long as the sofa and pillows are fluffy",
        [
          -2,
          0,
          2,
          -1,
          0
        ]
      ],
      [
        "Обожаю разбирать коробки и находить забытое",
        "I love sorting boxes and finding forgotten treasures",
        [
          1,
          -1,
          0,
          2,
          0
        ]
      ],
      [
        "Убираюсь рывками под бодрую музыку",
        "Clean in fast bursts with upbeat music",
        [
          2,
          1,
          -1,
          0,
          1
        ]
      ]
    ]
  ],
  [
    "Какой комплимент тебе приятнее всего услышать?",
    "Which compliment feels the sweetest to hear?",
    [
      [
        "«С тобой так тепло, спокойно и надёжно»",
        "\"It feels so warm, calm, and safe with you\"",
        [
          -1,
          2,
          2,
          -1,
          0
        ]
      ],
      [
        "«Ты просто неудержимый энерджайзер!»",
        "\"You are an unstoppable bundle of energy!\"",
        [
          2,
          1,
          -1,
          1,
          0
        ]
      ],
      [
        "«Ты выглядишь просто потрясающе!»",
        "\"You look absolutely stunning!\"",
        [
          0,
          1,
          1,
          0,
          2
        ]
      ],
      [
        "«Как ты вообще до этого додумался?!»",
        "\"How on earth did you figure that out?!\"",
        [
          1,
          0,
          0,
          2,
          1
        ]
      ],
      [
        "«У тебя невероятное чувство юмора»",
        "\"You have an incredible sense of humor\"",
        [
          1,
          2,
          0,
          1,
          1
        ]
      ]
    ]
  ],
  [
    "Твой идеальный отпуск - это...",
    "Your ideal vacation is...",
    [
      [
        "Поход с палатками и дикими тропами",
        "Camping with tents and wild forest trails",
        [
          2,
          0,
          -2,
          2,
          -1
        ]
      ],
      [
        "Спа-отель с мягкими халатами и шведским столом",
        "A spa hotel with plush robes and a buffet",
        [
          -2,
          0,
          2,
          -1,
          1
        ]
      ],
      [
        "Яркий мегаполис, выставки и новые кафе",
        "A vibrant metropolis, galleries, and new cafes",
        [
          1,
          2,
          -1,
          2,
          1
        ]
      ],
      [
        "Домик в деревне с гамаком в тихом саду",
        "A countryside cottage with a hammock in a quiet garden",
        [
          -1,
          1,
          2,
          0,
          -1
        ]
      ],
      [
        "Автопутешествие без строгого маршрута",
        "A road trip with no strict itinerary",
        [
          2,
          1,
          -1,
          2,
          0
        ]
      ]
    ]
  ],
  [
    "Как ты ведёшь себя, когда хочешь вкусняшку?",
    "How do you act when you want a treat?",
    [
      [
        "Делаю самые трогательные глазки на свете",
        "Give the most irresistible puppy-bunny eyes",
        [
          -1,
          2,
          1,
          0,
          2
        ]
      ],
      [
        "Тихо и незаметно добываю её самостоятельно",
        "Quietly sneak and fetch it myself",
        [
          1,
          -1,
          0,
          2,
          0
        ]
      ],
      [
        "Прямо и громко заявляю о своих желаниях",
        "Boldly and openly announce my cravings",
        [
          2,
          1,
          -1,
          0,
          1
        ]
      ],
      [
        "Терпеливо жду, когда сами предложат",
        "Wait patiently until someone offers",
        [
          -2,
          0,
          2,
          -1,
          -1
        ]
      ],
      [
        "Намекаю с лёгким артистичным вздохом",
        "Drop a hint with a theatrical little sigh",
        [
          -1,
          1,
          1,
          0,
          2
        ]
      ]
    ]
  ],
  [
    "Выбери свой идеальный аксессуар:",
    "Pick your ideal accessory:",
    [
      [
        "Мягкий вязаный шарфик или бантик",
        "A soft knitted scarf or cute bow",
        [
          -1,
          1,
          2,
          -1,
          2
        ]
      ],
      [
        "Стильные солнцезащитные очки",
        "Stylish statement sunglasses",
        [
          1,
          1,
          -1,
          1,
          2
        ]
      ],
      [
        "Вместительный рюкзак для всех находок",
        "A roomy backpack for all my finds",
        [
          2,
          0,
          -1,
          2,
          -1
        ]
      ],
      [
        "Тёплые домашние носочки с пумпонами",
        "Cozy pom-pom house socks",
        [
          -2,
          0,
          2,
          -1,
          0
        ]
      ],
      [
        "Изящный кулон или брошь со смыслом",
        "A delicate pendant or meaningful brooch",
        [
          0,
          0,
          0,
          2,
          1
        ]
      ]
    ]
  ],
  [
    "Как ты относишься к новым знакомствам?",
    "How do you feel about meeting new people?",
    [
      [
        "Легко и с радостью открываюсь людям",
        "Open up easily and happily to new faces",
        [
          1,
          2,
          0,
          1,
          0
        ]
      ],
      [
        "Мне нужно время присмотреться из норки",
        "I need time to peek out from my burrow first",
        [
          -1,
          -2,
          2,
          0,
          0
        ]
      ],
      [
        "Задаю кучу вопросов, чтобы изучить человека",
        "Ask lots of questions to learn all about them",
        [
          1,
          1,
          -1,
          2,
          0
        ]
      ],
      [
        "Позволяю людям самим мной восхищаться",
        "Let people admire me at their own pace",
        [
          0,
          1,
          1,
          0,
          2
        ]
      ],
      [
        "Предпочитаю знакомиться через общих друзей",
        "Prefer meeting through mutual friends",
        [
          0,
          1,
          1,
          -1,
          0
        ]
      ]
    ]
  ],
  [
    "Что ты чувствуешь в конце насыщенного дня?",
    "How do you feel at the end of a busy day?",
    [
      [
        "Хочу продолжения! Куда отправляемся дальше?",
        "Keep it going! Where are we heading next?",
        [
          2,
          2,
          -2,
          1,
          1
        ]
      ],
      [
        "Превращаюсь в пушистый блинчик на диване",
        "Melt into a fluffy pancake on the couch",
        [
          -2,
          0,
          2,
          -1,
          1
        ]
      ],
      [
        "Приятную усталость и желание почитать",
        "Pleasant tiredness and a desire to read",
        [
          -1,
          -1,
          1,
          2,
          -1
        ]
      ],
      [
        "Прокручиваю в голове все яркие диалоги",
        "Replay all the fun conversations in my head",
        [
          0,
          1,
          1,
          1,
          1
        ]
      ],
      [
        "Мгновенно засыпаю, едва коснувшись подушки",
        "Fall asleep the second my head hits the pillow",
        [
          1,
          0,
          2,
          -1,
          -1
        ]
      ]
    ]
  ],
  [
    "Твой любимый звук из списка:",
    "Your favorite sound from this list:",
    [
      [
        "Аппетитный хруст свежей сочной морковки",
        "The crisp crunch of a fresh juicy carrot",
        [
          1,
          1,
          1,
          0,
          0
        ]
      ],
      [
        "Тихое потрескивание дров в камине",
        "Soft crackling of firewood in a hearth",
        [
          -2,
          -1,
          2,
          -1,
          0
        ]
      ],
      [
        "Шелест листьев и травы на ветру",
        "Rustling leaves and grass in the breeze",
        [
          0,
          -1,
          1,
          2,
          -1
        ]
      ],
      [
        "Весёлый смех друзей рядом",
        "Cheerful laughter of friends nearby",
        [
          1,
          2,
          0,
          0,
          1
        ]
      ],
      [
        "Мягкий стук дождевых капель по подоконнику",
        "Gentle tapping of raindrops on the windowsill",
        [
          -2,
          0,
          2,
          0,
          1
        ]
      ]
    ]
  ],
  [
    "Если бы у тебя был свой домик, где бы он стоял?",
    "If you had your own cottage, where would it be?",
    [
      [
        "В тихой лесной чаще среди мягкого мха",
        "In a quiet forest glade surrounded by soft moss",
        [
          -1,
          -2,
          2,
          1,
          -1
        ]
      ],
      [
        "На солнечной цветочной поляне",
        "On a sunny meadow full of wildflowers",
        [
          1,
          2,
          1,
          0,
          1
        ]
      ],
      [
        "На вершине холма с панорамным видом",
        "On a hilltop with a panoramic view",
        [
          1,
          1,
          0,
          2,
          2
        ]
      ],
      [
        "В уютном саду рядом с грядкой клубники",
        "In a cozy garden right beside a strawberry patch",
        [
          -1,
          1,
          2,
          -1,
          0
        ]
      ],
      [
        "На берегу звонкого лесного ручья",
        "By the bank of a babbling woodland stream",
        [
          0,
          0,
          1,
          2,
          0
        ]
      ]
    ]
  ],
  [
    "Твоя главная жизненная философия?",
    "Your core life philosophy?",
    [
      [
        "Спешить некуда - наслаждайся каждым мигом",
        "No rush - savor every gentle moment",
        [
          -2,
          0,
          2,
          -1,
          0
        ]
      ],
      [
        "Прыгай выше, исследуй больше, не стой на месте!",
        "Jump higher, explore more, never stand still!",
        [
          2,
          1,
          -2,
          2,
          0
        ]
      ],
      [
        "Доброта, тепло и нежность спасут мир",
        "Kindness, warmth, and tenderness save the world",
        [
          0,
          2,
          2,
          0,
          1
        ]
      ],
      [
        "Будь ярким, смелым и неповторимым!",
        "Be bold, bright, and unmistakably yourself!",
        [
          1,
          1,
          0,
          1,
          2
        ]
      ],
      [
        "Ищи смысл и красоту в скрытых деталях",
        "Seek meaning and beauty in hidden details",
        [
          -1,
          -1,
          0,
          2,
          1
        ]
      ]
    ]
  ],
  [
    "Как ты реагируешь на комплименты?",
    "How do you react to compliments?",
    [
      [
        "Смущаюсь и прячу носик в лапки",
        "Blush and hide my little nose in my paws",
        [
          -1,
          0,
          1,
          -1,
          0
        ]
      ],
      [
        "Киваю: «Да, я действительно чудесный»",
        "Nod calmly: \"Yes, I truly am fabulous\"",
        [
          0,
          1,
          1,
          0,
          2
        ]
      ],
      [
        "Сразу говорю приятное в ответ!",
        "Bounce a sweet compliment right back!",
        [
          1,
          2,
          0,
          0,
          0
        ]
      ],
      [
        "Думаю, к чему бы это было сказано...",
        "Wonder what hidden motive lies behind it...",
        [
          0,
          -1,
          0,
          2,
          0
        ]
      ],
      [
        "Радостно улыбаюсь и долго это помню",
        "Smile warmly and treasure the words for days",
        [
          0,
          1,
          2,
          0,
          1
        ]
      ]
    ]
  ],
  [
    "Что бы ты сделал с внезапно найденным кладом?",
    "What would you do with a sudden hidden treasure?",
    [
      [
        "Устроил бы большой праздник для всех близких",
        "Throw a grand feast for everyone I love",
        [
          1,
          2,
          0,
          0,
          1
        ]
      ],
      [
        "Купил бы самый роскошный матрас и пледы",
        "Buy the most luxurious mattress and blankets",
        [
          -2,
          -1,
          2,
          -1,
          1
        ]
      ],
      [
        "Отправился бы в кругосветное путешествие",
        "Set off on a round-the-world expedition",
        [
          2,
          1,
          -2,
          2,
          0
        ]
      ],
      [
        "Изучил бы каждую монетку под лупой",
        "Examine every single coin under a magnifying glass",
        [
          -1,
          -1,
          1,
          2,
          -1
        ]
      ],
      [
        "Создал бы красивый арт-проект на память",
        "Create a memorable art project with it",
        [
          0,
          1,
          0,
          1,
          2
        ]
      ]
    ]
  ],
  [
    "Твоё любимое угощение для души:",
    "Your favorite comfort treat for the soul:",
    [
      [
        "Спелая лесная земляника со сливками",
        "Ripe wild strawberries with fresh cream",
        [
          1,
          1,
          1,
          1,
          0
        ]
      ],
      [
        "Хрустящие вафли с кленовым сиропом",
        "Crispy waffles drizzled with maple syrup",
        [
          -1,
          1,
          2,
          -1,
          1
        ]
      ],
      [
        "Яркие фруктовые леденцы",
        "Bright, tangy fruit lollipops",
        [
          2,
          2,
          -1,
          1,
          1
        ]
      ],
      [
        "Тёплый травяной чай с мёдом",
        "Warm herbal tea with golden honey",
        [
          -2,
          0,
          2,
          0,
          -1
        ]
      ],
      [
        "Матча-латте на овсяном молоке",
        "Creamy oat-milk matcha latte",
        [
          0,
          0,
          1,
          1,
          1
        ]
      ]
    ]
  ],
  [
    "Какой у тебя естественный ритм жизни?",
    "What is your natural rhythm of life?",
    [
      [
        "Спринтер: мощный рывок, победа и отдых",
        "Sprinter: powerful dash, victory, then rest",
        [
          2,
          0,
          0,
          1,
          1
        ]
      ],
      [
        "Плавный и медитативный поток без спешки",
        "Smooth, meditative flow without any hurry",
        [
          -2,
          0,
          2,
          -1,
          -1
        ]
      ],
      [
        "Постоянно в делах, встречах и общении",
        "Always busy with plans, meetups, and chats",
        [
          2,
          2,
          -2,
          1,
          0
        ]
      ],
      [
        "Гибкий: легко подстраиваюсь под настроение",
        "Flexible: easily adapting to the mood",
        [
          0,
          1,
          1,
          2,
          1
        ]
      ],
      [
        "Созерцатель: много думаю, действую точечно",
        "Observer: deep thinker, precise actions",
        [
          -1,
          -2,
          1,
          2,
          0
        ]
      ]
    ]
  ],
  [
    "Финальный штрих: как ты пошевелишь носиком прямо сейчас?",
    "Final touch: how are you twitching your nose right now?",
    [
      [
        "Быстро-быстро от приятного нетерпения!",
        "Super fast out of happy anticipation!",
        [
          2,
          1,
          -1,
          2,
          1
        ]
      ],
      [
        "Медленно, плавно и умиротворённо",
        "Slowly, smoothly, and peacefully",
        [
          -2,
          0,
          2,
          -1,
          0
        ]
      ],
      [
        "Дружелюбно и приветливо",
        "In a friendly, welcoming rhythm",
        [
          0,
          2,
          1,
          0,
          1
        ]
      ],
      [
        "С лёгким прищуром настоящего интеллектуала",
        "With the thoughtful squint of a true scholar",
        [
          0,
          -1,
          0,
          2,
          1
        ]
      ],
      [
        "Изящно и с королевским достоинством",
        "Gracefully and with royal poise",
        [
          0,
          0,
          1,
          0,
          2
        ]
      ]
    ]
  ],
  [
    "Что помогает тебе по-настоящему перезагрузиться?",
    "What helps you truly recharge?",
    [
      [
        "Тихий вечер, плед и любимый сериал",
        "A quiet evening, a blanket, and a favorite show",
        [
          -2,
          -1,
          3,
          -1,
          0
        ]
      ],
      [
        "Долгая прогулка или небольшая тренировка",
        "A long walk or a quick workout",
        [
          2,
          0,
          -1,
          1,
          0
        ]
      ],
      [
        "Встреча с близкими и разговоры обо всём",
        "Meeting close friends and talking about everything",
        [
          1,
          3,
          0,
          0,
          0
        ]
      ],
      [
        "Время наедине с новой идеей или хобби",
        "Time alone with a new idea or hobby",
        [
          -1,
          -2,
          0,
          3,
          1
        ]
      ],
      [
        "Смена обстановки и спонтанная поездка",
        "A change of scenery and a spontaneous trip",
        [
          2,
          0,
          -1,
          2,
          0
        ]
      ]
    ]
  ],
  [
    "Как ты обычно осваиваешься в незнакомом месте?",
    "How do you usually settle into an unfamiliar place?",
    [
      [
        "Сразу отправляюсь всё исследовать",
        "I head out to explore right away",
        [
          2,
          0,
          -1,
          2,
          0
        ]
      ],
      [
        "Сначала спокойно осматриваюсь",
        "I take my time and look around first",
        [
          -1,
          -1,
          2,
          1,
          0
        ]
      ],
      [
        "Знакомлюсь с людьми и спрашиваю советы",
        "I meet people and ask for recommendations",
        [
          0,
          3,
          1,
          0,
          0
        ]
      ],
      [
        "Ищу карту и продумываю маршрут",
        "I find a map and plan a route",
        [
          0,
          -1,
          0,
          3,
          -1
        ]
      ],
      [
        "Замечаю детали и красивые места",
        "I notice the details and beautiful spots",
        [
          0,
          0,
          0,
          1,
          2
        ]
      ]
    ]
  ],
  [
    "Какой подарок тронул бы тебя больше всего?",
    "Which gift would mean the most to you?",
    [
      [
        "Что-то сделанное вручную с заботой",
        "Something handmade with care",
        [
          -1,
          2,
          2,
          0,
          2
        ]
      ],
      [
        "Приглашение на необычное приключение",
        "An invitation to an unusual adventure",
        [
          3,
          1,
          -1,
          1,
          1
        ]
      ],
      [
        "Очень уютная вещь для дома",
        "Something wonderfully cozy for my home",
        [
          -2,
          0,
          3,
          -1,
          0
        ]
      ],
      [
        "Книга, головоломка или необычная находка",
        "A book, a puzzle, or an unusual discovery",
        [
          -1,
          -1,
          0,
          3,
          0
        ]
      ],
      [
        "День, который мы проведём вместе",
        "A whole day we get to spend together",
        [
          1,
          3,
          1,
          0,
          0
        ]
      ]
    ]
  ],
  [
    "Что ты делаешь, когда планы неожиданно рушатся?",
    "What do you do when plans suddenly fall apart?",
    [
      [
        "Быстро придумываю новый вариант",
        "I quickly come up with a new plan",
        [
          2,
          0,
          -1,
          2,
          1
        ]
      ],
      [
        "Сначала разбираюсь, что именно пошло не так",
        "I first work out exactly what went wrong",
        [
          -1,
          -1,
          0,
          3,
          0
        ]
      ],
      [
        "Принимаю ситуацию и не драматизирую",
        "I accept the situation without making a fuss",
        [
          -1,
          0,
          3,
          0,
          -1
        ]
      ],
      [
        "Связываюсь с друзьями — вместе решать проще",
        "I contact friends — it is easier to solve things together",
        [
          0,
          3,
          1,
          0,
          0
        ]
      ],
      [
        "Воспринимаю это как шанс попробовать что-то новое",
        "I see it as a chance to try something new",
        [
          2,
          1,
          -1,
          1,
          2
        ]
      ]
    ]
  ],
  [
    "Где тебе проще всего сосредоточиться?",
    "Where is it easiest for you to focus?",
    [
      [
        "На природе, подальше от суеты",
        "Out in nature, away from the noise",
        [
          -1,
          -1,
          2,
          1,
          0
        ]
      ],
      [
        "В уютном кафе, где есть лёгкий фоновый шум",
        "In a cozy café with a little background noise",
        [
          0,
          1,
          2,
          0,
          1
        ]
      ],
      [
        "Дома, когда всё под рукой",
        "At home, with everything within reach",
        [
          -1,
          0,
          3,
          0,
          0
        ]
      ],
      [
        "В библиотеке или другом тихом месте",
        "In a library or another quiet place",
        [
          -1,
          -2,
          1,
          3,
          0
        ]
      ],
      [
        "В творческом пространстве, полном вдохновения",
        "In a creative space full of inspiration",
        [
          1,
          0,
          0,
          2,
          3
        ]
      ]
    ]
  ],
  [
    "Какую задачу ты бы выбрал в общем проекте?",
    "Which task would you choose in a group project?",
    [
      [
        "Запустить всё и повести команду вперёд",
        "Get things moving and lead the team",
        [
          3,
          1,
          -1,
          1,
          1
        ]
      ],
      [
        "Найти решение сложной головоломки",
        "Solve a difficult puzzle",
        [
          -1,
          -1,
          0,
          3,
          0
        ]
      ],
      [
        "Создать приятную атмосферу для всех",
        "Create a welcoming atmosphere for everyone",
        [
          0,
          3,
          2,
          0,
          1
        ]
      ],
      [
        "Продумать визуальную часть и детали",
        "Work out the visual direction and details",
        [
          0,
          0,
          0,
          2,
          3
        ]
      ],
      [
        "Организовать процесс и ничего не забыть",
        "Organize the process and make sure nothing is missed",
        [
          -1,
          0,
          1,
          3,
          -1
        ]
      ]
    ]
  ],
  [
    "Что для тебя самое важное в дружбе?",
    "What matters most to you in a friendship?",
    [
      [
        "Верность и уверенность, что меня не подведут",
        "Loyalty and knowing I can count on them",
        [
          -1,
          2,
          3,
          0,
          0
        ]
      ],
      [
        "Общие приключения и новые впечатления",
        "Shared adventures and new experiences",
        [
          3,
          2,
          -1,
          1,
          0
        ]
      ],
      [
        "Разговоры, в которых можно быть собой",
        "Conversations where I can truly be myself",
        [
          0,
          2,
          1,
          2,
          0
        ]
      ],
      [
        "Уважение к личному пространству",
        "Respect for personal space",
        [
          -1,
          -2,
          1,
          2,
          0
        ]
      ],
      [
        "Юмор и умение смеяться над мелочами",
        "A sense of humor and laughing at little things",
        [
          1,
          3,
          0,
          0,
          2
        ]
      ]
    ]
  ],
  [
    "Какую роль ты чаще всего выбираешь в путешествии?",
    "What role do you usually take on a trip?",
    [
      [
        "Иду туда, куда поведёт любопытство",
        "I follow wherever my curiosity takes me",
        [
          3,
          0,
          -1,
          2,
          0
        ]
      ],
      [
        "Слежу за маршрутом, билетами и временем",
        "I keep track of routes, tickets, and timing",
        [
          0,
          -1,
          0,
          3,
          -1
        ]
      ],
      [
        "Нахожу тихие места и красивые виды",
        "I find quiet places and beautiful views",
        [
          -1,
          -1,
          2,
          1,
          1
        ]
      ],
      [
        "Знакомлюсь с местными и узнаю их истории",
        "I meet locals and learn their stories",
        [
          1,
          3,
          0,
          1,
          0
        ]
      ],
      [
        "Отвечаю за фотографии и памятные мелочи",
        "I take care of photos and little keepsakes",
        [
          0,
          1,
          0,
          1,
          3
        ]
      ]
    ]
  ],
  [
    "Как ты ведёшь себя, когда в компании появляется новичок?",
    "How do you act when someone new joins the group?",
    [
      [
        "Первым приветствую и вовлекаю в разговор",
        "I say hello first and bring them into the conversation",
        [
          1,
          3,
          1,
          0,
          0
        ]
      ],
      [
        "Даю человеку освоиться в своём темпе",
        "I let them settle in at their own pace",
        [
          -1,
          -1,
          2,
          1,
          0
        ]
      ],
      [
        "Задаю вопросы и стараюсь узнать побольше",
        "I ask questions and try to learn more about them",
        [
          1,
          1,
          0,
          3,
          0
        ]
      ],
      [
        "Поддерживаю разговор, если человек сам захочет",
        "I join in if they seem interested in talking",
        [
          0,
          0,
          2,
          1,
          0
        ]
      ],
      [
        "Разряжаю обстановку шуткой",
        "I lighten the mood with a joke",
        [
          2,
          2,
          0,
          0,
          2
        ]
      ]
    ]
  ],
  [
    "Как ты отмечаешь небольшую личную победу?",
    "How do you celebrate a small personal win?",
    [
      [
        "Рассказываю близким и делюсь радостью",
        "I tell the people close to me and share the joy",
        [
          1,
          3,
          0,
          0,
          0
        ]
      ],
      [
        "Устраиваю себе вкусный или уютный вечер",
        "I treat myself to something tasty or cozy",
        [
          -1,
          0,
          3,
          0,
          1
        ]
      ],
      [
        "Сразу ставлю следующую цель",
        "I immediately set the next goal",
        [
          3,
          0,
          -1,
          2,
          0
        ]
      ],
      [
        "Сохраняю воспоминание: фото, заметку или рисунок",
        "I save the memory with a photo, note, or drawing",
        [
          0,
          0,
          1,
          1,
          3
        ]
      ],
      [
        "Просто выдыхаю и наслаждаюсь моментом",
        "I take a breath and enjoy the moment",
        [
          -2,
          0,
          3,
          0,
          0
        ]
      ]
    ]
  ],
  [
    "Какая мелочь может мгновенно улучшить твой день?",
    "What little thing can instantly make your day better?",
    [
      [
        "Солнечный луч и свежий воздух",
        "A ray of sunshine and fresh air",
        [
          2,
          1,
          1,
          0,
          0
        ]
      ],
      [
        "Чистое пространство и порядок вокруг",
        "A tidy space and a sense of order",
        [
          -1,
          0,
          1,
          3,
          0
        ]
      ],
      [
        "Неожиданное сообщение от дорогого человека",
        "An unexpected message from someone dear",
        [
          0,
          3,
          2,
          0,
          0
        ]
      ],
      [
        "Маленькое открытие или интересный факт",
        "A small discovery or an interesting fact",
        [
          1,
          0,
          0,
          3,
          0
        ]
      ],
      [
        "Несколько минут тишины без спешки",
        "A few quiet minutes without any rush",
        [
          -2,
          -1,
          3,
          0,
          0
        ]
      ]
    ]
  ],
  [
    "Что ты обычно делаешь с внезапно пришедшей идеей?",
    "What do you usually do with a sudden idea?",
    [
      [
        "Пробую воплотить её прямо сейчас",
        "I try to bring it to life right away",
        [
          3,
          0,
          -1,
          1,
          1
        ]
      ],
      [
        "Записываю, чтобы ничего не потерять",
        "I write it down so I do not lose it",
        [
          0,
          -1,
          1,
          3,
          0
        ]
      ],
      [
        "Сразу рассказываю кому-нибудь",
        "I tell someone about it immediately",
        [
          1,
          3,
          0,
          0,
          1
        ]
      ],
      [
        "Сначала изучаю тему и собираю информацию",
        "I research the topic and gather information first",
        [
          -1,
          -1,
          0,
          3,
          0
        ]
      ],
      [
        "Рисую набросок или представляю, как это будет выглядеть",
        "I sketch it or imagine how it could look",
        [
          0,
          0,
          0,
          1,
          3
        ]
      ]
    ]
  ],
  [
    "Какой ритм тебе ближе, когда вы делаете что-то вместе?",
    "Which pace do you prefer when working with others?",
    [
      [
        "Быстро начать и разобраться по ходу",
        "Start quickly and figure things out as we go",
        [
          3,
          1,
          -1,
          1,
          0
        ]
      ],
      [
        "Работать спокойно, без давления",
        "Work calmly, without pressure",
        [
          -2,
          0,
          3,
          0,
          0
        ]
      ],
      [
        "Обсуждать идеи и поддерживать друг друга",
        "Discuss ideas and encourage one another",
        [
          0,
          3,
          1,
          0,
          1
        ]
      ],
      [
        "Проверять каждый этап и не торопиться",
        "Check each step and take our time",
        [
          -1,
          -1,
          1,
          3,
          -1
        ]
      ],
      [
        "Пробовать необычные подходы и менять план",
        "Try unusual approaches and change direction",
        [
          2,
          0,
          -1,
          2,
          3
        ]
      ]
    ]
  ],
  [
    "Что ты первым замечаешь, входя в новую комнату?",
    "What do you notice first when entering a new room?",
    [
      [
        "Общее настроение и атмосферу",
        "The overall mood and atmosphere",
        [
          0,
          1,
          2,
          0,
          2
        ]
      ],
      [
        "Мелкие детали и необычные предметы",
        "Small details and unusual objects",
        [
          0,
          0,
          0,
          3,
          1
        ]
      ],
      [
        "Кто здесь находится и как себя чувствует",
        "Who is there and how everyone seems to feel",
        [
          0,
          3,
          1,
          0,
          0
        ]
      ],
      [
        "Насколько здесь удобно и уютно",
        "How comfortable and cozy it feels",
        [
          -1,
          1,
          3,
          0,
          0
        ]
      ],
      [
        "Планировку и то, как всё устроено",
        "The layout and how everything is arranged",
        [
          0,
          -1,
          0,
          3,
          -1
        ]
      ]
    ]
  ],
  [
    "Как ты обычно реагируешь на собственную ошибку?",
    "How do you usually react to your own mistake?",
    [
      [
        "Сразу исправляю, не откладывая",
        "I fix it right away instead of putting it off",
        [
          2,
          0,
          -1,
          2,
          0
        ]
      ],
      [
        "Честно признаю и объясняю, что произошло",
        "I admit it honestly and explain what happened",
        [
          0,
          2,
          1,
          1,
          0
        ]
      ],
      [
        "Разбираюсь, чему это может меня научить",
        "I work out what it can teach me",
        [
          -1,
          0,
          0,
          3,
          0
        ]
      ],
      [
        "Стараюсь не зацикливаться и могу посмеяться над собой",
        "I try not to dwell on it and can laugh at myself",
        [
          1,
          2,
          1,
          0,
          2
        ]
      ],
      [
        "Прошу помощи, если одному не справиться",
        "I ask for help if I cannot handle it alone",
        [
          -1,
          3,
          1,
          0,
          0
        ]
      ]
    ]
  ],
  [
    "Какое небольшое приключение звучит заманчивее?",
    "Which little adventure sounds most exciting?",
    [
      [
        "Ночной поезд в незнакомый город",
        "An overnight train to an unfamiliar city",
        [
          3,
          0,
          -1,
          2,
          0
        ]
      ],
      [
        "Поиск уютного кафе в тихом районе",
        "Finding a cozy café in a quiet neighborhood",
        [
          -1,
          1,
          3,
          0,
          1
        ]
      ],
      [
        "Тропа через лес или к озеру",
        "A trail through a forest or toward a lake",
        [
          2,
          -1,
          1,
          2,
          0
        ]
      ],
      [
        "Необычная выставка или музей",
        "An unusual exhibition or museum",
        [
          0,
          -1,
          0,
          3,
          2
        ]
      ],
      [
        "Фестиваль, музыка и новые знакомства",
        "A festival, music, and meeting new people",
        [
          2,
          3,
          -1,
          0,
          2
        ]
      ]
    ]
  ],
  [
    "Какую историю тебе интереснее всего читать или смотреть?",
    "What kind of story do you most enjoy reading or watching?",
    [
      [
        "Путешествие, полное открытий",
        "A journey full of discoveries",
        [
          2,
          0,
          -1,
          3,
          0
        ]
      ],
      [
        "Детектив, где важно заметить каждую улику",
        "A mystery where every clue matters",
        [
          -1,
          -1,
          0,
          3,
          0
        ]
      ],
      [
        "Тёплая история о близких и доме",
        "A warm story about loved ones and home",
        [
          -1,
          2,
          3,
          0,
          0
        ]
      ],
      [
        "История о необычном мире и его правилах",
        "A story about an unusual world and its rules",
        [
          0,
          -1,
          0,
          3,
          2
        ]
      ],
      [
        "Яркая комедия с харизматичными героями",
        "A bright comedy with charismatic characters",
        [
          1,
          3,
          0,
          0,
          2
        ]
      ]
    ]
  ],
  [
    "Когда нужно принять важное решение, ты...",
    "When you need to make an important decision, you...",
    [
      [
        "Доверяю интуиции и внутреннему ощущению",
        "Trust my intuition and gut feeling",
        [
          2,
          0,
          1,
          0,
          2
        ]
      ],
      [
        "Сравниваю плюсы, минусы и последствия",
        "Compare the pros, cons, and consequences",
        [
          -1,
          -1,
          0,
          3,
          0
        ]
      ],
      [
        "Обсуждаю варианты с теми, кому доверяю",
        "Discuss the options with people I trust",
        [
          0,
          3,
          1,
          1,
          0
        ]
      ],
      [
        "Беру паузу, чтобы всё спокойно обдумать",
        "Take a pause and think everything through",
        [
          -2,
          -1,
          2,
          2,
          0
        ]
      ],
      [
        "Выбираю то, что соответствует моим ценностям",
        "Choose what aligns with my values",
        [
          0,
          1,
          2,
          1,
          2
        ]
      ]
    ]
  ],
  [
    "Какую роль тебе приятнее занимать в команде?",
    "Which role do you enjoy most in a team?",
    [
      [
        "Тот, кто задаёт направление и вдохновляет",
        "The one who sets the direction and inspires others",
        [
          2,
          2,
          -1,
          1,
          2
        ]
      ],
      [
        "Тот, кто поддерживает и помогает довести дело до конца",
        "The one who supports everyone and gets things finished",
        [
          -1,
          2,
          3,
          0,
          0
        ]
      ],
      [
        "Тот, кто предлагает неожиданные идеи",
        "The one who comes up with unexpected ideas",
        [
          2,
          0,
          -1,
          2,
          3
        ]
      ],
      [
        "Тот, кто замечает ошибки и следит за качеством",
        "The one who spots mistakes and protects quality",
        [
          -1,
          -1,
          0,
          3,
          -1
        ]
      ],
      [
        "Тот, кто объединяет людей и сохраняет контакт",
        "The one who brings people together and keeps everyone connected",
        [
          0,
          3,
          1,
          0,
          1
        ]
      ]
    ]
  ],
  [
    "Какой символ лучше всего передаёт твоё настроение?",
    "Which symbol best captures your mood?",
    [
      [
        "Искра — энергия и желание действовать",
        "A spark — energy and the urge to act",
        [
          3,
          1,
          -1,
          1,
          1
        ]
      ],
      [
        "Перо — лёгкость и спокойствие",
        "A feather — lightness and calm",
        [
          -2,
          0,
          3,
          0,
          1
        ]
      ],
      [
        "Компас — любопытство и поиск пути",
        "A compass — curiosity and finding a path",
        [
          1,
          -1,
          0,
          3,
          1
        ]
      ],
      [
        "Чашка чая — тепло и забота",
        "A cup of tea — warmth and care",
        [
          -1,
          2,
          3,
          -1,
          0
        ]
      ],
      [
        "Звезда — индивидуальность и вдохновение",
        "A star — individuality and inspiration",
        [
          1,
          0,
          0,
          1,
          3
        ]
      ]
    ]
  ]
];

const U=id=>`https://images.unsplash.com/photo-${id}?fm=jpg&q=80&w=1080&auto=format&fit=crop&ixlib=rb-4.1.0`;

const RABBITS=[
  [
    "Голландский вислоухий (Мини-лоп)",
    "Holland Lop (Mini Lop)",
    "Хранитель уюта и объятий",
    "Keeper of Coziness & Hugs",
    [
      -2,
      2,
      3,
      -1,
      0
    ],
    [
      "Обнимашки 10/10",
      "Мастер релакса",
      "Мягкие ушки",
      "Душа компании"
    ],
    [
      "10/10 Cuddles",
      "Master of Chill",
      "Floppy Ears",
      "Heart of the Group"
    ],
    "Ты - воплощение нежности и домашнего тепла. Рядом с тобой любой стресс тает, как пломбир на солнце. Ты ценишь комфорт, вкусную еду и душевные разговоры под пледом.",
    "You are pure tenderness and homey warmth. Around you, stress melts like ice cream in the sun. You treasure comfort, good food, and heartfelt talks under a blanket.",
    "1687667326821-32409c5f2331"
  ],
  [
    "Нидерландский карликовый кролик",
    "Netherland Dwarf Rabbit",
    "Карманный энерджайзер",
    "Pocket-Sized Energizer",
    [
      3,
      1,
      -2,
      3,
      2
    ],
    [
      "Искорка в глазах",
      "Любопытный носик",
      "Быстрые лапки",
      "Характер с перчинкой"
    ],
    [
      "Sparkling Eyes",
      "Curious Nose",
      "Zoomie Paws",
      "Sassy Charm"
    ],
    "Маленький, да удаленький! В тебе кипит океан любопытства и жизнелюбия. Ты первым узнаёшь все новости, обожаешь приключения и заряжаешь окружающих своим драйвом.",
    "Small in size, huge in spirit! You bubble with curiosity and zest for life. Always the first to hear the news, you love adventures and energize everyone around you.",
    "1705903448449-a28353f07465"
  ],
  [
    "Ангорский пуховый кролик",
    "Angora Fluffy Rabbit",
    "Королевское облачко",
    "Royal Fluff Cloud",
    [
      -2,
      0,
      3,
      -1,
      3
    ],
    [
      "Эстетика во всём",
      "Невероятная мягкость",
      "Тонкая натура",
      "Любитель красоты"
    ],
    [
      "Pure Aesthetics",
      "Cloud-Soft",
      "Artistic Soul",
      "Beauty Lover"
    ],
    "Ты - настоящее произведение искусства! Ценишь эстетику, красоту и бережное отношение к себе. Иногда любишь слегка подраматизировать, но тебе это прощают за невероятное обаяние.",
    "You are a living work of art! You appreciate beauty, aesthetics, and gentle care. You may enjoy a touch of drama now and then, effortlessly forgiven for your irresistible charm.",
    "1606943095470-ad5e7de28dd9"
  ],
  [
    "Белый великан",
    "Flemish White Giant",
    "Благородный добряк",
    "Gentle Noble Giant",
    [
      -1,
      3,
      2,
      0,
      -1
    ],
    [
      "Большое сердце",
      "Надёжность",
      "Спокойная сила",
      "Верный друг"
    ],
    [
      "Big Heart",
      "Rock Solid",
      "Calm Strength",
      "Loyal Friend"
    ],
    "У тебя огромная, светлая душа и невероятное спокойствие. Друзья знают, что на тебя всегда можно положиться. Ты не суетишься по пустякам и даришь всем чувство защищённости.",
    "You have a huge, bright soul and remarkable serenity. Friends know they can always count on you. You never sweat the small stuff and make everyone feel safe.",
    "1585110396000-c9ffd4e4b308"
  ],
  [
    "Пятнистый бабочка",
    "Checkered Giant (Butterfly)",
    "Звезда вечеринок и идей",
    "Star of Parties & Ideas",
    [
      2,
      3,
      -1,
      2,
      2
    ],
    [
      "Яркая харизма",
      "Генератор веселья",
      "Лёгкость на подъём",
      "Творческий дух"
    ],
    [
      "Bright Charisma",
      "Fun Generator",
      "Spontaneous",
      "Creative Spirit"
    ],
    "С тобой никогда не бывает скучно! Твоя оригинальность и дружелюбие притягивают людей как магнит. Ты умеешь превратить даже обычный вторник в маленький праздник.",
    "Life with you is never dull! Your originality and friendliness attract people like a magnet. You can turn even an ordinary Tuesday into a mini celebration.",
    "1517750199383-5442eaf9e041"
  ],
  [
    "Дикий лесной кролик",
    "Wild Cottontail Rabbit",
    "Свободный исследователь",
    "Free-Spirited Explorer",
    [
      3,
      -2,
      -2,
      3,
      0
    ],
    [
      "Независимость",
      "Острый ум",
      "Интуиция",
      "Любовь к природе"
    ],
    [
      "Independent",
      "Sharp Mind",
      "Keen Intuition",
      "Nature Lover"
    ],
    "Ты ценишь личную свободу, тишину и собственные маршруты. Тебе не нужна шумная толпа, чтобы чувствовать себя счастливым - достаточно свежего ветра и новых горизонтов.",
    "You value personal freedom, quietude, and blazing your own trails. You do not need a noisy crowd to be happy - fresh wind and open horizons are all you need.",
    "1754531255448-9ba1ecf08fc0"
  ],
  [
    "Французский баран",
    "French Lop",
    "Философ на мягких лапках",
    "Soft-Pawed Philosopher",
    [
      -3,
      1,
      3,
      1,
      0
    ],
    [
      "Дзен-мастер",
      "Мудрость",
      "Невозмутимость",
      "Сладкий сон"
    ],
    [
      "Zen Master",
      "Quiet Wisdom",
      "Unbothered",
      "Sweet Napper"
    ],
    "Твоему спокойствию позавидуют мудрецы. Ты никуда не торопишься, умеешь находить радость в мелочах и знаешь главный секрет счастья: вовремя поесть и сладко вздремнуть.",
    "Even sages envy your calm. You never rush, find joy in small details, and know the ultimate secret of happiness: eat on time and take a sweet nap.",
    "1650290145779-e05602773fc7"
  ],
  [
    "Рыжий новозеландский кролик",
    "New Zealand Red Rabbit",
    "Солнечный оптимист",
    "Sunny Optimist",
    [
      2,
      2,
      1,
      1,
      1
    ],
    [
      "Теплота",
      "Активность",
      "Открытость",
      "Вкус к жизни"
    ],
    [
      "Warm-Hearted",
      "Active",
      "Open Mind",
      "Zest for Life"
    ],
    "Ты словно лучик весеннего солнца! В тебе идеально сочетаются активность и дружелюбие. Ты любишь вкусную еду, прогулки и искренние эмоции без лишних сложностей.",
    "You are like a ray of spring sunshine! Energy and warmth blend effortlessly in you. You love good food, outdoor walks, and genuine emotions without overcomplicating things.",
    "1792183768479-2696aeac667f"
  ],
  [
    "Серебристый шиншилловый",
    "Silver Chinchilla Rabbit",
    "Утончённый интеллектуал",
    "Refined Intellectual",
    [
      -1,
      -1,
      1,
      3,
      1
    ],
    [
      "Наблюдательность",
      "Тонкий вкус",
      "Глубина мыслей",
      "Тактичность"
    ],
    [
      "Observant",
      "Refined Taste",
      "Deep Thinker",
      "Tactful"
    ],
    "Ты умеешь замечать детали, мимо которых проходят остальные. В твоей голове всегда рождаются интересные идеи, а твоя вежливость и проницательность вызывают искреннее уважение.",
    "You notice subtle details others miss. Fascinating ideas are always brewing in your mind, and your courtesy and insight earn genuine admiration.",
    "1742299807163-0ea0e6055c21"
  ],
  [
    "Малыш хотот",
    "Dwarf Hotot",
    "Икона стиля и драмы",
    "Icon of Style & Drama",
    [
      1,
      2,
      0,
      1,
      3
    ],
    [
      "Выразительный взгляд",
      "Артистизм",
      "Уверенность",
      "Обаяние"
    ],
    [
      "Expressive Gaze",
      "Theatrical Flair",
      "Self-Assured",
      "Magnetic Charm"
    ],
    "Ты рождён сиять! Даже когда просто пьёшь чай, делаешь это так, словно снимаешься в кино. Твоя харизма и чувство юмора делают тебя незабываемым.",
    "You were born to shine! Even sipping tea looks like a scene from a classic film when you do it. Your charisma and wit make you unforgettable.",
    "1511542229800-663a99ca1817"
  ],
  [
    "Львиноголовый кролик",
    "Lionhead Rabbit",
    "Пушистый бунтарь и вдохновитель",
    "Fluffy Rebel & Muse",
    [
      2,
      1,
      0,
      2,
      3
    ],
    [
      "Пышная грива",
      "Творческий огонь",
      "Смелость",
      "Харизма"
    ],
    [
      "Fluffy Mane",
      "Creative Fire",
      "Bold Spirit",
      "Charisma"
    ],
    "Твоя яркая натура видна издалека! В тебе сочетаются смелость первооткрывателя и артистичный темперамент. Ты легко увлекаешь других своими идеями и не боишься выделяться.",
    "Your vivid personality shines from afar! You combine the daring of a pioneer with an artistic temperament, inspiring others and never fearing to stand out.",
    "1742177026965-8486196132bf"
  ],
  [
    "Королевский рекс",
    "Velvet Rex Rabbit",
    "Бархатный аристократ",
    "Velvet Aristocrat",
    [
      -1,
      1,
      2,
      1,
      3
    ],
    [
      "Бархатный характер",
      "Изящество",
      "Чувство меры",
      "Благородство"
    ],
    [
      "Velvet Touch",
      "Graceful",
      "Poised",
      "Noble Heart"
    ],
    "Ты ценишь гармонию, такт и качество во всём. Твоя сдержанная элегантность притягивает людей, а внутреннее спокойствие помогает красиво выходить из любых ситуаций.",
    "You prize harmony, tact, and quality in everything. Your understated elegance draws people in, while your inner calm helps you handle any situation gracefully.",
    "1559214369-a6b1d7919865"
  ],
  [
    "Бельгийский заяц",
    "Belgian Hare",
    "Стремительный стратег",
    "Swift Strategist",
    [
      3,
      0,
      -3,
      3,
      1
    ],
    [
      "Молниеносная реакция",
      "Азарт",
      "Острый фокус",
      "Движение вперёд"
    ],
    [
      "Lightning Reflexes",
      "Thrill-Seeker",
      "Laser Focus",
      "Forward Momentum"
    ],
    "Ты создан для высоких скоростей и больших целей! Рутина точно не для тебя: тебе важны динамика, свежие вызовы и ощущение ветра перемен.",
    "You are built for high speeds and bold goals! Routine is definitely not for you - you thrive on momentum, fresh challenges, and the wind of change.",
    "1628004968420-aae2331f98d2"
  ],
  [
    "Калифорнийский кролик",
    "Californian Rabbit",
    "Гармоничный дипломат",
    "Harmonious Diplomat",
    [
      0,
      3,
      2,
      0,
      0
    ],
    [
      "Дружелюбие",
      "Чуткость",
      "Командный дух",
      "Тепло общения"
    ],
    [
      "Friendly",
      "Empathetic",
      "Team Spirit",
      "Warm Communicator"
    ],
    "Ты умеешь найти общий язык с кем угодно! Твоя сила в искреннем интересе к людям, умении поддержать беседу и создать вокруг себя атмосферу доверия.",
    "You can find common ground with anyone! Your gift lies in genuine curiosity about people, warm conversation, and building an atmosphere of trust.",
    "1761376397827-36a10654adee"
  ],
  [
    "Немецкий пегий великан",
    "Checkered Giant Lop",
    "Душевный авантюрист",
    "Soulful Adventurer",
    [
      2,
      2,
      1,
      2,
      0
    ],
    [
      "Открытая душа",
      "Любовь к дорогам",
      "Надёжное плечо",
      "Оптимизм"
    ],
    [
      "Open Soul",
      "Road-Trip Lover",
      "Steady Shoulder",
      "Optimism"
    ],
    "В тебе живут и тяга к новым горизонтам, и любовь к уютным посиделкам у костра. Ты с радостью поддержишь любую поездку, если рядом верные друзья.",
    "Both wanderlust and a love for cozy campfire nights live inside you. You gladly jump into any road trip as long as loyal friends are along for the ride.",
    "1761024404495-f49b244caf47"
  ],
  [
    "Карликовый гермелин",
    "Polish Ermine Rabbit",
    "Тихий хранитель тайн",
    "Quiet Keeper of Secrets",
    [
      -2,
      -2,
      2,
      2,
      1
    ],
    [
      "Интровертный дзен",
      "Глубокий мир",
      "Наблюдательность",
      "Уютная норка"
    ],
    [
      "Introvert Zen",
      "Rich Inner World",
      "Keen Observer",
      "Cozy Burrow"
    ],
    "Тебе прекрасно наедине со своими мыслями, книгами и мечтами. Ты бережёшь внутренний покой, тонко чувствуешь красоту и открываешься только самым проверенным людям.",
    "You feel wonderful alone with your thoughts, books, and daydreams. You guard your inner peace, sense subtle beauty, and open up only to your most trusted circle.",
    "1591561582301-7ce6588cc286"
  ],
  [
    "Американский кролик",
    "American Rabbit",
    "Невозмутимый хранитель",
    "Steady Guardian",
    [
      -1,
      0,
      3,
      1,
      -1
    ],
    [
      "Спокойная уверенность",
      "Надёжность",
      "Терпение",
      "Тихая сила"
    ],
    [
      "Quiet Confidence",
      "Dependable",
      "Patient",
      "Quiet Strength"
    ],
    "Ты умеешь сохранять спокойствие, когда вокруг всё меняется. На тебя можно положиться: ты не обещаешь лишнего, зато внимательно относишься к тому, что действительно важно.",
    "You stay grounded when everything around you changes. People can count on you: you do not make empty promises, and you care about what truly matters.",
    "1585110396000-c9ffd4e4b308"
  ],
  [
    "Американский соболь",
    "American Sable",
    "Тёплый наблюдатель",
    "Warm Observer",
    [
      -1,
      -1,
      1,
      2,
      2
    ],
    [
      "Тонкое восприятие",
      "Сдержанное обаяние",
      "Внимание к деталям",
      "Самостоятельность"
    ],
    [
      "Perceptive",
      "Quiet Charm",
      "Detail-Oriented",
      "Independent"
    ],
    "Ты не стремишься быть в центре внимания, но многое замечаешь. В тебе сочетаются самостоятельность, хороший вкус и умение видеть красоту в неброских вещах.",
    "You do not need to be the center of attention, yet you notice a lot. Independence, good taste, and an eye for understated beauty come naturally to you.",
    "1559214369-a6b1d7919865"
  ],
  [
    "Беверен",
    "Beveren",
    "Энергичный оптимист",
    "Energetic Optimist",
    [
      3,
      1,
      -1,
      2,
      0
    ],
    [
      "Любознательность",
      "Подвижность",
      "Смелость",
      "Открытость новому"
    ],
    [
      "Curious",
      "Energetic",
      "Brave",
      "Open to New Things"
    ],
    "Тебе нравится движение и ощущение, что впереди ещё много интересного. Ты быстро загораешься новыми идеями, легко включаешься в дела и не боишься менять привычный маршрут.",
    "You love movement and the feeling that there is always something interesting ahead. New ideas excite you, you jump into things quickly, and you are not afraid to take a different route.",
    "1792183768479-2696aeac667f"
  ],
  [
    "Блан-де-Хотот",
    "Blanc de Hotot",
    "Безупречный минималист",
    "Effortless Minimalist",
    [
      0,
      -1,
      0,
      1,
      3
    ],
    [
      "Чувство стиля",
      "Точность",
      "Наблюдательность",
      "Элегантность"
    ],
    [
      "Sense of Style",
      "Precise",
      "Observant",
      "Elegant"
    ],
    "Ты ценишь выразительность без лишнего шума. Тебе нравится, когда каждая деталь на своём месте, а индивидуальность проявляется не громкими жестами, а точными акцентами.",
    "You appreciate expression without unnecessary noise. You like every detail to feel intentional, and you show your individuality through thoughtful accents rather than grand gestures.",
    "1511542229800-663a99ca1817"
  ],
  [
    "Британия Петит",
    "Britannia Petite",
    "Крошечный ураган",
    "Pocket-Sized Tornado",
    [
      3,
      -1,
      -2,
      2,
      2
    ],
    [
      "Неугомонность",
      "Быстрая реакция",
      "Азарт",
      "Независимость"
    ],
    [
      "Restless Energy",
      "Quick Reflexes",
      "Adventurous",
      "Independent"
    ],
    "В тебе помещается целая буря энергии. Ты любишь действовать самостоятельно, быстро переключаешься и легко превращаешь обычный день в маленькое приключение.",
    "You have a whole storm of energy packed inside. You enjoy doing things your own way, switch gears quickly, and can turn an ordinary day into a little adventure.",
    "1705903448449-a28353f07465"
  ],
  [
    "Шампань д’Аржан",
    "Champagne d’Argent",
    "Тихая классика",
    "Quiet Classic",
    [
      -1,
      1,
      2,
      1,
      2
    ],
    [
      "Уравновешенность",
      "Достоинство",
      "Тонкий вкус",
      "Доброжелательность"
    ],
    [
      "Balanced",
      "Graceful",
      "Refined Taste",
      "Kind"
    ],
    "Ты умеешь сочетать мягкость и внутренний стержень. Тебе близки проверенные ценности, красивые традиции и спокойная уверенность, которой не нужны доказательства.",
    "You combine gentleness with a strong inner core. You appreciate lasting values, beautiful traditions, and a quiet confidence that does not need to prove itself.",
    "1742299807163-0ea0e6055c21"
  ],
  [
    "Коричный кролик",
    "Cinnamon Rabbit",
    "Земной жизнелюб",
    "Grounded Joy-Seeker",
    [
      1,
      2,
      2,
      -1,
      1
    ],
    [
      "Жизнелюбие",
      "Душевность",
      "Практичность",
      "Тёплый характер"
    ],
    [
      "Zest for Life",
      "Warm-Hearted",
      "Practical",
      "Easygoing"
    ],
    "Ты находишь радость в простых вещах: вкусной еде, знакомых голосах и маленьких победах. С тобой легко, потому что ты умеешь ценить настоящее и не усложнять то, что можно прожить с улыбкой.",
    "You find joy in simple things: good food, familiar voices, and small wins. You are easy to be around because you appreciate the present and do not overcomplicate what can be enjoyed with a smile.",
    "1792183768479-2696aeac667f"
  ],
  [
    "Голландский кролик",
    "Dutch Rabbit",
    "Дружелюбный гармонист",
    "Friendly Harmonizer",
    [
      1,
      3,
      1,
      0,
      1
    ],
    [
      "Общительность",
      "Тактичность",
      "Доброта",
      "Командный дух"
    ],
    [
      "Sociable",
      "Tactful",
      "Kind",
      "Team Player"
    ],
    "Ты умеешь создавать ощущение, что каждому здесь есть место. Тебе важны добрые отношения, честность и уютная атмосфера, в которой люди могут быть собой.",
    "You make people feel that everyone belongs. You value kind relationships, honesty, and a welcoming atmosphere where people can be themselves.",
    "1761376397827-36a10654adee"
  ],
  [
    "Английский баран",
    "English Lop",
    "Добродушный великан",
    "Gentle Giant",
    [
      -2,
      1,
      3,
      1,
      1
    ],
    [
      "Мягкость",
      "Терпение",
      "Щедрость",
      "Верность"
    ],
    [
      "Gentle",
      "Patient",
      "Generous",
      "Loyal"
    ],
    "В тебе много душевного тепла и терпения. Ты не любишь суету, зато умеешь поддержать, выслушать и дать близким почувствовать, что рядом с тобой безопасно.",
    "You have plenty of warmth and patience. You do not enjoy unnecessary fuss, but you know how to support, listen, and make the people close to you feel safe.",
    "1650290145779-e05602773fc7"
  ],
  [
    "Английский пятнистый",
    "English Spot",
    "Неугомонный артист",
    "Playful Performer",
    [
      3,
      1,
      -1,
      2,
      2
    ],
    [
      "Энергия",
      "Любовь к движению",
      "Оригинальность",
      "Обаяние"
    ],
    [
      "Energetic",
      "Always Moving",
      "Original",
      "Charming"
    ],
    "Тебе трудно долго сидеть на месте — не потому, что ты не умеешь отдыхать, а потому, что мир постоянно подкидывает интересные поводы для движения. Ты любишь быть заметным и привносить в компанию жизнь.",
    "It is hard for you to sit still for long — not because you cannot rest, but because the world keeps offering reasons to move. You enjoy being noticed and bringing life to a group.",
    "1517750199383-5442eaf9e041"
  ],
  [
    "Флоридский белый",
    "Florida White",
    "Спокойный перфекционист",
    "Calm Perfectionist",
    [
      -1,
      0,
      2,
      2,
      -1
    ],
    [
      "Аккуратность",
      "Собранность",
      "Практичный ум",
      "Надёжность"
    ],
    [
      "Neat",
      "Composed",
      "Practical Mind",
      "Reliable"
    ],
    "Ты любишь ясность и понятные правила, но не ради контроля самого по себе. Порядок помогает тебе сосредоточиться, а внимательность к мелочам часто спасает ситуацию.",
    "You like clarity and sensible rules, but not just for the sake of control. Order helps you focus, and your attention to small details often saves the day.",
    "1585110396000-c9ffd4e4b308"
  ],
  [
    "Арлекин",
    "Harlequin",
    "Игристый экспериментатор",
    "Playful Experimenter",
    [
      2,
      2,
      -1,
      1,
      3
    ],
    [
      "Необычный взгляд",
      "Креативность",
      "Юмор",
      "Смелые идеи"
    ],
    [
      "Unusual Perspective",
      "Creative",
      "Witty",
      "Bold Ideas"
    ],
    "Ты любишь смешивать несочетаемое и находить неожиданные решения. Твоя индивидуальность проявляется в деталях, шутках и идеях, которые другим сначала кажутся странными, а потом становятся любимыми.",
    "You enjoy mixing unexpected things and finding surprising solutions. Your individuality shines through details, humor, and ideas that may seem unusual at first but soon become everyone's favorites.",
    "1742177026965-8486196132bf"
  ],
  [
    "Гималайский кролик",
    "Himalayan Rabbit",
    "Мягкий дипломат",
    "Gentle Diplomat",
    [
      -1,
      2,
      2,
      1,
      0
    ],
    [
      "Деликатность",
      "Доброжелательность",
      "Спокойствие",
      "Чуткость"
    ],
    [
      "Thoughtful",
      "Kind",
      "Calm",
      "Empathetic"
    ],
    "Ты не стремишься спорить ради победы. Тебе проще найти общий язык, услышать обе стороны и мягко вернуть разговор к тому, что действительно важно.",
    "You do not argue just to win. You would rather find common ground, hear both sides, and gently bring a conversation back to what really matters.",
    "1591561582301-7ce6588cc286"
  ],
  [
    "Джерси Вули",
    "Jersey Wooly",
    "Пушистый мечтатель",
    "Fluffy Daydreamer",
    [
      -2,
      0,
      3,
      0,
      2
    ],
    [
      "Богатое воображение",
      "Мягкий характер",
      "Любовь к уюту",
      "Чувствительность"
    ],
    [
      "Vivid Imagination",
      "Gentle Nature",
      "Cozy Soul",
      "Sensitive"
    ],
    "У тебя богатый внутренний мир, в котором всегда найдётся место для мечты. Ты ценишь мягкость, красивые мелочи и людей, рядом с которыми не нужно притворяться.",
    "You have a rich inner world with plenty of room for daydreams. You value gentleness, beautiful little things, and people around whom you never have to pretend.",
    "1606943095470-ad5e7de28dd9"
  ],
  [
    "Паломино",
    "Palomino",
    "Солнечный компаньон",
    "Sunny Companion",
    [
      2,
      3,
      1,
      0,
      0
    ],
    [
      "Открытость",
      "Оптимизм",
      "Дружелюбие",
      "Лёгкость"
    ],
    [
      "Open-Hearted",
      "Optimistic",
      "Friendly",
      "Easygoing"
    ],
    "Ты умеешь заряжать окружающих хорошим настроением, не требуя ничего взамен. Тебе нравятся люди, движение и простые радости, которыми хочется делиться.",
    "You know how to lift the mood without expecting anything in return. You enjoy people, movement, and simple pleasures that are even better when shared.",
    "1761024404495-f49b244caf47"
  ],
  [
    "Рейнский кролик",
    "Rhinelander Rabbit",
    "Свободный оригинал",
    "Free-Spirited Original",
    [
      2,
      0,
      -1,
      2,
      3
    ],
    [
      "Самобытность",
      "Воображение",
      "Смелость",
      "Любопытство"
    ],
    [
      "Individualistic",
      "Imaginative",
      "Bold",
      "Curious"
    ],
    "Ты не очень любишь готовые шаблоны. Тебе интереснее найти собственный путь, добавить необычную деталь и показать миру, что даже привычные вещи можно увидеть по-новому.",
    "You are not a fan of ready-made templates. You would rather find your own path, add an unusual detail, and show that familiar things can be seen in a new way.",
    "1628004968420-aae2331f98d2"
  ]
];

const UI={
  ru:{doc:"Кроликометр - Узнай своего внутреннего кролика",badge:"Мягкий психологический тест",title:"Кроликометр",sub:"Ответь на наводящие вопросы о своих привычках, уюте и характере - и узнай, какой ты пушистик из 32 вариантов!",m20:["Экспресс","20 вопросов"],m50:["Глубокий","50 вопросов"],start:"Начать измерение ушек",qCnt:(i,t)=>`Вопрос ${i} из ${t}`,prev:"← Назад",hint:"Выбери подходящий вариант",rst:"Пройти ещё раз",cpy:"Скопировать результат",copied:"Скопировано!",shot:"Скриншот",shotting:"Сохраняю...",shotted:"Сохранено!",share:(n,g)=>`Мой результат в Кроликометре: ${n} (${g})!`},
  en:{doc:"Bunnymeter - Discover Your Inner Bunny",badge:"Cozy Personality Quiz",title:"Bunnymeter",sub:"Answer thoughtful questions about your habits, coziness, and vibe - and discover which of 32 bunny personalities you truly are!",m20:["Express","20 questions"],m50:["Deep Dive","50 questions"],start:"Start Ear Measurement",qCnt:(i,t)=>`Question ${i} of ${t}`,prev:"← Back",hint:"Pick the option that fits you best",rst:"Take Quiz Again",cpy:"Copy Result",copied:"Copied!",shot:"Screenshot",shotting:"Saving...",shotted:"Saved!",share:(n,g)=>`My Bunnymeter result: ${n} (${g})!`}
};

const flagSvg=(id,body)=>`<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="gs-${id}" x1="12" y1="8" x2="28" y2="32" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fff" stop-opacity=".42"/><stop offset="55%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#3d354b" stop-opacity=".14"/></linearGradient><clipPath id="cp-${id}"><circle cx="20" cy="20" r="14.2"/></clipPath></defs><g clip-path="url(#cp-${id})">${body}<circle cx="20" cy="20" r="14.2" fill="url(#gs-${id})"/></g><circle cx="20" cy="20" r="14.2" stroke="#5c4d73" stroke-width="2.6"/></svg>`;
const ICONS={
  sun:`<svg viewBox="0 0 40 40" fill="none"><defs><radialGradient id="g-sun" cx="17" cy="17" r="11" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fff6cc"/><stop offset="65%" stop-color="#ffd166"/><stop offset="100%" stop-color="#ff9f1c"/></radialGradient></defs><circle cx="20" cy="20" r="8.4" fill="url(#g-sun)" stroke="#5c4d73" stroke-width="2.6"/><circle cx="17.5" cy="17.5" r="2.2" fill="#fff" opacity=".8"/><path d="M20 4.5v3.6M20 31.9v3.6M4.5 20h3.6M31.9 20h3.6M9 9l2.6 2.6M28.4 28.4L31 31M9 31l2.6-2.6M28.4 11.6L31 9" stroke="#5c4d73" stroke-width="2.8" stroke-linecap="round"/></svg>`,
  moon:`<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="g-moon" x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f3eeff"/><stop offset="55%" stop-color="#cbbdff"/><stop offset="100%" stop-color="#9b87f5"/></linearGradient></defs><path d="M31.2 25.6A12.8 12.8 0 0 1 14.4 8.8a12.8 12.8 0 1 0 16.8 16.8Z" fill="url(#g-moon)" stroke="#5c4d73" stroke-width="2.6" stroke-linejoin="round"/><path d="M28.5 7.5v4.2M26.4 9.6h4.2" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/><circle cx="23.5" cy="15" r="1.4" fill="#ff9ebb"/></svg>`,
  ru:flagSvg('ru','<rect x="5" y="5" width="30" height="10.2" fill="#fff"/><rect x="5" y="15" width="30" height="10.2" fill="#4682f0"/><rect x="5" y="25" width="30" height="10.2" fill="#ff6b8b"/>'),
  en:flagSvg('en','<rect x="5" y="5" width="30" height="30" fill="#3563c9"/><path d="M5.5 5.5l29 29M34.5 5.5l-29 29" stroke="#fff" stroke-width="5.6"/><path d="M5.5 5.5l29 29M34.5 5.5l-29 29" stroke="#ff6b8b" stroke-width="2.8"/><path d="M20 5v30M5 20h30" stroke="#fff" stroke-width="8"/><path d="M20 5v30M5 20h30" stroke="#ff6b8b" stroke-width="4.6"/>')
};

const ELEMENTS = {
  body: document.body,
  canvas: document.getElementById('fur-bg'),
  settings: document.getElementById('top-ctl'),
  settingsButton: document.getElementById('b-gear'),
  settingsMenu: document.getElementById('settings-menu'),
  themeButton: document.getElementById('b-theme'),
  languageButton: document.getElementById('b-lang'),
  modeButtons: [...document.querySelectorAll('[data-count]')],
  startScreen: document.getElementById('s-start'),
  quizScreen: document.getElementById('s-quiz'),
  resultScreen: document.getElementById('s-res'),
  badge: document.getElementById('ui-badge'),
  title: document.getElementById('ui-title'),
  subtitle: document.getElementById('ui-sub'),
  startButton: document.getElementById('b-start'),
  questionCount: document.getElementById('q-cnt'),
  questionPercent: document.getElementById('q-pct'),
  progress: document.getElementById('p-fill'),
  progressTrack: document.querySelector('.track'),
  question: document.getElementById('q-txt'),
  options: document.getElementById('opts'),
  previousButton: document.getElementById('b-prev'),
  hint: document.getElementById('ui-hint'),
  resultTag: document.getElementById('r-tag'),
  resultImage: document.getElementById('r-img'),
  resultTitle: document.getElementById('r-tit'),
  resultTraits: document.getElementById('r-tr'),
  resultDescription: document.getElementById('r-dsc'),
  restartButton: document.getElementById('b-rst'),
  copyButton: document.getElementById('b-cpy'),
  screenshotButton: document.getElementById('b-shot')
};

const CRT = '<svg viewBox="0 0 32 32" width="100%" height="100%" fill="none"><path d="M16 7C14 3 10 3 9 5c2 1 4 3 6 4 0-3 1-6 3-7 1 2 0 5-1 7 2-1 5-3 6-4-1-2-5-2-7 2Z" fill="#63d471"/><path d="M11 11c0-2.5 10-2.5 10 0l-3.8 17.5c-.3 1.3-2.1 1.3-2.4 0L11 11Z" fill="#ff8c42"/><path d="M13 14h4m-3 5h4m-3.5 5h2.3" stroke="#e0661e" stroke-width="1.6" stroke-linecap="round"/></svg>';

const STORAGE_KEY = 'bunnymeter.preferences';
const DEFAULT_PREFERENCES = { language: 'ru', darkMode: false, questionCount: 20 };

function readPreferences() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!stored || typeof stored !== 'object') return { ...DEFAULT_PREFERENCES };

    return {
      language: stored.language === 'en' ? 'en' : 'ru',
      darkMode: Boolean(stored.darkMode),
      questionCount: stored.questionCount === 50 ? 50 : 20
    };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

const preferences = readPreferences();
let rebuildFur = () => {};

const state = {
  language: preferences.language,
  darkMode: preferences.darkMode,
  questionCount: preferences.questionCount,
  questions: [],
  questionIndex: 0,
  answers: [],
  result: null,
  isAdvancing: false,
  advanceTimer: null,
  copyTimer: null,
  screenshotTimer: null
};

function savePreferences() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      language: state.language,
      darkMode: state.darkMode,
      questionCount: state.questionCount
    }));
  } catch {
    // Storage can be unavailable in private browsing or restricted contexts.
  }
}

function showScreen(screenName) {
  const screens = {
    start: ELEMENTS.startScreen,
    quiz: ELEMENTS.quizScreen,
    result: ELEMENTS.resultScreen
  };

  Object.entries(screens).forEach(([name, element]) => {
    const isActive = name === screenName;
    element.classList.toggle('act', isActive);
    element.setAttribute('aria-hidden', String(!isActive));
  });
}

function getLanguageIndex() {
  return state.language === 'en' ? 1 : 0;
}

function setSettingsOpen(isOpen) {
  ELEMENTS.settings.classList.toggle('open', isOpen);
  ELEMENTS.settingsButton.setAttribute('aria-expanded', String(isOpen));
  ELEMENTS.settingsMenu.setAttribute('aria-hidden', String(!isOpen));
  ELEMENTS.settingsMenu.inert = !isOpen;
}

function updateModeButtons() {
  ELEMENTS.modeButtons.forEach((button) => {
    const isSelected = Number(button.dataset.count) === state.questionCount;
    button.classList.toggle('sel', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
}

function applyLocale() {
  const locale = UI[state.language];
  const languageIndex = getLanguageIndex();

  document.documentElement.lang = state.language;
  document.title = locale.doc;
  ELEMENTS.badge.textContent = locale.badge;
  ELEMENTS.title.textContent = locale.title;
  ELEMENTS.subtitle.textContent = locale.sub;
  ELEMENTS.hint.textContent = locale.hint;
  ELEMENTS.startButton.textContent = locale.start;
  ELEMENTS.previousButton.textContent = locale.prev;
  ELEMENTS.restartButton.textContent = locale.rst;
  ELEMENTS.copyButton.textContent = locale.cpy;
  ELEMENTS.screenshotButton.textContent = locale.shot;

  [20, 50].forEach((count) => {
    const button = document.getElementById(`ui-m${count}`);
    const [label, detail] = locale[`m${count}`];
    button.replaceChildren(document.createTextNode(label));

    const detailElement = document.createElement('span');
    detailElement.textContent = detail;
    button.append(detailElement);
  });

  ELEMENTS.settingsButton.setAttribute('aria-label', state.language === 'ru' ? 'Настройки' : 'Settings');
  ELEMENTS.themeButton.setAttribute('aria-label', state.language === 'ru' ? 'Сменить тему' : 'Toggle theme');
  ELEMENTS.languageButton.setAttribute('aria-label', state.language === 'ru' ? 'Сменить язык' : 'Change language');
  ELEMENTS.themeButton.innerHTML = state.darkMode ? ICONS.moon : ICONS.sun;
  ELEMENTS.languageButton.innerHTML = ICONS[state.language];

  updateModeButtons();

  if (ELEMENTS.quizScreen.classList.contains('act')) {
    renderQuestion(true);
  }

  if (ELEMENTS.resultScreen.classList.contains('act') && state.result) {
    renderResult(state.result);
  }

  if (ELEMENTS.copyButton.textContent === UI.ru.copied || ELEMENTS.copyButton.textContent === UI.en.copied) {
    ELEMENTS.copyButton.textContent = locale.cpy;
  }
}

function setTheme(isDark) {
  state.darkMode = isDark;
  ELEMENTS.body.classList.toggle('dark', isDark);
  ELEMENTS.themeButton.innerHTML = isDark ? ICONS.moon : ICONS.sun;
  savePreferences();
  rebuildFur(isDark);
}

function shuffle(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function createConfetti(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;

  for (let index = 0; index < 7; index += 1) {
    const particle = document.createElement('div');
    const angle = (Math.PI * 2 * index) / 7 + (Math.random() - 0.5) * 0.6;
    const distance = 65 + Math.random() * 65;
    const rotation = Math.floor(Math.random() * 360);

    particle.className = 'crt';
    particle.innerHTML = CRT;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--ty', `${Math.sin(angle) * distance - 32}px`);
    particle.style.setProperty('--r0', `${rotation}deg`);
    particle.style.setProperty('--r1', `${rotation + (Math.random() > 0.5 ? 160 : -160)}deg`);

    document.body.append(particle);
    window.setTimeout(() => particle.remove(), 1200);
  }
}

function celebrateEvent(event, target) {
  const bounds = target?.getBoundingClientRect();
  const x = Number.isFinite(event?.clientX) && event.clientX !== 0
    ? event.clientX
    : bounds ? bounds.left + bounds.width / 2 : window.innerWidth / 2;
  const y = Number.isFinite(event?.clientY) && event.clientY !== 0
    ? event.clientY
    : bounds ? bounds.top + bounds.height / 2 : window.innerHeight / 2;

  createConfetti(x, y);
}

function renderQuestion(instant = false) {
  const question = state.questions[state.questionIndex];
  if (!question) return;

  const languageIndex = getLanguageIndex();
  const total = state.questions.length;
  const progress = Math.round((state.questionIndex / total) * 100);

  ELEMENTS.questionCount.textContent = UI[state.language].qCnt(state.questionIndex + 1, total);
  ELEMENTS.questionPercent.textContent = `${progress}%`;
  ELEMENTS.progress.style.width = `${progress}%`;
  ELEMENTS.progressTrack.setAttribute('aria-valuenow', String(progress));
  ELEMENTS.question.textContent = question[languageIndex];
  ELEMENTS.question.classList.remove('question-enter');

  if (!instant) {
    void ELEMENTS.question.offsetWidth;
    ELEMENTS.question.classList.add('question-enter');
  }

  const fragment = document.createDocumentFragment();

  question[2].forEach((option, optionIndex) => {
    const button = document.createElement('button');
    const number = document.createElement('span');
    const label = document.createElement('span');
    const isSelected = state.answers[state.questionIndex] === optionIndex;

    button.type = 'button';
    button.className = `opt${isSelected ? ' pk' : ''}`;
    button.disabled = state.isAdvancing;
    button.setAttribute('aria-pressed', String(isSelected));
    number.className = 'num';
    number.textContent = String(optionIndex + 1);
    label.textContent = option[languageIndex];

    button.append(number, label);
    button.addEventListener('click', (event) => selectAnswer(optionIndex, event));
    fragment.append(button);
  });

  ELEMENTS.options.replaceChildren(fragment);
  ELEMENTS.previousButton.disabled = state.questionIndex === 0 || state.isAdvancing;
}

function selectAnswer(optionIndex, event) {
  if (state.isAdvancing) return;

  const question = state.questions[state.questionIndex];
  if (!question || !question[2][optionIndex]) return;

  state.answers[state.questionIndex] = optionIndex;
  state.isAdvancing = true;
  celebrateEvent(event, event.currentTarget);

  ELEMENTS.options.querySelectorAll('.opt').forEach((button, index) => {
    const selected = index === optionIndex;
    button.classList.toggle('pk', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.disabled = true;
  });
  ELEMENTS.previousButton.disabled = true;

  state.advanceTimer = window.setTimeout(() => {
    state.isAdvancing = false;
    state.questionIndex += 1;

    if (state.questionIndex >= state.questions.length) {
      finishQuiz();
      return;
    }

    renderQuestion();
  }, 220);
}

function calculateResult() {
  const totals = [0, 0, 0, 0, 0];

  state.answers.forEach((answerIndex, questionIndex) => {
    const options = state.questions[questionIndex]?.[2];
    const values = options?.[answerIndex]?.[2];
    if (!options?.length || !values) return;

    // Compare each answer with the neutral average for its own question.
    const averages = totals.map((_, traitIndex) => (
      options.reduce((sum, option) => sum + option[2][traitIndex], 0) / options.length
    ));

    values.forEach((value, traitIndex) => {
      totals[traitIndex] += value - averages[traitIndex];
    });
  });

  const maximum = Math.max(...totals.map(Math.abs), 1);
  const normalized = totals.map((value) => (value / maximum) * 3);

  return RABBITS.reduce((best, rabbit) => {
    let dotProduct = 0;
    let normalizedLength = 0;
    let rabbitLength = 0;

    for (let index = 0; index < normalized.length; index += 1) {
      dotProduct += normalized[index] * rabbit[4][index];
      normalizedLength += normalized[index] ** 2;
      rabbitLength += rabbit[4][index] ** 2;
    }

    const similarity = dotProduct / (Math.sqrt(normalizedLength * rabbitLength) || 1);
    return similarity > best.similarity
      ? { similarity, rabbit }
      : best;
  }, { similarity: -Infinity, rabbit: RABBITS[0] }).rabbit;
}

function renderResult(rabbit) {
  const languageIndex = getLanguageIndex();

  ELEMENTS.resultTag.textContent = rabbit[2 + languageIndex];
  ELEMENTS.resultImage.alt = rabbit[languageIndex];
  ELEMENTS.resultImage.src = U(rabbit[9]);
  ELEMENTS.resultTitle.textContent = rabbit[languageIndex];
  ELEMENTS.resultDescription.textContent = rabbit[7 + languageIndex];

  const traits = rabbit[5 + languageIndex].map((trait) => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = trait;
    return chip;
  });

  ELEMENTS.resultTraits.replaceChildren(...traits);
}

function finishQuiz() {
  state.result = calculateResult();
  ELEMENTS.progress.style.width = '100%';
  ELEMENTS.progressTrack.setAttribute('aria-valuenow', '100');
  ELEMENTS.questionPercent.textContent = '100%';
  renderResult(state.result);
  showScreen('result');
  celebrateEvent(null, ELEMENTS.resultScreen);
}

function startQuiz(event) {
  window.clearTimeout(state.advanceTimer);
  state.questions = shuffle(QUESTIONS).slice(0, state.questionCount);
  state.questionIndex = 0;
  state.answers = [];
  state.result = null;
  state.isAdvancing = false;

  renderQuestion(true);
  showScreen('quiz');
  celebrateEvent(event, ELEMENTS.startButton);
}

function goToPreviousQuestion() {
  if (state.isAdvancing || state.questionIndex === 0) return;

  state.questionIndex -= 1;
  renderQuestion(true);
}

function restartQuiz(event) {
  window.clearTimeout(state.advanceTimer);
  state.isAdvancing = false;
  state.result = null;
  showScreen('start');
  celebrateEvent(event, ELEMENTS.restartButton);
}

async function copyResult(event) {
  if (!state.result) return;

  const locale = UI[state.language];
  const text = locale.share(
    ELEMENTS.resultTitle.textContent,
    ELEMENTS.resultTag.textContent
  );

  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = text;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      document.body.append(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand('copy');
      temporaryInput.remove();
      if (!copied) throw new Error('Clipboard access is unavailable.');
    }

    ELEMENTS.copyButton.textContent = locale.copied;
    celebrateEvent(event, ELEMENTS.copyButton);
    window.clearTimeout(state.copyTimer);
    state.copyTimer = window.setTimeout(() => {
      ELEMENTS.copyButton.textContent = UI[state.language].cpy;
    }, 1600);
  } catch (error) {
    console.error('Unable to copy the result:', error);
    ELEMENTS.copyButton.textContent = locale.cpy;
  }
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function drawWrappedText(context, text, centerX, startY, maxWidth, lineHeight) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';

  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });

  if (line) lines.push(line);
  lines.forEach((content, index) => {
    context.fillText(content, centerX, startY + index * lineHeight);
  });
}

function drawTraitChips(context, traits, centerX, startY, isDark) {
  const gap = 8;
  const chipHeight = 30;
  const maxWidth = 540;
  const chips = traits.map((trait) => ({
    text: trait,
    width: Math.min(context.measureText(trait).width + 26, maxWidth)
  }));
  const rows = [];
  let row = [];
  let rowWidth = 0;

  chips.forEach((chip) => {
    const nextWidth = row.length ? rowWidth + gap + chip.width : chip.width;
    if (row.length && nextWidth > maxWidth) {
      rows.push(row);
      row = [chip];
      rowWidth = chip.width;
    } else {
      row.push(chip);
      rowWidth = nextWidth;
    }
  });
  if (row.length) rows.push(row);

  rows.forEach((traitRow, rowIndex) => {
    const totalWidth = traitRow.reduce((sum, chip) => sum + chip.width, 0) + gap * (traitRow.length - 1);
    let x = centerX - totalWidth / 2;
    const y = startY + rowIndex * (chipHeight + 8);

    traitRow.forEach((chip) => {
      roundRect(context, x, y, chip.width, chipHeight, 11);
      context.fillStyle = isDark ? 'rgba(48,40,68,.92)' : 'rgba(255,255,255,.94)';
      context.fill();
      context.lineWidth = 1.5;
      context.strokeStyle = isDark ? '#493c69' : '#ece6fa';
      context.stroke();
      context.fillStyle = isDark ? '#f3eefc' : '#3d354b';
      context.fillText(chip.text, x + chip.width / 2, y + chipHeight / 2, chip.width - 14);
      x += chip.width + gap;
    });
  });

  return rows.length * (chipHeight + 8);
}

async function createScreenshot() {
  if (!state.result) return;

  const button = ELEMENTS.screenshotButton;
  const locale = UI[state.language];
  const languageIndex = getLanguageIndex();
  const rabbit = state.result;
  const isDark = state.darkMode;
  const width = 720;
  const height = 760;
  const pixelRatio = 2;
  const canvas = document.createElement('canvas');

  button.disabled = true;
  button.textContent = locale.shotting;
  setSettingsOpen(false);
  document.body.classList.add('capturing');

  try {
    if (document.fonts?.ready) await document.fonts.ready;
    if (ELEMENTS.resultImage.decode) {
      await ELEMENTS.resultImage.decode().catch(() => undefined);
    }

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is not supported.');

    context.scale(pixelRatio, pixelRatio);
    const background = context.createRadialGradient(width * 0.5, height * 0.35, 40, width * 0.5, height * 0.5, width * 0.85);
    const backgroundColors = isDark
      ? ['#251e35', '#1a1526', '#120e1c']
      : ['#f7edf5', '#e9dce9', '#dcd0e3'];
    backgroundColors.forEach((color, index) => background.addColorStop(index * 0.5, color));
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    const furCanvas = ELEMENTS.canvas;
    if (furCanvas.width && furCanvas.height) {
      const scale = Math.max(width / furCanvas.clientWidth, height / furCanvas.clientHeight);
      const sourceWidth = furCanvas.clientWidth * scale;
      const sourceHeight = furCanvas.clientHeight * scale;
      context.drawImage(furCanvas, (width - sourceWidth) / 2, (height - sourceHeight) / 2, sourceWidth, sourceHeight);
    }

    const card = { x: 60, y: 44, width: 600, height: 672 };
    context.save();
    context.shadowColor = isDark ? 'rgba(8,5,16,.65)' : 'rgba(82,64,112,.22)';
    context.shadowBlur = 50;
    context.shadowOffsetY = 18;
    const cardGradient = context.createRadialGradient(width / 2, height * 0.45, 60, width / 2, height * 0.45, 350);
    const cardColors = isDark
      ? ['rgba(34,28,48,.96)', 'rgba(30,24,44,.86)', 'rgba(26,20,38,.55)']
      : ['rgba(255,255,255,.97)', 'rgba(255,252,255,.88)', 'rgba(255,250,255,.55)'];
    [0, 0.78, 1].forEach((offset, index) => cardGradient.addColorStop(offset, cardColors[index]));
    roundRect(context, card.x, card.y, card.width, card.height, 46);
    context.fillStyle = cardGradient;
    context.fill();
    context.restore();

    context.textAlign = 'center';
    context.textBaseline = 'middle';

    const tag = rabbit[2 + languageIndex];
    context.font = '800 14px Nunito, sans-serif';
    const tagWidth = Math.min(context.measureText(tag).width + 34, 520);
    roundRect(context, width / 2 - tagWidth / 2, card.y + 34, tagWidth, 32, 16);
    context.fillStyle = isDark ? 'rgba(169,150,255,.2)' : 'rgba(155,135,245,.16)';
    context.fill();
    context.fillStyle = isDark ? '#a996ff' : '#9b87f5';
    context.fillText(tag, width / 2, card.y + 50, tagWidth - 16);

    const imageSize = 260;
    const imageX = width / 2 - imageSize / 2;
    const imageY = card.y + 84;
    context.save();
    context.shadowColor = 'rgba(155,135,245,.32)';
    context.shadowBlur = 28;
    context.shadowOffsetY = 12;
    roundRect(context, imageX, imageY, imageSize, imageSize, 26);
    context.fillStyle = isDark ? '#302844' : '#f8f6ff';
    context.fill();
    context.restore();

    const resultImage = ELEMENTS.resultImage;
    if (resultImage.complete && resultImage.naturalWidth) {
      context.save();
      roundRect(context, imageX, imageY, imageSize, imageSize, 26);
      context.clip();
      const scale = Math.max(imageSize / resultImage.naturalWidth, imageSize / resultImage.naturalHeight);
      const drawWidth = resultImage.naturalWidth * scale;
      const drawHeight = resultImage.naturalHeight * scale;
      context.drawImage(resultImage, imageX + (imageSize - drawWidth) / 2, imageY + (imageSize - drawHeight) / 2, drawWidth, drawHeight);
      context.restore();
    }

    roundRect(context, imageX, imageY, imageSize, imageSize, 26);
    context.lineWidth = 4;
    context.strokeStyle = 'rgba(255,255,255,.78)';
    context.stroke();

    context.fillStyle = isDark ? '#f3eefc' : '#3d354b';
    context.font = '900 30px Nunito, sans-serif';
    context.fillText(rabbit[languageIndex], width / 2, imageY + imageSize + 38, 560);

    context.font = '800 13.5px Nunito, sans-serif';
    const chipsHeight = drawTraitChips(context, rabbit[5 + languageIndex], width / 2, imageY + imageSize + 70, isDark);
    context.fillStyle = isDark ? '#b3a8c9' : '#7a708c';
    context.font = '600 15.5px Nunito, sans-serif';
    drawWrappedText(context, rabbit[7 + languageIndex], width / 2, imageY + imageSize + 70 + chipsHeight + 24, 510, 24);

    const downloadLink = document.createElement('a');
    const slug = rabbit[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'rabbit-result';
    downloadLink.download = `bunnymeter-${slug}.png`;
    downloadLink.href = canvas.toDataURL('image/png');
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    button.textContent = locale.shotted;
    celebrateEvent(null, button);
  } catch (error) {
    console.error('Unable to create the result screenshot:', error);
    button.textContent = locale.shot;
  } finally {
    document.body.classList.remove('capturing');
    button.disabled = false;
    window.clearTimeout(state.screenshotTimer);
    state.screenshotTimer = window.setTimeout(() => {
      button.textContent = UI[state.language].shot;
    }, 1600);
  }
}

function initializeBackground() {
  const canvas = ELEMENTS.canvas;
  const context = canvas.getContext('2d', { alpha: true });
  const palettes = [
    [
      ['rgba(155,134,168,.88)', 'rgba(232,220,242,.95)', '#fff'],
      ['rgba(176,132,158,.86)', 'rgba(244,212,228,.95)', '#fff8fb'],
      ['rgba(146,136,176,.86)', 'rgba(222,214,244,.95)', '#fcfaff'],
      ['rgba(166,142,158,.86)', 'rgba(238,220,232,.95)', '#fff']
    ],
    [
      ['rgba(38,30,58,.92)', 'rgba(84,68,118,.95)', '#b8a8dc'],
      ['rgba(48,28,54,.92)', 'rgba(106,66,104,.95)', '#dfb0cf'],
      ['rgba(34,32,64,.92)', 'rgba(76,72,128,.95)', '#b4b0e6'],
      ['rgba(44,32,56,.92)', 'rgba(96,72,114,.95)', '#ceb4d8']
    ]
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  let width = 0;
  let height = 0;
  let hairCount = 0;
  let hairX;
  let hairY;
  let hairAngle;
  let hairVelocity;
  let hairBaseAngle;
  let hairScale;
  let hairPalette;
  let sprites = [];
  let pointerX = -999;
  let pointerY = -999;
  let pointerVelocityX = 0;
  let pointerVelocityY = 0;
  let pointerDown = false;
  let frameId = 0;
  let dirty = true;

  function createSprites(isDark) {
    sprites = palettes[Number(isDark)].map((palette) => {
      const sprite = Object.assign(document.createElement('canvas'), { width: 26, height: 76 });
      const spriteContext = sprite.getContext('2d');
      const strands = [
        [-4.2, 68, -3.5, 14, 1.9],
        [-1.4, 73, -1.2, 4, 2.1],
        [1.6, 71, 2.2, 8, 1.9],
        [4.1, 66, 4.5, 17, 1.7]
      ];

      strands.forEach(([offsetX, bottomY, bend, topY, strandWidth]) => {
        const bottomX = 13 + offsetX;
        const topX = bottomX + bend;
        const middleY = (bottomY + topY) / 2;
        const middleX = bottomX + bend * 0.48;
        const gradient = spriteContext.createLinearGradient(0, bottomY, 0, topY);
        palette.forEach((color, index) => gradient.addColorStop(Math.min(index * 0.48, 1), color));

        [
          [isDark ? 'rgba(10,7,18,.34)' : 'rgba(92,72,110,.16)', 1.2, 2],
          [gradient, 0, 0]
        ].forEach(([fill, offsetX2, offsetY2]) => {
          spriteContext.fillStyle = fill;
          spriteContext.beginPath();
          spriteContext.moveTo(bottomX - strandWidth * 0.5 + offsetX2, bottomY);
          spriteContext.quadraticCurveTo(middleX - strandWidth * 0.28 + offsetX2, middleY, topX + offsetX2 * 0.7, topY + offsetY2);
          spriteContext.quadraticCurveTo(middleX + strandWidth * 0.28 + offsetX2, middleY, bottomX + strandWidth * 0.5 + offsetX2, bottomY);
          spriteContext.fill();
        });
      });

      return sprite;
    });
    dirty = true;
    scheduleRender();
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const spacing = width < 520 ? 11 : 12;
    const columns = Math.ceil((width + 40) / spacing);
    const rows = Math.ceil((height + 60) / spacing);
    hairCount = columns * rows;

    hairX = new Float32Array(hairCount);
    hairY = new Float32Array(hairCount);
    hairAngle = new Float32Array(hairCount);
    hairVelocity = new Float32Array(hairCount);
    hairBaseAngle = new Float32Array(hairCount);
    hairScale = new Float32Array(hairCount);
    hairPalette = new Uint8Array(hairCount);

    for (let row = 0, index = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1, index += 1) {
        hairX[index] = column * spacing + (Math.random() - 0.5) * spacing * 0.85;
        hairY[index] = row * spacing + (Math.random() - 0.5) * spacing * 0.75;
        hairAngle[index] = hairBaseAngle[index] = 0.42
          + Math.sin(hairX[index] * 0.0045 + hairY[index] * 0.003) * 0.16
          + (Math.random() - 0.5) * 0.14;
        hairScale[index] = 0.86 + Math.random() * 0.32;
        hairPalette[index] = Math.floor(Math.random() * 4);
      }
    }

    dirty = true;
    scheduleRender();
  }

  function scheduleRender() {
    if (frameId) return;
    frameId = window.requestAnimationFrame(render);
  }

  function render() {
    frameId = 0;
    if (!dirty) return;

    const radius = pointerDown ? 165 : 130;
    const radiusSquared = radius * radius;
    const pointerAngle = Math.atan2(pointerVelocityY, pointerVelocityX);
    const hasPointerMovement = Math.hypot(pointerVelocityX, pointerVelocityY) > 0.7;
    let hasMotion = false;

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);

    for (let index = 0; index < hairCount; index += 1) {
      const x = hairX[index];
      const y = hairY[index];
      let angle = hairAngle[index];
      let velocity = hairVelocity[index];
      let baseAngle = hairBaseAngle[index];

      if (Math.abs(x - pointerX) < radius && Math.abs(y - pointerY) < radius) {
        const deltaX = x - pointerX;
        const deltaY = y - pointerY;
        const distanceSquared = deltaX * deltaX + deltaY * deltaY;

        if (distanceSquared < radiusSquared) {
          const strength = (1 - Math.sqrt(distanceSquared) / radius) * (pointerDown ? 2.2 : 1.6);
          const targetAngle = (hasPointerMovement ? pointerAngle : Math.atan2(deltaY, deltaX)) + Math.PI / 2;
          let difference = targetAngle - angle;

          if (difference > Math.PI) difference -= Math.PI * 2;
          else if (difference < -Math.PI) difference += Math.PI * 2;

          velocity += difference * 0.34 * strength;
          if (pointerDown) baseAngle += (targetAngle - baseAngle) * 0.16 * strength;
        }
      }

      if (Math.abs(baseAngle - angle) > 0.002 || Math.abs(velocity) > 0.002) {
        velocity = (velocity + (baseAngle - angle) * 0.15) * 0.74;
        angle += velocity;
        hairAngle[index] = angle;
        hairVelocity[index] = velocity;
        hairBaseAngle[index] = baseAngle;
        hasMotion = true;
      }

      const scale = hairScale[index];
      const cosine = Math.cos(angle) * scale;
      const sine = Math.sin(angle) * scale;
      context.setTransform(
        cosine * pixelRatio,
        sine * pixelRatio,
        -sine * pixelRatio,
        cosine * pixelRatio,
        x * pixelRatio,
        y * pixelRatio
      );
      const sprite = sprites[hairPalette[index]];
      if (sprite) context.drawImage(sprite, -13, -73);
    }

    dirty = !reducedMotion && (hasMotion || pointerDown);
    pointerVelocityX *= 0.75;
    pointerVelocityY *= 0.75;

    if (dirty) scheduleRender();
  }

  function handlePointerMove(event) {
    if (pointerX > -500) {
      pointerVelocityX = (event.clientX - pointerX) * 0.75;
      pointerVelocityY = (event.clientY - pointerY) * 0.75;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;
    dirty = true;
    scheduleRender();
  }

  function handlePointerDown(event) {
    pointerDown = true;
    handlePointerMove(event);
  }

  function handlePointerUp() {
    pointerDown = false;
    pointerVelocityX = 0;
    pointerVelocityY = 0;
    dirty = true;
    scheduleRender();
  }

  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('pointerup', handlePointerUp, { passive: true });
  window.addEventListener('pointercancel', handlePointerUp, { passive: true });
  window.addEventListener('blur', handlePointerUp);
  window.addEventListener('resize', resizeCanvas, { passive: true });

  rebuildFur = createSprites;
  resizeCanvas();
  createSprites(state.darkMode);
}

function bindEvents() {
  ELEMENTS.settingsButton.addEventListener('click', (event) => {
    event.stopPropagation();
    setSettingsOpen(!ELEMENTS.settings.classList.contains('open'));
  });

  ELEMENTS.settingsMenu.addEventListener('click', (event) => event.stopPropagation());
  document.addEventListener('click', (event) => {
    if (!ELEMENTS.settings.contains(event.target)) setSettingsOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setSettingsOpen(false);
  });

  ELEMENTS.themeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    setTheme(!state.darkMode);
    celebrateEvent(event, ELEMENTS.themeButton);
  });

  ELEMENTS.languageButton.addEventListener('click', (event) => {
    event.stopPropagation();
    state.language = state.language === 'ru' ? 'en' : 'ru';
    savePreferences();
    applyLocale();
    celebrateEvent(event, ELEMENTS.languageButton);
  });

  ELEMENTS.modeButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      state.questionCount = Number(button.dataset.count);
      updateModeButtons();
      savePreferences();
      celebrateEvent(event, button);
    });
  });

  ELEMENTS.startButton.addEventListener('click', startQuiz);
  ELEMENTS.previousButton.addEventListener('click', goToPreviousQuestion);
  ELEMENTS.restartButton.addEventListener('click', restartQuiz);
  ELEMENTS.copyButton.addEventListener('click', copyResult);
  ELEMENTS.screenshotButton.addEventListener('click', createScreenshot);
}

function initialize() {
  ELEMENTS.body.classList.toggle('dark', state.darkMode);
  showScreen('start');
  initializeBackground();
  bindEvents();
  applyLocale();
  setSettingsOpen(false);
}

initialize();
