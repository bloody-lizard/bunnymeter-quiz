/* Bunnymeter — data */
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

const U=id=>/^(https?:\/\/|images\/|\.\/|\/)/.test(id)?id:`https://images.unsplash.com/photo-${id}?fm=jpg&q=80&w=1080&auto=format&fit=crop&ixlib=rb-4.1.0`;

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
    "https://upload.wikimedia.org/wikipedia/commons/6/66/Holland_Lop_Bunny_Standing_On_Her_Back_Feet.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%93%D0%BE%D0%BB%D0%BB%D0%B0%D0%BD%D0%B4%D1%81%D0%BA%D0%B8%D0%B9_%D0%B2%D0%B8%D1%81%D0%BB%D0%BE%D1%83%D1%85%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Holland_Lop"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/5/5f/Rabbit-with-grass.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D1%80%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2%D1%8B%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Netherland_Dwarf_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/8/88/Fluffy_white_bunny_rabbit.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%90%D0%BD%D0%B3%D0%BE%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Angora_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/3/34/Lapin_geant_des_flandres.JPG",
    [
      "https://ru.wikipedia.org/wiki/%D0%91%D0%B5%D0%BB%D1%8C%D0%B3%D0%B8%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D1%84%D0%BB%D0%B0%D0%BD%D0%B4%D1%80",
      "https://en.wikipedia.org/wiki/Flemish_Giant_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/Nemecky_oborovity_strakos.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%B1%D0%BE%D1%87%D0%BA%D0%B0_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/Checkered_Giant_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/5/51/Rabbit_checking_out_a_Thistle_-_Flickr_-_Becky_Matsubara.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%90%D0%BC%D0%B5%D1%80%D0%B8%D0%BA%D0%B0%D0%BD%D1%81%D0%BA%D0%B8%D0%B5_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%B8",
      "https://en.wikipedia.org/wiki/Cottontail_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/8/8e/Loprabbit.JPG",
    [
      "https://ru.wikipedia.org/wiki/%D0%A4%D1%80%D0%B0%D0%BD%D1%86%D1%83%D0%B7%D1%81%D0%BA%D0%B8%D0%B9_%D0%B1%D0%B0%D1%80%D0%B0%D0%BD_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/French_Lop"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/0/0a/Kaninchen1.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%9D%D0%BE%D0%B2%D0%BE%D0%B7%D0%B5%D0%BB%D0%B0%D0%BD%D0%B4%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/New_Zealand_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/6/65/Domestic_Chinchilla_rabbit.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%A8%D0%B8%D0%BD%D1%88%D0%B8%D0%BB%D0%BB%D0%B0_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/Chinchilla_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/d/dc/DH_CR.jpeg",
    [
      "https://en.wikipedia.org/wiki/Dwarf_Hotot",
      "https://en.wikipedia.org/wiki/Dwarf_Hotot"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/6/6d/Lionhead_rabbit_Dobby.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%9B%D1%8C%D0%B2%D0%B8%D0%BD%D0%BE%D0%B3%D0%BE%D0%BB%D0%BE%D0%B2%D1%8B%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Lionhead_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/7/7c/Broken_Castor_Rex_Rabbit.JPG",
    [
      "https://ru.wikipedia.org/wiki/%D0%A0%D0%B5%D0%BA%D1%81_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/Rex_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/9/9c/Hasenkaninchen.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%91%D0%B5%D0%BB%D1%8C%D0%B3%D0%B8%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%B7%D0%B0%D1%8F%D1%86",
      "https://en.wikipedia.org/wiki/Belgian_Hare"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/0/06/Kr%C3%B3liki_kalifornijskie_666.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D0%BB%D0%B8%D1%84%D0%BE%D1%80%D0%BD%D0%B8%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Californian_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/Nemecky_oborovity_strakos.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%B1%D0%BE%D1%87%D0%BA%D0%B0_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/Checkered_Giant_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/Rabbit_-_Polish_breed_-_White_with_Red_Eyes_-_from_Japan.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Polish_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/8/86/RabbitAmericanWhite.jpg",
    [
      "https://en.wikipedia.org/wiki/American_rabbit",
      "https://en.wikipedia.org/wiki/American_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/7/78/American_Sable.png",
    [
      "https://en.wikipedia.org/wiki/American_Sable",
      "https://en.wikipedia.org/wiki/American_Sable"
    ]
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
    "https://images.pexels.com/photos/326012/pexels-photo-326012.jpeg?auto=compress&cs=tinysrgb&w=960",
    [
      "https://ru.wikipedia.org/wiki/%D0%91%D0%B5%D0%B2%D0%B5%D1%80%D0%B5%D0%BD_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/Beveren_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/1/18/Hotot_Rabbit%21.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%91%D0%BB%D0%B0%D0%BD-%D0%B4%D0%B5-%D0%A5%D0%BE%D1%82%D0%BE",
      "https://en.wikipedia.org/wiki/Blanc_de_Hotot"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/3/33/Black_Britannia_Petite_Rabbit_zoomed_in_shot.jpg",
    [
      "https://en.wikipedia.org/wiki/Britannia_Petite_rabbit",
      "https://en.wikipedia.org/wiki/Britannia_Petite_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/9/9a/Jeuneslapinsargent%C3%A9s.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D1%80%D0%B5%D0%B1%D1%80%D0%B8%D1%81%D1%82%D1%8B%D0%B9_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/Argent%C3%A9_rabbit"
    ]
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
    "https://images.pexels.com/photos/372166/pexels-photo-372166.jpeg?auto=compress&cs=tinysrgb&w=960",
    [
      "https://en.wikipedia.org/wiki/Cinnamon_rabbit",
      "https://en.wikipedia.org/wiki/Cinnamon_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/4/48/American_Grand_Champion_Dutch_Rabbit.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%93%D0%BE%D0%BB%D0%BB%D0%B0%D0%BD%D0%B4%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Dutch_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/0/05/English_Lop.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%90%D0%BD%D0%B3%D0%BB%D0%B8%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%B1%D0%B0%D1%80%D0%B0%D0%BD",
      "https://en.wikipedia.org/wiki/English_Lop"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/8/89/English_Spot_Black.JPG",
    [
      "https://ru.wikipedia.org/wiki/%D0%90%D0%BD%D0%B3%D0%BB%D0%B8%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D1%8F%D1%82%D0%BD%D0%B8%D1%81%D1%82%D1%8B%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/English_Spot"
    ]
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
    "https://images.pexels.com/photos/1510543/pexels-photo-1510543.jpeg?auto=compress&cs=tinysrgb&w=960",
    [
      "https://en.wikipedia.org/wiki/Florida_White",
      "https://en.wikipedia.org/wiki/Florida_White"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/a/ae/Harlequin_Rabbits.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%90%D1%80%D0%BB%D0%B5%D0%BA%D0%B8%D0%BD_(%D0%BF%D0%BE%D1%80%D0%BE%D0%B4%D0%B0_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2)",
      "https://en.wikipedia.org/wiki/Harlequin_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/f/f6/Himalayan_Body_Type.JPG",
    [
      "https://ru.wikipedia.org/wiki/%D0%93%D0%B8%D0%BC%D0%B0%D0%BB%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Himalayan_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/0/0c/Jersey_Wooly.JPG",
    [
      "https://en.wikipedia.org/wiki/Jersey_Wooly",
      "https://en.wikipedia.org/wiki/Jersey_Wooly"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/0/0a/PalBuckSide-small.jpg",
    [
      "https://en.wikipedia.org/wiki/Palomino_rabbit",
      "https://en.wikipedia.org/wiki/Palomino_rabbit"
    ]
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
    "https://upload.wikimedia.org/wikipedia/commons/5/59/Rhinelander.jpg",
    [
      "https://ru.wikipedia.org/wiki/%D0%A0%D0%B5%D0%B9%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%BE%D0%BB%D0%B8%D0%BA",
      "https://en.wikipedia.org/wiki/Rhinelander_rabbit"
    ]
  ],
  [
    "Американский фаззи-лоп",
    "American Fuzzy Lop",
    "Мягкое облачко оптимизма",
    "Soft Cloud of Optimism",
    [
      1,
      2,
      3,
      0,
      2
    ],
    [
      "Доброта",
      "Мечтательность",
      "Уют",
      "Дружелюбие"
    ],
    [
      "Kindness",
      "Dreamy",
      "Cozy",
      "Friendly"
    ],
    "Ты умеешь создавать вокруг себя атмосферу тепла и лёгкости. Люди тянутся к тебе за поддержкой, а самые обычные дни рядом с тобой превращаются в маленькие праздники.",
    "You create an atmosphere of warmth and ease wherever you go. People come to you for support, and ordinary days turn into little celebrations when you are around.",
    "https://upload.wikimedia.org/wikipedia/commons/a/a4/Conejillo_de_indias.jpg",
    [
      "https://en.wikipedia.org/wiki/American_Fuzzy_Lop",
      "https://en.wikipedia.org/wiki/American_Fuzzy_Lop"
    ]
  ],
  [
    "Бежевый кролик",
    "Beige Rabbit",
    "Спокойный наблюдатель",
    "Calm Observer",
    [
      2,
      0,
      1,
      3,
      1
    ],
    [
      "Наблюдательность",
      "Уравновешенность",
      "Внимательность",
      "Терпение"
    ],
    [
      "Observant",
      "Balanced",
      "Attentive",
      "Patient"
    ],
    "Ты замечаешь детали, которые пропускают другие, и не спешишь с выводами. Твоя сила — в спокойствии и умении слушать, поэтому рядом с тобой всем становится легче.",
    "You notice details others miss and never rush to conclusions. Your strength lies in calm and attentive listening, so people feel lighter around you.",
    "https://upload.wikimedia.org/wikipedia/commons/f/ff/Lustic2.JPG",
    [
      "https://en.wikipedia.org/wiki/Beige_rabbit",
      "https://en.wikipedia.org/wiki/Beige_rabbit"
    ]
  ],
  [
    "Бланш де Буска",
    "Blanc de Bouscat",
    "Благородная простота",
    "Noble Simplicity",
    [
      1,
      1,
      0,
      2,
      3
    ],
    [
      "Элегантность",
      "Сдержанность",
      "Надёжность",
      "Чувство меры"
    ],
    [
      "Elegant",
      "Reserved",
      "Reliable",
      "Balanced"
    ],
    "Ты предпочитаешь качество количеству и умеешь выглядеть уверенно без лишнего шума. Твоя сдержанность — не холодность, а признак внутренней силы и хорошего вкуса.",
    "You prefer quality over quantity and look confident without making noise. Your reserve is not coldness but a sign of inner strength and good taste.",
    "https://upload.wikimedia.org/wikipedia/commons/6/68/G%C3%A9ant_blanc_du_Bouscat_femelle_2.jpg",
    [
      "https://en.wikipedia.org/wiki/Blanc_de_Bouscat",
      "https://en.wikipedia.org/wiki/Blanc_de_Bouscat"
    ]
  ],
  [
    "Голубой кролик Синт-Никласа",
    "Blue of Sint-Niklaas",
    "Тихая глубина",
    "Quiet Depth",
    [
      3,
      0,
      2,
      1,
      2
    ],
    [
      "Глубина",
      "Загадочность",
      "Верность",
      "Спокойствие"
    ],
    [
      "Deep",
      "Mysterious",
      "Loyal",
      "Calm"
    ],
    "В тебе есть загадка, которую хочется разгадывать постепенно. Ты не раскрываешь всё сразу, но те, кому доверяешь, знают: на тебя можно положиться.",
    "There is a mystery to you that people enjoy uncovering slowly. You do not reveal everything at once, but those you trust know they can rely on you.",
    "https://upload.wikimedia.org/wikipedia/commons/9/9f/BlvSN.jpg",
    [
      "https://en.wikipedia.org/wiki/Blue_of_Sint-Niklaas",
      "https://en.wikipedia.org/wiki/Blue_of_Sint-Niklaas"
    ]
  ],
  [
    "Бурбонский серый кролик",
    "Bourbonnais Grey",
    "Деревенская мудрость",
    "Countryside Wisdom",
    [
      0,
      1,
      1,
      2,
      3
    ],
    [
      "Практичность",
      "Спокойствие",
      "Верность традициям",
      "Теплота"
    ],
    [
      "Practical",
      "Grounded",
      "Traditional",
      "Warm"
    ],
    "Ты ценишь простые и проверенные вещи: вкусный ужин, неспешную беседу и надёжных друзей. В твоём обществе легко почувствовать себя как дома.",
    "You value simple, proven things: a good dinner, unhurried conversation, and dependable friends. Being around you feels like coming home.",
    "https://upload.wikimedia.org/wikipedia/commons/c/c9/Lapin-gris-du-bourbonnais_SDA2014.JPG",
    [
      "https://en.wikipedia.org/wiki/Bourbonnais_Grey",
      "https://en.wikipedia.org/wiki/Bourbonnais_Grey"
    ]
  ],
  [
    "Британский великан",
    "British Giant",
    "Большое доброе сердце",
    "Big Kind Heart",
    [
      2,
      2,
      0,
      1,
      1
    ],
    [
      "Великодушие",
      "Уверенность",
      "Забота",
      "Надёжность"
    ],
    [
      "Generous",
      "Confident",
      "Caring",
      "Reliable"
    ],
    "У тебя большая душа и широкие жесты. Ты естественно берёшь на себя ответственность и защищаешь тех, кто слабее, не ожидая награды.",
    "You have a big heart and generous gestures. You naturally take responsibility and protect those who are weaker without expecting a reward.",
    "https://upload.wikimedia.org/wikipedia/commons/7/73/British_Giant_rabbit_-_geograph.org.uk_-_163223.jpg",
    [
      "https://en.wikipedia.org/wiki/British_Giant_rabbit",
      "https://en.wikipedia.org/wiki/British_Giant_rabbit"
    ]
  ],
  [
    "Кашемировый баран",
    "Cashmere Lop",
    "Нежная роскошь",
    "Gentle Luxury",
    [
      0,
      2,
      3,
      1,
      2
    ],
    [
      "Мягкость",
      "Чувственность",
      "Уют",
      "Эмпатия"
    ],
    [
      "Soft",
      "Sensitive",
      "Cozy",
      "Empathetic"
    ],
    "Ты умеешь заботиться о других и замечать их настроение без слов. Твоя нежность — это не слабость, а особый талант делать мир вокруг комфортнее.",
    "You know how to care for others and sense their mood without words. Your gentleness is not weakness but a special talent for making the world more comfortable.",
    "https://upload.wikimedia.org/wikipedia/commons/c/cf/CashmereLop.JPG",
    [
      "https://en.wikipedia.org/wiki/Cashmere_Lop",
      "https://en.wikipedia.org/wiki/Cashmere_Lop"
    ]
  ],
  [
    "Континентальный великан",
    "Continental Giant",
    "Масштаб мечты",
    "Larger-Than-Life Dreamer",
    [
      2,
      3,
      0,
      0,
      2
    ],
    [
      "Амбициозность",
      "Энергия",
      "Открытость",
      "Обаяние"
    ],
    [
      "Ambitious",
      "Energetic",
      "Open",
      "Charismatic"
    ],
    "Ты мыслишь крупно и не боишься занимать пространство. Твоя энергия заражает окружающих, а смелые идеи у тебя обычно превращаются в реальные планы.",
    "You think big and are not afraid to take up space. Your energy is contagious, and your bold ideas usually turn into real plans.",
    "https://upload.wikimedia.org/wikipedia/commons/c/cd/Continental_Giant_rabbit.jpg",
    [
      "https://en.wikipedia.org/wiki/Continental_Giant_rabbit",
      "https://en.wikipedia.org/wiki/Continental_Giant_rabbit"
    ]
  ],
  [
    "Чешский красный кролик",
    "Czech Red Rabbit",
    "Яркий темперамент",
    "Bright Temperament",
    [
      1,
      2,
      0,
      2,
      1
    ],
    [
      "Страстность",
      "Смелость",
      "Прямота",
      "Энергичность"
    ],
    [
      "Passionate",
      "Bold",
      "Direct",
      "Energetic"
    ],
    "Ты живёшь на полную и не любишь полутонов. Твоя прямота подкупает, а огонёк в глазах помогает тебе зажигать даже самое сонное общество.",
    "You live life to the fullest and dislike half-measures. Your directness is disarming, and the spark in your eyes can wake up even the sleepiest room.",
    "https://upload.wikimedia.org/wikipedia/commons/e/e3/Czech_Red_Rabbit.jpg",
    [
      "https://en.wikipedia.org/wiki/Czech_Red_rabbit",
      "https://en.wikipedia.org/wiki/Czech_Red_rabbit"
    ]
  ],
  [
    "Далматин",
    "Dalmatian Rabbit",
    "Пятнистый характер",
    "Spotted Personality",
    [
      2,
      1,
      0,
      3,
      0
    ],
    [
      "Оригинальность",
      "Любопытство",
      "Смелость",
      "Лёгкость"
    ],
    [
      "Original",
      "Curious",
      "Bold",
      "Easygoing"
    ],
    "Ты не боишься выделяться и обожаешь новые впечатления. Твоя жизнь похожа на пёструю картину: много красок, неожиданных поворотов и ярких знакомств.",
    "You are not afraid to stand out and love new experiences. Your life looks like a colourful painting: plenty of shades, surprises, and vivid acquaintances.",
    "https://upload.wikimedia.org/wikipedia/commons/5/52/Dalmatian_rex_rabbit.jpg",
    [
      "https://en.wikipedia.org/wiki/Dalmatian_(rabbit)",
      "https://en.wikipedia.org/wiki/Dalmatian_(rabbit)"
    ]
  ],
  [
    "Кролик острова Эндерби",
    "Enderby Island Rabbit",
    "Редкая независимость",
    "Rare Independence",
    [
      3,
      0,
      0,
      2,
      1
    ],
    [
      "Самостоятельность",
      "Стойкость",
      "Спокойствие",
      "Загадочность"
    ],
    [
      "Independent",
      "Resilient",
      "Calm",
      "Mysterious"
    ],
    "Ты привык полагаться на себя и сохраняешь хладнокровие в непростых ситуациях. Твоя независимость не отталкивает, а восхищает — с тобой интересно и спокойно.",
    "You rely on yourself and stay cool in difficult situations. Your independence does not push people away; it impresses them, and you are both interesting and calming to be around.",
    "https://upload.wikimedia.org/wikipedia/commons/3/31/Enderby_Island_Rabbit_Closeup.jpg",
    [
      "https://en.wikipedia.org/wiki/Enderby_Island_rabbit",
      "https://en.wikipedia.org/wiki/Enderby_Island_rabbit"
    ]
  ],
  [
    "Фов де Бургонь",
    "Fauve de Bourgogne",
    "Солнечный непоседа",
    "Sunny Busybody",
    [
      1,
      3,
      0,
      1,
      1
    ],
    [
      "Жизнерадостность",
      "Любопытство",
      "Общительность",
      "Оптимизм"
    ],
    [
      "Cheerful",
      "Curious",
      "Sociable",
      "Optimistic"
    ],
    "Ты заряжаешь окружающих хорошим настроением и везде находишь что-то интересное. Твоя любознательность и лёгкий нрав делают тебя душой любой компании.",
    "You charge people with good mood and find something interesting everywhere. Your curiosity and easygoing nature make you the heart of any group.",
    "https://upload.wikimedia.org/wikipedia/commons/5/5f/GVB_ram.jpg",
    [
      "https://en.wikipedia.org/wiki/Fauve_de_Bourgogne",
      "https://en.wikipedia.org/wiki/Fauve_de_Bourgogne"
    ]
  ],
  [
    "Фе де Марбург",
    "Fee de Marbourg",
    "Тонкая натура",
    "Delicate Nature",
    [
      2,
      0,
      3,
      1,
      2
    ],
    [
      "Чувствительность",
      "Элегантность",
      "Наблюдательность",
      "Мечтательность"
    ],
    [
      "Sensitive",
      "Elegant",
      "Observant",
      "Dreamy"
    ],
    "Ты тонко чувствуешь красоту и настроение момента. Тебе важны гармония и детали, а твоя мечтательность помогает видеть волшебство в повседневности.",
    "You are finely attuned to beauty and the mood of the moment. Harmony and details matter to you, and your dreaminess helps you see magic in everyday life.",
    "https://upload.wikimedia.org/wikipedia/commons/b/b2/Marburger_Feh_20061027.jpg",
    [
      "https://en.wikipedia.org/wiki/Fee_de_Marbourg",
      "https://en.wikipedia.org/wiki/Fee_de_Marbourg"
    ]
  ],
  [
    "Французская ангора",
    "French Angora",
    "Воздушное вдохновение",
    "Airy Inspiration",
    [
      0,
      2,
      3,
      0,
      3
    ],
    [
      "Творческость",
      "Мягкость",
      "Мечтательность",
      "Утончённость"
    ],
    [
      "Creative",
      "Gentle",
      "Dreamy",
      "Refined"
    ],
    "Ты обладаешь утончённым вкусом и богатым воображением. В твоём мире много идей, красок и полутонов, а мягкость характера сочетается с удивительной внутренней стойкостью.",
    "You have refined taste and a rich imagination. Your world is full of ideas, colours, and nuances, while your gentle nature hides surprising inner strength.",
    "https://upload.wikimedia.org/wikipedia/commons/3/36/FrenchAngora.jpg",
    [
      "https://en.wikipedia.org/wiki/Angora_rabbit",
      "https://en.wikipedia.org/wiki/Angora_rabbit"
    ]
  ],
  [
    "Немецкий баран",
    "German Lop",
    "Уравновешенная сила",
    "Balanced Strength",
    [
      1,
      1,
      2,
      2,
      1
    ],
    [
      "Надёжность",
      "Спокойствие",
      "Доброта",
      "Основательность"
    ],
    [
      "Reliable",
      "Calm",
      "Kind",
      "Steady"
    ],
    "Ты не суетишься по пустякам и умеешь быть опорой для близких. Твоя основательность и ровный характер внушают доверие с первой встречи.",
    "You do not fuss over trifles and know how to be a pillar for your loved ones. Your steadiness and even temper inspire trust from the first meeting.",
    "https://upload.wikimedia.org/wikipedia/commons/e/e9/Deutsche_Widder.JPG",
    [
      "https://en.wikipedia.org/wiki/German_Lop",
      "https://en.wikipedia.org/wiki/German_Lop"
    ]
  ],
  [
    "Готландский кролик",
    "Gotland Rabbit",
    "Душа природы",
    "Free Spirit of Nature",
    [
      3,
      1,
      0,
      1,
      2
    ],
    [
      "Свободолюбие",
      "Любознательность",
      "Выносливость",
      "Простота"
    ],
    [
      "Freedom-loving",
      "Curious",
      "Hardy",
      "Unpretentious"
    ],
    "Ты чувствуешь себя лучше всего на просторе и не любишь лишних рамок. Твоя естественность и выносливость помогают тебе легко адаптироваться к любым переменам.",
    "You feel best with room to roam and dislike unnecessary boundaries. Your naturalness and resilience help you adapt easily to any change.",
    "https://upload.wikimedia.org/wikipedia/commons/0/01/Gotlandskanin_Vallby.jpg",
    [
      "https://en.wikipedia.org/wiki/Gotland_rabbit",
      "https://en.wikipedia.org/wiki/Gotland_rabbit"
    ]
  ],
  [
    "Гаванский кролик",
    "Havana Rabbit",
    "Тёплый шоколадный характер",
    "Warm Chocolate Charm",
    [
      1,
      1,
      2,
      1,
      3
    ],
    [
      "Теплота",
      "Обаяние",
      "Верность",
      "Чувственность"
    ],
    [
      "Warm",
      "Charming",
      "Loyal",
      "Sensual"
    ],
    "Ты как чашка горячего какао в холодный вечер: согреваешь, успокаиваешь и оставляешь приятное послевкусие. Близкие ценят твою преданность и мягкий юмор.",
    "You are like a mug of hot cocoa on a cold evening: warming, comforting, and leaving a pleasant aftertaste. Loved ones treasure your loyalty and gentle humour.",
    "https://upload.wikimedia.org/wikipedia/commons/9/99/OtisHavana.jpg",
    [
      "https://en.wikipedia.org/wiki/Havana_rabbit",
      "https://en.wikipedia.org/wiki/Havana_rabbit"
    ]
  ],
  [
    "Сатиновая ангора",
    "Satin Angora",
    "Шёлковая мечта",
    "Silky Dream",
    [
      0,
      2,
      2,
      0,
      3
    ],
    [
      "Нежность",
      "Изящество",
      "Творческость",
      "Чувствительность"
    ],
    [
      "Gentle",
      "Graceful",
      "Creative",
      "Sensitive"
    ],
    "Ты производишь впечатление чего-то редкого и красивого. В тебе сочетаются мягкость и творческая искра, а твоя чувствительность помогает замечать прекрасное там, где другие видят обыденность.",
    "You come across as something rare and beautiful. Softness and a creative spark meet in you, and your sensitivity helps you notice beauty where others see the ordinary.",
    "https://upload.wikimedia.org/wikipedia/commons/9/93/Satinangora.jpg",
    [
      "https://en.wikipedia.org/wiki/Angora_rabbit",
      "https://en.wikipedia.org/wiki/Angora_rabbit"
    ]
  ],
  [
    "Мини-лоп",
    "Mini Lop",
    "Компактное обаяние",
    "Compact Charm",
    [
      1,
      2,
      2,
      1,
      2
    ],
    [
      "Дружелюбие",
      "Энергичность",
      "Любопытство",
      "Уют"
    ],
    [
      "Friendly",
      "Energetic",
      "Curious",
      "Cozy"
    ],
    "Ты компанейский, подвижный и всегда рад новым знакомствам. В тебе много энергии, но при этом ты умеешь создавать вокруг себя атмосферу домашнего тепла.",
    "You are sociable, lively, and always happy to meet someone new. You have plenty of energy, yet you still create a cosy, homey atmosphere around you.",
    "https://upload.wikimedia.org/wikipedia/commons/7/79/Mini_Lop_Rabbit_Front_View.jpg",
    [
      "https://en.wikipedia.org/wiki/Mini_Lop",
      "https://en.wikipedia.org/wiki/Mini_Lop"
    ]
  ],
  [
    "Мини-рекс",
    "Mini Rex",
    "Бархатное прикосновение",
    "Velvet Touch",
    [
      1,
      1,
      3,
      0,
      2
    ],
    [
      "Мягкость",
      "Элегантность",
      "Чувственность",
      "Спокойствие"
    ],
    [
      "Soft",
      "Elegant",
      "Sensual",
      "Calm"
    ],
    "Ты умеешь наслаждаться моментом и ценишь приятные тактильные мелочи. Твой мягкий, ровный характер притягивает людей, которым нужно немного тепла и покоя.",
    "You know how to enjoy the moment and appreciate pleasant little things. Your soft, even temper attracts people who need a little warmth and peace.",
    "https://upload.wikimedia.org/wikipedia/commons/6/60/Fast_Track%2C_Lilac_Mini_Rex.jpg",
    [
      "https://en.wikipedia.org/wiki/Mini_Rex",
      "https://en.wikipedia.org/wiki/Mini_Rex"
    ]
  ],
  [
    "Миниатюрный львиный баран",
    "Miniature Lion Lop",
    "Маленький лев с добрым сердцем",
    "Little Lion with a Big Heart",
    [
      1,
      2,
      1,
      2,
      1
    ],
    [
      "Смелость",
      "Обаяние",
      "Верность",
      "Игривость"
    ],
    [
      "Brave",
      "Charming",
      "Loyal",
      "Playful"
    ],
    "В тебе сочетаются львиная смелость и мягкое обаяние. Ты не боишься отстаивать своё, но делаешь это с улыбкой, поэтому тебе трудно отказать.",
    "You combine lion-like courage with gentle charm. You are not afraid to stand your ground, but you do it with a smile, which makes you hard to resist.",
    "https://upload.wikimedia.org/wikipedia/commons/4/49/Barrow_Bunnies_PJ.jpg",
    [
      "https://en.wikipedia.org/wiki/Miniature_Lion_Lop",
      "https://en.wikipedia.org/wiki/Miniature_Lion_Lop"
    ]
  ],
  [
    "Серебристый лис",
    "Silver Fox Rabbit",
    "Хитрый дипломат",
    "Clever Diplomat",
    [
      2,
      1,
      1,
      3,
      1
    ],
    [
      "Сообразительность",
      "Тактичность",
      "Надёжность",
      "Выдержка"
    ],
    [
      "Clever",
      "Tactful",
      "Reliable",
      "Composed"
    ],
    "Ты умеешь находить общий язык с самыми разными людьми и ловко сглаживать острые углы. За твоей дипломатичностью стоят острый ум и умение хранить верность.",
    "You know how to get along with all sorts of people and smooth over sharp edges. Behind your diplomacy lie a sharp mind and a strong sense of loyalty.",
    "https://upload.wikimedia.org/wikipedia/en/6/6b/Tasha_the_Silver_Fox_March_2020.JPG",
    [
      "https://en.wikipedia.org/wiki/Silver_Fox_rabbit",
      "https://en.wikipedia.org/wiki/Silver_Fox_rabbit"
    ]
  ],
  [
    "Серебристая куница",
    "Silver Marten Rabbit",
    "Элегантный стратег",
    "Elegant Strategist",
    [
      2,
      1,
      1,
      2,
      2
    ],
    [
      "Стратегическое мышление",
      "Сдержанность",
      "Элегантность",
      "Целеустремлённость"
    ],
    [
      "Strategic",
      "Reserved",
      "Elegant",
      "Driven"
    ],
    "Ты предпочитаешь действовать наверняка и редко говоришь лишнего. Твоя элегантная сдержанность и умение планировать делают тебя сильным союзником и интересным собеседником.",
    "You prefer to act with certainty and rarely say too much. Your elegant reserve and planning skills make you a strong ally and an interesting companion.",
    "https://upload.wikimedia.org/wikipedia/en/7/75/Silver_Marten_rabbit.jpg",
    [
      "https://en.wikipedia.org/wiki/Silver_Marten_rabbit",
      "https://en.wikipedia.org/wiki/Silver_Marten_rabbit"
    ]
  ],
  [
    "Серебристый кролик",
    "Silver Rabbit",
    "Сияющая скромность",
    "Radiant Modesty",
    [
      1,
      1,
      2,
      1,
      2
    ],
    [
      "Скромность",
      "Доброта",
      "Уравновешенность",
      "Чувство прекрасного"
    ],
    [
      "Modest",
      "Kind",
      "Balanced",
      "Aesthetic"
    ],
    "Ты не стремишься быть в центре внимания, но тебя невозможно не заметить. Твоя спокойная доброта и чувство прекрасного делают мир вокруг немного светлее.",
    "You do not seek the spotlight, yet you are impossible not to notice. Your quiet kindness and sense of beauty make the world around you a little brighter.",
    "https://upload.wikimedia.org/wikipedia/commons/2/2a/Silver_Rabbit.jpg",
    [
      "https://en.wikipedia.org/wiki/Silver_rabbit",
      "https://en.wikipedia.org/wiki/Silver_rabbit"
    ]
  ],
  [
    "Швейцарская лисица",
    "Swiss Fox",
    "Энергичный оригинал",
    "Energetic Original",
    [
      1,
      3,
      0,
      1,
      2
    ],
    [
      "Активность",
      "Оригинальность",
      "Любознательность",
      "Напористость"
    ],
    [
      "Active",
      "Original",
      "Curious",
      "Driven"
    ],
    "Ты любишь движение, новые идеи и нестандартные решения. Твоя напористость сочетается с любопытством, поэтому скучно с тобой точно не бывает.",
    "You love movement, fresh ideas, and unconventional solutions. Your drive is paired with curiosity, so life is never boring around you.",
    "https://upload.wikimedia.org/wikipedia/commons/b/b6/Voskonijn-Feh.jpg",
    [
      "https://en.wikipedia.org/wiki/Swiss_Fox",
      "https://en.wikipedia.org/wiki/Swiss_Fox"
    ]
  ],
  [
    "Сатиновый кролик",
    "Satin Rabbit",
    "Гладкий и уверенный",
    "Smooth and Confident",
    [
      2,
      1,
      2,
      2,
      1
    ],
    [
      "Уверенность",
      "Элегантность",
      "Практичность",
      "Обаяние"
    ],
    [
      "Confident",
      "Elegant",
      "Practical",
      "Charming"
    ],
    "Ты производишь впечатление человека, который знает, чего хочет. Твоя уверенность сочетается с практичностью и мягким обаянием, поэтому окружающие чувствуют себя рядом с тобой надёжно.",
    "You come across as someone who knows what they want. Your confidence blends with practicality and gentle charm, so people feel secure around you.",
    "https://upload.wikimedia.org/wikipedia/commons/a/af/Satin-Kaninchen_hasenfarbig.JPG",
    [
      "https://en.wikipedia.org/wiki/List_of_rabbit_breeds",
      "https://en.wikipedia.org/wiki/List_of_rabbit_breeds"
    ]
  ],
  [
    "Мини-сатин",
    "Mini Satin",
    "Компактная элегантность",
    "Compact Elegance",
    [
      1,
      1,
      2,
      1,
      2
    ],
    [
      "Утончённость",
      "Дружелюбие",
      "Аккуратность",
      "Спокойствие"
    ],
    [
      "Refined",
      "Friendly",
      "Neat",
      "Calm"
    ],
    "Ты ценишь порядок и гармонию, но при этом остаёшься открытым к людям. В твоей компании легко и спокойно: ты замечаешь красивые детали и умеешь порадовать близких.",
    "You value order and harmony while staying open to people. Being around you feels easy and calm: you notice beautiful details and know how to delight your loved ones.",
    "https://upload.wikimedia.org/wikipedia/commons/4/4d/3_nains_satin_chamois_-_ivoire_-_noir.JPG",
    [
      "https://en.wikipedia.org/wiki/List_of_rabbit_breeds",
      "https://en.wikipedia.org/wiki/List_of_rabbit_breeds"
    ]
  ],
  [
    "Трианта",
    "Thrianta",
    "Огненная увлечённость",
    "Fiery Passion",
    [
      1,
      2,
      0,
      3,
      1
    ],
    [
      "Увлечённость",
      "Яркость",
      "Решительность",
      "Энергичность"
    ],
    [
      "Passionate",
      "Vibrant",
      "Decisive",
      "Energetic"
    ],
    "Ты вкладываешь душу в то, что любишь, и не умеешь делать всё вполсилы. Твоя яркая энергия и решительность вдохновляют окружающих действовать смелее.",
    "You put your whole heart into what you love and never do things halfway. Your vibrant energy and decisiveness inspire others to act more boldly.",
    "https://upload.wikimedia.org/wikipedia/commons/2/2d/Thrianta.JPG",
    [
      "https://en.wikipedia.org/wiki/Thrianta",
      "https://en.wikipedia.org/wiki/Thrianta"
    ]
  ],
  [
    "Трёхцветный голландский кролик",
    "Tri Coloured Dutch",
    "Гармония контрастов",
    "Harmony of Contrasts",
    [
      1,
      2,
      1,
      1,
      2
    ],
    [
      "Многогранность",
      "Тактичность",
      "Жизнерадостность",
      "Баланс"
    ],
    [
      "Versatile",
      "Tactful",
      "Cheerful",
      "Balanced"
    ],
    "Ты легко находишь баланс между разными сторонами жизни и умеешь ладить с непохожими людьми. В тебе сочетаются яркость и такт, поэтому ты одинаково хорош в шумной компании и в тихом кругу.",
    "You easily balance different sides of life and get along with very different people. Brightness and tact coexist in you, so you thrive both in a noisy crowd and in a quiet circle.",
    "https://upload.wikimedia.org/wikipedia/commons/0/03/Tri-Coloured_Dutch.JPG",
    [
      "https://en.wikipedia.org/wiki/Tri_Coloured_Dutch",
      "https://en.wikipedia.org/wiki/Tri_Coloured_Dutch"
    ]
  ],
  [
    "Венский кролик",
    "Vienna Rabbit",
    "Сияющий аристократ",
    "Radiant Aristocrat",
    [
      2,
      1,
      2,
      2,
      2
    ],
    [
      "Аристократизм",
      "Доброжелательность",
      "Уверенность",
      "Чувство стиля"
    ],
    [
      "Aristocratic",
      "Kind-hearted",
      "Confident",
      "Stylish"
    ],
    "Ты обладаешь врождённым чувством стиля и держишься с достоинством. При этом твоя доброжелательность делает тебя доступным и приятным в общении, а не холодным снобом.",
    "You have an innate sense of style and carry yourself with dignity. At the same time, your kindness makes you approachable and pleasant to talk to, never a cold snob.",
    "https://upload.wikimedia.org/wikipedia/commons/2/26/Weisser_Wiener.JPG",
    [
      "https://en.wikipedia.org/wiki/Vienna_rabbit",
      "https://en.wikipedia.org/wiki/Vienna_rabbit"
    ]
  ],
  [
    "Аляскинский кролик",
    "Alaska Rabbit",
    "Элегантная загадка",
    "Elegant Enigma",
    [
      3,
      0,
      1,
      2,
      1
    ],
    [
      "Загадочность",
      "Сдержанность",
      "Наблюдательность",
      "Стойкость"
    ],
    [
      "Enigmatic",
      "Reserved",
      "Observant",
      "Resilient"
    ],
    "Ты не спешишь раскрывать карты и производишь впечатление человека с внутренним стержнем. Твоя сдержанность и наблюдательность помогают тебе видеть суть вещей и людей.",
    "You do not rush to show your hand and come across as someone with real inner strength. Your reserve and observant nature help you see the essence of things and people.",
    "https://upload.wikimedia.org/wikipedia/commons/7/7a/Alaska_schwarz.jpg",
    [
      "https://en.wikipedia.org/wiki/Alaska_rabbit",
      "https://en.wikipedia.org/wiki/Alaska_rabbit"
    ]
  ],
  [
    "Меллерудский кролик",
    "Mellerud Rabbit",
    "Северный самобытный характер",
    "Northern Original",
    [
      2,
      0,
      1,
      1,
      3
    ],
    [
      "Самобытность",
      "Спокойствие",
      "Выносливость",
      "Верность корням"
    ],
    [
      "Original",
      "Calm",
      "Hardy",
      "Grounded"
    ],
    "Ты не гонишься за модой и остаёшься верен себе. Твоя спокойная выносливость и самобытность делают тебя надёжным другом и редким, интересным человеком.",
    "You do not chase trends and stay true to yourself. Your quiet resilience and originality make you a dependable friend and a rare, interesting person.",
    "https://upload.wikimedia.org/wikipedia/commons/6/68/Mellerud_rabbit.jpeg",
    [
      "https://en.wikipedia.org/wiki/Mellerud_rabbit",
      "https://en.wikipedia.org/wiki/Mellerud_rabbit"
    ]
  ]
];

const UI={
  ru:{doc:"Кроликометр - Узнай своего внутреннего кролика",badge:"Мягкий психологический тест",title:"Кроликометр",sub:"Ответь на наводящие вопросы о своих привычках, уюте и характере - и узнай, какой ты пушистик из 32 вариантов!",m20:["Экспресс","20 вопросов"],m50:["Глубокий","50 вопросов"],start:"Начать измерение ушек",qCnt:(i,t)=>`Вопрос ${i} из ${t}`,prev:"Назад",hint:"Выбери подходящий вариант",rst:"Пройти ещё раз",cpy:"Скопировать результат",copied:"Скопировано!",shot:"Скриншот",shotting:"Сохраняю...",shotted:"Сохранено!",share:(n,g)=>`Мой результат в Кроликометре: ${n} (${g})!`},
  en:{doc:"Bunnymeter - Discover Your Inner Bunny",badge:"Cozy Personality Quiz",title:"Bunnymeter",sub:"Answer thoughtful questions about your habits, coziness, and vibe - and discover which of 32 bunny personalities you truly are!",m20:["Express","20 questions"],m50:["Deep Dive","50 questions"],start:"Start Ear Measurement",qCnt:(i,t)=>`Question ${i} of ${t}`,prev:"Back",hint:"Pick the option that fits you best",rst:"Take Quiz Again",cpy:"Copy Result",copied:"Copied!",shot:"Screenshot",shotting:"Saving...",shotted:"Saved!",share:(n,g)=>`My Bunnymeter result: ${n} (${g})!`}
};
