const PRODUCTS = [
  {
    "id": "1",
    "slug": "koltso-aurora-585",
    "name": "Кольцо Aurora 585",
    "category": "rings",
    "metal": "gold",
    "purity": "585",
    "insert": "diamond",
    "price": 189900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "isNew": true,
    "description": "Элегантное золотое кольцо с бриллиантом. Классический дизайн, который подчеркнёт вашу индивидуальность.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Бриллиант 0.1 ct",
      "Вес": "2.5 г",
      "Ширина шинки": "2 мм"
    },
    "images": [
      "assets/fo1.jpg"
    ]
  },
  {
    "id": "2",
    "slug": "koltso-luna-gold",
    "name": "Кольцо Luna Gold",
    "category": "rings",
    "metal": "gold",
    "purity": "750",
    "insert": "zirconia",
    "price": 245900,
    "oldPrice": 299900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "isSale": true,
    "description": "Изысканное кольцо из золота 750 пробы с фианитами. Роскошный блеск для особых моментов.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Вставка": "Фианит",
      "Вес": "3.2 г",
      "Ширина шинки": "3 мм"
    },
    "images": [
      "assets/fo2.jpg"
    ]
  },
  {
    "id": "3",
    "slug": "koltso-minimal-silver",
    "name": "Кольцо Minimal Silver",
    "category": "rings",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 24900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "description": "Минималистичное серебряное кольцо. Идеальный выбор на каждый день.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Без вставки",
      "Вес": "1.8 г",
      "Ширина шинки": "2 мм"
    },
    "images": [
      "assets/fo3.jpg"
    ]
  },
  {
    "id": "4",
    "slug": "koltso-stella-585",
    "name": "Кольцо Stella 585",
    "category": "rings",
    "metal": "gold",
    "purity": "585",
    "insert": "diamond",
    "price": 329900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "isNew": true,
    "description": "Роскошное кольцо с россыпью бриллиантов. Создано для тех, кто ценит истинную красоту.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Бриллианты 0.25 ct",
      "Вес": "4.1 г",
      "Ширина шинки": "4 мм"
    },
    "images": [
      "assets/fo4.jpg"
    ]
  },
  {
    "id": "5",
    "slug": "koltso-wave-silver",
    "name": "Кольцо Wave Silver",
    "category": "rings",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 34900,
    "oldPrice": 44900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "isSale": true,
    "description": "Серебряное кольцо с волнообразным дизайном и фианитами.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Вес": "2.2 г",
      "Ширина шинки": "3 мм"
    },
    "images": [
      "assets/fo5.jpg"
    ]
  },
  {
    "id": "6",
    "slug": "koltso-eternal-750",
    "name": "Кольцо Eternal 750",
    "category": "rings",
    "metal": "gold",
    "purity": "750",
    "insert": "diamond",
    "price": 399900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "isNew": true,
    "description": "Обручальное кольцо премиум-класса с бриллиантовой дорожкой.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Вставка": "Бриллианты 0.5 ct",
      "Вес": "5.0 г",
      "Ширина шинки": "4 мм"
    },
    "images": [
      "assets/fo6.jpg"
    ]
  },
  {
    "id": "7",
    "slug": "koltso-classic-585",
    "name": "Кольцо Classic 585",
    "category": "rings",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 89900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "description": "Классическое обручальное кольцо без вставок. Символ вечной любви.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Без вставки",
      "Вес": "3.0 г",
      "Ширина шинки": "4 мм"
    },
    "images": [
      "assets/fo7.jpg"
    ]
  },
  {
    "id": "8",
    "slug": "koltso-bloom-585",
    "name": "Кольцо Bloom 585",
    "category": "rings",
    "metal": "gold",
    "purity": "585",
    "insert": "zirconia",
    "price": 129900,
    "sizes": [
      15,
      16,
      17,
      18
    ],
    "description": "Кольцо с флоральным мотивом и сияющими фианитами.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Фианит",
      "Вес": "2.8 г",
      "Ширина шинки": "8 мм"
    },
    "images": [
      "assets/fo8.jpg"
    ]
  },
  {
    "id": "9",
    "slug": "sergi-luna-silver",
    "name": "Серьги Luna Silver",
    "category": "earrings",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 29900,
    "isNew": true,
    "description": "Элегантные серебряные серьги-пусеты с фианитами в форме луны.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Вес": "2.0 г",
      "Тип застёжки": "Пусет"
    },
    "images": [
      "assets/fo9.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "10",
    "slug": "sergi-cascade-gold",
    "name": "Серьги Cascade Gold",
    "category": "earrings",
    "metal": "gold",
    "purity": "585",
    "insert": "diamond",
    "price": 289900,
    "description": "Длинные золотые серьги с каскадом бриллиантов.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Бриллианты 0.3 ct",
      "Вес": "4.5 г",
      "Тип застёжки": "Английский замок"
    },
    "images": [
      "assets/fo10.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "11",
    "slug": "sergi-pearl-drop",
    "name": "Серьги Pearl Drop",
    "category": "earrings",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 149900,
    "oldPrice": 189900,
    "isSale": true,
    "description": "Изящные серьги-капли из золота с жемчужным напылением.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Без вставки",
      "Вес": "3.2 г",
      "Тип застёжки": "Английский замок"
    },
    "images": [
      "assets/fo11.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "12",
    "slug": "sergi-star-silver",
    "name": "Серьги Star Silver",
    "category": "earrings",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 24900,
    "isNew": true,
    "description": "Серебряные серьги-звёзды с мерцающими фианитами.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Вес": "1.8 г",
      "Тип застёжки": "Пусет"
    },
    "images": [
      "assets/fo12.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "13",
    "slug": "sergi-hoop-gold",
    "name": "Серьги Hoop Gold",
    "category": "earrings",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 89900,
    "description": "Классические золотые серьги-кольца. Универсальный аксессуар.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Без вставки",
      "Вес": "2.5 г",
      "Диаметр": "25 мм"
    },
    "images": [
      "assets/fo13.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "14",
    "slug": "sergi-diamond-stud",
    "name": "Серьги Diamond Stud",
    "category": "earrings",
    "metal": "gold",
    "purity": "750",
    "insert": "diamond",
    "price": 349900,
    "isNew": true,
    "description": "Классические пусеты с бриллиантами. Вечная классика.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Вставка": "Бриллианты 0.4 ct",
      "Вес": "1.5 г",
      "Тип застёжки": "Пусет с силиконом"
    },
    "images": [
      "assets/fo14.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "15",
    "slug": "sergi-chain-silver",
    "name": "Серьги Chain Silver",
    "category": "earrings",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 19900,
    "oldPrice": 29900,
    "isSale": true,
    "description": "Серебряные серьги с цепочками. Стильный минимализм.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Без вставки",
      "Вес": "1.5 г",
      "Длина": "45 мм"
    },
    "images": [
      "assets/fo15.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "16",
    "slug": "sergi-floral-gold",
    "name": "Серьги Floral Gold",
    "category": "earrings",
    "metal": "gold",
    "purity": "585",
    "insert": "zirconia",
    "price": 169900,
    "description": "Золотые серьги с цветочным дизайном и фианитами.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Фианит",
      "Вес": "3.8 г",
      "Тип застёжки": "Английский замок"
    },
    "images": [
      "assets/fo16.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "17",
    "slug": "podveska-shine",
    "name": "Подвеска Shine",
    "category": "pendants",
    "metal": "gold",
    "purity": "585",
    "insert": "diamond",
    "price": 129900,
    "isNew": true,
    "description": "Сияющая подвеска с центральным бриллиантом.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Бриллиант 0.15 ct",
      "Вес": "1.2 г"
    },
    "images": [
      "assets/fo17.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "18",
    "slug": "podveska-heart-silver",
    "name": "Подвеска Heart Silver",
    "category": "pendants",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 19900,
    "description": "Романтичная серебряная подвеска в форме сердца.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Вес": "1.0 г"
    },
    "images": [
      "assets/fo18.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "19",
    "slug": "podveska-infinity-gold",
    "name": "Подвеска Infinity Gold",
    "category": "pendants",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 69900,
    "oldPrice": 89900,
    "isSale": true,
    "description": "Золотая подвеска \"Бесконечность\". Символ вечной любви.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Без вставки",
      "Вес": "0.9 г"
    },
    "images": [
      "assets/fo19.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "20",
    "slug": "podveska-cross-750",
    "name": "Подвеска Cross 750",
    "category": "pendants",
    "metal": "gold",
    "purity": "750",
    "insert": "diamond",
    "price": 189900,
    "description": "Элегантный крестик из золота 750 пробы с бриллиантами.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Вставка": "Бриллианты 0.2 ct",
      "Вес": "1.8 г"
    },
    "images": [
      "assets/fo20.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "21",
    "slug": "podveska-star-silver",
    "name": "Подвеска Star Silver",
    "category": "pendants",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 14900,
    "isNew": true,
    "description": "Изящная серебряная звёздочка с фианитами.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Вес": "0.8 г"
    },
    "images": [
      "assets/fo21.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "22",
    "slug": "podveska-pearl-drop",
    "name": "Подвеска Pearl Drop",
    "category": "pendants",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 79900,
    "description": "Подвеска-капля с жемчужным покрытием.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Жемчуг",
      "Вес": "1.5 г"
    },
    "images": [
      "assets/fo22.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "23",
    "slug": "podveska-initial-gold",
    "name": "Подвеска Initial Gold",
    "category": "pendants",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 59900,
    "description": "Персонализированная подвеска с буквой.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Без вставки",
      "Вес": "0.7 г"
    },
    "images": [
      "assets/fo23.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "24",
    "slug": "podveska-moon-silver",
    "name": "Подвеска Moon Silver",
    "category": "pendants",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 12900,
    "oldPrice": 19900,
    "isSale": true,
    "description": "Серебряная подвеска в форме полумесяца.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Без вставки",
      "Вес": "0.6 г"
    },
    "images": [
      "assets/fo24.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "25",
    "slug": "tsep-anchor-gold",
    "name": "Цепь Anchor Gold",
    "category": "chains",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 149900,
    "description": "Классическая золотая цепь якорного плетения.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Плетение": "Якорное",
      "Длина": "50 см",
      "Вес": "5.0 г"
    },
    "images": [
      "assets/fo25.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "26",
    "slug": "tsep-snake-silver",
    "name": "Цепь Snake Silver",
    "category": "chains",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 29900,
    "isNew": true,
    "description": "Серебряная цепь \"змейка\". Элегантный минимализм.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Плетение": "Снейк",
      "Длина": "45 см",
      "Вес": "4.5 г"
    },
    "images": [
      "assets/fo26.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "27",
    "slug": "tsep-bismark-gold",
    "name": "Цепь Bismark Gold",
    "category": "chains",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 289900,
    "description": "Массивная золотая цепь плетения \"Бисмарк\".",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Плетение": "Бисмарк",
      "Длина": "55 см",
      "Вес": "12.0 г"
    },
    "images": [
      "assets/fo27.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "28",
    "slug": "tsep-figaro-silver",
    "name": "Цепь Figaro Silver",
    "category": "chains",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 24900,
    "oldPrice": 34900,
    "isSale": true,
    "description": "Серебряная цепь плетения \"Фигаро\".",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Плетение": "Фигаро",
      "Длина": "50 см",
      "Вес": "5.0 г"
    },
    "images": [
      "assets/fo28.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "29",
    "slug": "tsep-rope-gold",
    "name": "Цепь Rope Gold",
    "category": "chains",
    "metal": "gold",
    "purity": "750",
    "insert": "none",
    "price": 349900,
    "isNew": true,
    "description": "Золотая цепь \"верёвка\" премиум-класса.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Плетение": "Верёвка",
      "Длина": "50 см",
      "Вес": "8.0 г"
    },
    "images": [
      "assets/fo29.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "30",
    "slug": "tsep-box-silver",
    "name": "Цепь Box Silver",
    "category": "chains",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 19900,
    "description": "Серебряная цепь венецианского плетения.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Плетение": "Венецианское",
      "Длина": "45 см",
      "Вес": "3.5 г"
    },
    "images": [
      "assets/fo30.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "31",
    "slug": "tsep-curb-gold",
    "name": "Цепь Curb Gold",
    "category": "chains",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 199900,
    "description": "Золотая цепь панцирного плетения.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Плетение": "Панцирное",
      "Длина": "55 см",
      "Вес": "7.5 г"
    },
    "images": [
      "assets/fo31.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "32",
    "slug": "tsep-link-silver",
    "name": "Цепь Link Silver",
    "category": "chains",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 34900,
    "description": "Серебряная цепь крупного звена.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Плетение": "Крупное звено",
      "Длина": "50 см",
      "Вес": "8.0 г"
    },
    "images": [
      "assets/fo32.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "33",
    "slug": "braslet-tennis-gold",
    "name": "Браслет Tennis Gold",
    "category": "bracelets",
    "metal": "gold",
    "purity": "585",
    "insert": "diamond",
    "price": 399900,
    "isNew": true,
    "description": "Теннисный браслет с бриллиантовой дорожкой.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Бриллианты 1.0 ct",
      "Длина": "18 см",
      "Вес": "8.0 г"
    },
    "images": [
      "assets/fo33.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "34",
    "slug": "braslet-chain-silver",
    "name": "Браслет Chain Silver",
    "category": "bracelets",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 24900,
    "description": "Серебряный браслет-цепочка. Универсальный дизайн.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Без вставки",
      "Длина": "19 см",
      "Вес": "5.0 г"
    },
    "images": [
      "assets/fo34.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "35",
    "slug": "braslet-bangle-gold",
    "name": "Браслет Bangle Gold",
    "category": "bracelets",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 189900,
    "oldPrice": 229900,
    "isSale": true,
    "description": "Жёсткий золотой браслет. Классика, которая никогда не выйдет из моды.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Без вставки",
      "Диаметр": "65 мм",
      "Вес": "10.0 г"
    },
    "images": [
      "assets/fo35.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "36",
    "slug": "braslet-charm-silver",
    "name": "Браслет Charm Silver",
    "category": "bracelets",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 34900,
    "description": "Серебряный браслет с подвесками и фианитами.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Длина": "18 см",
      "Вес": "6.0 г"
    },
    "images": [
      "assets/fo36.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "37",
    "slug": "braslet-link-gold",
    "name": "Браслет Link Gold",
    "category": "bracelets",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 129900,
    "description": "Золотой браслет крупного звена.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Без вставки",
      "Длина": "19 см",
      "Вес": "6.5 г"
    },
    "images": [
      "assets/fo37.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "38",
    "slug": "braslet-cuff-silver",
    "name": "Браслет Cuff Silver",
    "category": "bracelets",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 29900,
    "isNew": true,
    "description": "Широкий серебряный браслет-манжета.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Без вставки",
      "Ширина": "25 мм",
      "Вес": "15.0 г"
    },
    "images": [
      "assets/fo38.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "39",
    "slug": "braslet-diamond-gold",
    "name": "Браслет Diamond Gold",
    "category": "bracelets",
    "metal": "gold",
    "purity": "750",
    "insert": "diamond",
    "price": 499900,
    "description": "Эксклюзивный браслет с крупными бриллиантами.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Вставка": "Бриллианты 1.5 ct",
      "Длина": "18 см",
      "Вес": "12.0 г"
    },
    "images": [
      "assets/fo39.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "40",
    "slug": "braslet-pearl-silver",
    "name": "Браслет Pearl Silver",
    "category": "bracelets",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 39900,
    "oldPrice": 49900,
    "isSale": true,
    "description": "Серебряный браслет с жемчугом.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Жемчуг",
      "Длина": "18 см",
      "Вес": "7.0 г"
    },
    "images": [
      "assets/fo40.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "41",
    "slug": "komplekt-aurora-gold",
    "name": "Комплект Aurora Gold",
    "category": "sets",
    "metal": "gold",
    "purity": "585",
    "insert": "diamond",
    "price": 489900,
    "isNew": true,
    "description": "Роскошный комплект: серьги + кольцо + подвеска с бриллиантами.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Бриллианты 0.5 ct",
      "Состав": "Серьги, кольцо, подвеска",
      "Общий вес": "8.0 г"
    },
    "images": [
      "assets/fo41.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "42",
    "slug": "komplekt-luna-silver",
    "name": "Комплект Luna Silver",
    "category": "sets",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 54900,
    "description": "Серебряный комплект \"Луна\": серьги + подвеска.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Состав": "Серьги, подвеска",
      "Общий вес": "4.0 г"
    },
    "images": [
      "assets/fo42.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "43",
    "slug": "komplekt-wedding-750",
    "name": "Комплект Wedding 750",
    "category": "sets",
    "metal": "gold",
    "purity": "750",
    "insert": "diamond",
    "price": 799900,
    "description": "Свадебный комплект премиум-класса: два кольца с бриллиантами.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Вставка": "Бриллианты 1.0 ct",
      "Состав": "2 обручальных кольца",
      "Общий вес": "10.0 г"
    },
    "images": [
      "assets/fo43.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "44",
    "slug": "komplekt-classic-silver",
    "name": "Комплект Classic Silver",
    "category": "sets",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 44900,
    "oldPrice": 59900,
    "isSale": true,
    "description": "Классический серебряный комплект: серьги + браслет.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Без вставки",
      "Состав": "Серьги, браслет",
      "Общий вес": "6.0 г"
    },
    "images": [
      "assets/fo44.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "45",
    "slug": "komplekt-star-gold",
    "name": "Комплект Star Gold",
    "category": "sets",
    "metal": "gold",
    "purity": "585",
    "insert": "zirconia",
    "price": 289900,
    "isNew": true,
    "description": "Звёздный комплект: серьги + подвеска + кольцо.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Фианит",
      "Состав": "Серьги, подвеска, кольцо",
      "Общий вес": "6.5 г"
    },
    "images": [
      "assets/fo45.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "46",
    "slug": "komplekt-pearl-gold",
    "name": "Комплект Pearl Gold",
    "category": "sets",
    "metal": "gold",
    "purity": "585",
    "insert": "none",
    "price": 249900,
    "description": "Жемчужный комплект: серьги + подвеска.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Жемчуг",
      "Состав": "Серьги, подвеска",
      "Общий вес": "5.0 г"
    },
    "images": [
      "assets/fo46.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "47",
    "slug": "komplekt-minimal-silver",
    "name": "Комплект Minimal Silver",
    "category": "sets",
    "metal": "silver",
    "purity": "925",
    "insert": "none",
    "price": 39900,
    "description": "Минималистичный серебряный комплект для повседневной носки.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Без вставки",
      "Состав": "Серьги, кольцо",
      "Общий вес": "4.5 г"
    },
    "images": [
      "assets/fo47.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "48",
    "slug": "komplekt-diamond-750",
    "name": "Комплект Diamond 750",
    "category": "sets",
    "metal": "gold",
    "purity": "750",
    "insert": "diamond",
    "price": 999900,
    "description": "Эксклюзивный бриллиантовый комплект премиум-класса.",
    "characteristics": {
      "Металл": "Золото 750 пробы",
      "Вставка": "Бриллианты 2.0 ct",
      "Состав": "Серьги, кольцо, подвеска, браслет",
      "Общий вес": "18.0 г"
    },
    "images": [
      "assets/fo48.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "49",
    "slug": "komplekt-heart-gold",
    "name": "Комплект Heart Gold",
    "category": "sets",
    "metal": "gold",
    "purity": "585",
    "insert": "zirconia",
    "price": 189900,
    "oldPrice": 239900,
    "isSale": true,
    "description": "Романтичный комплект \"Сердце\" с фианитами.",
    "characteristics": {
      "Металл": "Золото 585 пробы",
      "Вставка": "Фианит",
      "Состав": "Серьги, подвеска",
      "Общий вес": "4.0 г"
    },
    "images": [
      "assets/fo49.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  },
  {
    "id": "50",
    "slug": "komplekt-infinity-silver",
    "name": "Комплект Infinity Silver",
    "category": "sets",
    "metal": "silver",
    "purity": "925",
    "insert": "zirconia",
    "price": 49900,
    "isNew": true,
    "description": "Серебряный комплект \"Бесконечность\" с фианитами.",
    "characteristics": {
      "Металл": "Серебро 925 пробы",
      "Вставка": "Фианит",
      "Состав": "Серьги, подвеска, браслет",
      "Общий вес": "7.0 г"
    },
    "images": [
      "assets/fo50.jpg"
    ],
    "sizes": [
      15,
      16,
      17,
      18
    ]
  }
];
