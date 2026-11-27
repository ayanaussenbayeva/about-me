// All text and links on the page live in this file.
// Links left as "" are hidden on the page.

export const links = {
  github: "https://github.com/ayanaussenbayeva",
  paper: "https://doi.org/10.1109/SIST61674.2026.11596166",
  researchCode: "https://github.com/ayanaussenbayeva/kazru-ner-representation-shift",
  pageSource: "https://github.com/ayanaussenbayeva/about-me",
  orcid: "https://orcid.org/0009-0004-1344-8477",
  telegram: "", // for example "https://t.me/your_username"
  email: "", // for example "mailto:name@example.com"
};

// Optional photo: put the file in /public (for example public/photo.jpg) and write "/photo.jpg" here.
export const photo = "";

// Order of the language buttons.
// To add a language, add its code here and a block with the same code to `content`.
export const localeOrder = ["en", "ru"];

// Example sentences for the BIO tagging card in the hero. Tags follow KazNERD entity types.
export const taggerExamples = [
  {
    id: "kk",
    label: "KZ",
    tokens: [
      ["Аяна", "B-PERSON"],
      ["Астанада", "B-GPE"],
      ["тұрады", "O"],
      [".", "O"],
    ],
  },
  {
    id: "ru",
    label: "RU",
    tokens: [
      ["Аяна", "B-PERSON"],
      ["читает", "O"],
      ["тексты", "O"],
      ["на", "O"],
      ["казахском", "B-LANGUAGE"],
      [".", "O"],
    ],
  },
  {
    id: "en",
    label: "EN",
    tokens: [
      ["Ayana", "B-PERSON"],
      ["reads", "O"],
      ["Kazakh", "B-LANGUAGE"],
      ["in", "O"],
      ["Astana", "B-GPE"],
      [".", "O"],
    ],
  },
];

export const content = {
  en: {
    label: "EN",
    ui: {
      language: "Page language",
      sections: "Sections",
      menu: "Menu",
      photoAlt: "Ayana Ussenbayeva",
      examples: "Example language",
      facts: "Key facts",
    },
    nav: [
      { id: "interests", label: "Interests" },
      { id: "education", label: "Education" },
      { id: "projects", label: "Projects" },
      { id: "learning", label: "Learning" },
      { id: "contact", label: "Contact" },
    ],

    hero: {
      pill: "Open to a remote AI developer internship",
      title: [
        { t: "I’m " },
        { t: "Ayana", e: "PERSON" },
        { t: " from " },
        { t: "Astana", e: "GPE" },
        { t: ". I build models that read " },
        { t: "Kazakh", e: "LANGUAGE" },
        { t: " and " },
        { t: "Russian", e: "LANGUAGE" },
        { t: " text." },
      ],
      lede: "Computer Science graduate (AITU, 2026) and first author of an IEEE paper. Best at finding out exactly why a model fails.",
      cta: { projects: "See projects", github: "GitHub", paper: "Read the paper", telegram: "Telegram" },
    },

    tagger: {
      title: "BIO tagging",
      caption: "Example with KazNERD entity types, in the BIO format my NER models use.",
    },

    stats: [
      { value: "2,750", label: "texts in the corpus our team annotated" },
      { value: "4", label: "approaches compared in my thesis" },
      { value: "0.92", label: "F1 on route numbers (XLM-⁠RoBERTa)" },
      { value: "1st", label: "author of an IEEE SIST 2026 paper" },
    ],

    interests: {
      title: "Interests",
      items: [
        {
          icon: "letters",
          name: "Kazakh and Russian NLP",
          text: "Low-resource Kazakh and texts that mix both languages in one sentence.",
        },
        {
          icon: "search",
          name: "Why models fail",
          text: "Error analysis with baselines and control experiments.",
        },
        {
          icon: "spark",
          name: "LLMs as tools",
          text: "Local LLMs, few-shot prompts, RAG and coding with AI assistants.",
        },
      ],
    },

    education: {
      title: "Education",
      items: [
        {
          when: "2023–2026",
          name: "Astana IT University",
          text: "B.Sc. in Computer Science (ICT), taught in English.",
          chips: ["Thesis: grade A−", "Machine learning", "Statistics", "Numerical methods"],
        },
        {
          when: "2025–2026",
          name: "Undergraduate researcher, AITU",
          text: "State-funded NLP project for smart city systems. It led to an IEEE paper where I’m the first author.",
          chips: ["Label Studio", "XLM-⁠RoBERTa", "Python pipelines"],
        },
      ],
    },

    projects: {
      title: "Projects",
      details: "How I found it",
      debug: {
        title: "Why the model misses street names",
        text: "Route numbers: F1 0.92. Street names: 0.28. I found out why.",
        chips: ["XLM-⁠RoBERTa", "PyTorch", "SciPy"],
        bars: [
          { tag: "ROUTE_NUM", label: "route numbers", value: 0.92, text: "0.92" },
          { tag: "STREET_NAME", label: "street names", value: 0.28, text: "0.28" },
        ],
        steps: [
          "My first idea: mixed Kazakh–Russian text confuses the model.",
          "I tested it with statistical tests and control experiments over 3 runs. The idea was wrong.",
          "The real problem is in how the model represents street names.",
        ],
        takeaway: "I debug products the same way: test the obvious explanation, then find the real cause.",
        link: "Code on GitHub",
      },
      thesis: {
        title: "Thesis: 4 approaches to one task",
        text: "6 geotag types in 2,750 complaints in Kazakh and Russian. Team of 3, grade A−.",
        rows: [
          ["Qwen2.5 7B, few-shot (Ollama)", "best precision 0.788 and macro F1 0.635"],
          ["+ Multilingual-E5 encoder", "best recall 0.653"],
          ["XLM-⁠RoBERTa", "best on route numbers, F1 0.920"],
          ["ruBERT", "failed on mixed text, macro F1 0.461"],
        ],
      },
      paper: {
        title: "IEEE SIST 2026 paper, first author",
        text: "Entity extraction for geotagging public transport complaints.",
        work: "Heterogeneous Entity Extraction for Geotagging and Spatio-Temporal Analysis of Public Transport Complaints",
        authors: ["A. Ussenbayeva", "D. Khussainova", "D. Otepova", "T. Orazov", "D. Rakhimzhanov"],
        venue: "IEEE SIST 2026",
        link: "Read the paper",
      },
      rag: {
        title: "Chatbot for legal documents (RAG)",
        text: "Answers questions about legal documents with a local LLM and vector search.",
        chips: ["Ollama", "Embeddings", "MongoDB", "Streamlit"],
      },
    },

    learning: {
      title: "What I want to learn",
      items: [
        {
          icon: "rocket",
          name: "Ship features end to end",
          text: "From idea to release in a real product.",
          chips: ["Next.js", "Firebase", "Stripe", "Trigger.dev"],
        },
        {
          icon: "branch",
          name: "Work in a shared codebase",
          text: "With Claude Code, pull requests and code review.",
          chips: ["Claude Code", "Pull requests", "Code review"],
        },
        {
          icon: "chart",
          name: "Measure what helps users",
          text: "Check with data whether a feature actually helps.",
          chips: [],
        },
      ],
    },

    tools: {
      title: "Tools",
      groups: [
        ["Code", ["Python", "SQL", "Git", "GitHub", "Linux"]],
        ["Machine learning", ["PyTorch", "Hugging Face", "scikit-learn", "pandas", "NumPy", "SciPy"]],
        ["LLMs", ["Ollama", "Qwen2.5", "RAG", "Embeddings"]],
        ["Data", ["Label Studio", "PostgreSQL", "MongoDB"]],
        ["Languages", ["Kazakh (native)", "Russian (fluent)", "English (B2)"]],
      ],
    },

    made: {
      title: "How I made this page",
      steps: [
        { name: "Brief and facts", text: "I wrote what the page should say." },
        { name: "Claude writes the code", text: "Next.js, React and CSS." },
        { name: "I review and check", text: "Every number against my paper and thesis." },
        { name: "Deploy on Vercel", text: "The code is open on GitHub." },
      ],
      link: "Source code on GitHub",
    },

    contact: {
      title: "Open to a remote AI developer internship",
      text: "Astana, UTC+5. Happy to talk.",
      labels: { telegram: "Message on Telegram", email: "Email", github: "GitHub", orcid: "ORCID" },
    },

    footer: "© 2026 Ayana Ussenbayeva",
  },

  ru: {
    label: "RU",
    ui: {
      language: "Язык страницы",
      sections: "Разделы",
      menu: "Меню",
      photoAlt: "Аяна Усенбаева",
      examples: "Язык примера",
      facts: "Главное",
    },
    nav: [
      { id: "interests", label: "Интересы" },
      { id: "education", label: "Обучение" },
      { id: "projects", label: "Проекты" },
      { id: "learning", label: "Хочу научиться" },
      { id: "contact", label: "Контакты" },
    ],

    hero: {
      pill: "Открыта к удалённой стажировке AI-разработчиком",
      title: [
        { t: "Я " },
        { t: "Аяна", e: "PERSON" },
        { t: " из " },
        { t: "Астаны", e: "GPE" },
        { t: ". Делаю модели, которые понимают тексты на " },
        { t: "казахском", e: "LANGUAGE" },
        { t: " и " },
        { t: "русском", e: "LANGUAGE" },
        { t: "." },
      ],
      lede: "Выпускница AITU по Computer Science (2026) и первый автор статьи IEEE. Лучше всего умею выяснять, почему именно модель ошибается.",
      cta: { projects: "Смотреть проекты", github: "GitHub", paper: "Читать статью", telegram: "Telegram" },
    },

    tagger: {
      title: "BIO-разметка",
      caption: "Пример с типами сущностей KazNERD, в формате BIO, как у моих NER-моделей.",
    },

    stats: [
      { value: "2 750", label: "текстов в корпусе, который разметила наша команда" },
      { value: "4", label: "подхода сравнила в дипломе" },
      { value: "0,92", label: "F1 на номерах маршрутов (XLM-⁠RoBERTa)" },
      { value: "1-й", label: "автор статьи IEEE SIST 2026" },
    ],

    interests: {
      title: "Интересы",
      items: [
        {
          icon: "letters",
          name: "NLP для казахского и русского",
          text: "Казахский с малым количеством данных и тексты, где языки смешаны в одном предложении.",
        },
        {
          icon: "search",
          name: "Почему модели ошибаются",
          text: "Анализ ошибок с базовыми вариантами и контрольными экспериментами.",
        },
        {
          icon: "spark",
          name: "LLM как инструмент",
          text: "Локальные LLM, few-shot-промпты, RAG и разработка с AI-ассистентами.",
        },
      ],
    },

    education: {
      title: "Обучение",
      items: [
        {
          when: "2023–2026",
          name: "Astana IT University",
          text: "Бакалавр Computer Science (ИКТ), обучение на английском.",
          chips: ["Диплом: A−", "Машинное обучение", "Статистика", "Численные методы"],
        },
        {
          when: "2025–2026",
          name: "Студент-исследователь, AITU",
          text: "NLP-проект по госгранту для «умного города». По итогам вышла статья IEEE, где я первый автор.",
          chips: ["Label Studio", "XLM-⁠RoBERTa", "Пайплайны на Python"],
        },
      ],
    },

    projects: {
      title: "Проекты",
      details: "Как я это нашла",
      debug: {
        title: "Почему модель пропускает названия улиц",
        text: "Номера маршрутов: F1 0,92. Названия улиц: 0,28. Я выяснила почему.",
        chips: ["XLM-⁠RoBERTa", "PyTorch", "SciPy"],
        bars: [
          { tag: "ROUTE_NUM", label: "номера маршрутов", value: 0.92, text: "0,92" },
          { tag: "STREET_NAME", label: "названия улиц", value: 0.28, text: "0,28" },
        ],
        steps: [
          "Первая идея: модель путает смесь казахского и русского.",
          "Проверила статистическими тестами и контрольными экспериментами на 3 запусках. Идея оказалась неверной.",
          "Настоящая проблема — в том, как модель представляет названия улиц.",
        ],
        takeaway: "Так же ищу баги в продукте: проверяю очевидное объяснение, потом нахожу настоящую причину.",
        link: "Код на GitHub",
      },
      thesis: {
        title: "Диплом: 4 подхода к одной задаче",
        text: "6 типов геотегов в 2 750 жалобах на казахском и русском. Команда из 3 человек, оценка A−.",
        rows: [
          ["Qwen2.5 7B, few-shot (Ollama)", "лучшие precision 0,788 и macro F1 0,635"],
          ["+ энкодер Multilingual-E5", "лучший recall 0,653"],
          ["XLM-⁠RoBERTa", "лучше всех на номерах маршрутов, F1 0,920"],
          ["ruBERT", "не справилась со смесью языков, macro F1 0,461"],
        ],
      },
      paper: {
        title: "Статья IEEE SIST 2026, первый автор",
        text: "Извлечение сущностей для геотегирования жалоб на общественный транспорт.",
        work: "Heterogeneous Entity Extraction for Geotagging and Spatio-Temporal Analysis of Public Transport Complaints",
        authors: ["A. Ussenbayeva", "D. Khussainova", "D. Otepova", "T. Orazov", "D. Rakhimzhanov"],
        venue: "IEEE SIST 2026",
        link: "Читать статью",
      },
      rag: {
        title: "Чат-бот по юридическим документам (RAG)",
        text: "Отвечает на вопросы по юридическим документам с помощью локальной LLM и векторного поиска.",
        chips: ["Ollama", "Эмбеддинги", "MongoDB", "Streamlit"],
      },
    },

    learning: {
      title: "Чему хочу научиться",
      items: [
        {
          icon: "rocket",
          name: "Доводить функции до продакшена",
          text: "От идеи до релиза в настоящем продукте.",
          chips: ["Next.js", "Firebase", "Stripe", "Trigger.dev"],
        },
        {
          icon: "branch",
          name: "Работать в общем коде",
          text: "С Claude Code, через pull request и code review.",
          chips: ["Claude Code", "Pull request", "Code review"],
        },
        {
          icon: "chart",
          name: "Проверять пользу на данных",
          text: "Смотреть по данным, помогает ли функция пользователям.",
          chips: [],
        },
      ],
    },

    tools: {
      title: "Инструменты",
      groups: [
        ["Код", ["Python", "SQL", "Git", "GitHub", "Linux"]],
        ["Машинное обучение", ["PyTorch", "Hugging Face", "scikit-learn", "pandas", "NumPy", "SciPy"]],
        ["LLM", ["Ollama", "Qwen2.5", "RAG", "Эмбеддинги"]],
        ["Данные", ["Label Studio", "PostgreSQL", "MongoDB"]],
        ["Языки", ["казахский (родной)", "русский (свободно)", "английский (B2)"]],
      ],
    },

    made: {
      title: "Как я сделала эту страницу",
      steps: [
        { name: "Задание и факты", text: "Написала, что должно быть на странице." },
        { name: "Claude пишет код", text: "Next.js, React и CSS." },
        { name: "Я проверяю", text: "Каждую цифру — по статье и диплому." },
        { name: "Деплой на Vercel", text: "Код открыт на GitHub." },
      ],
      link: "Код на GitHub",
    },

    contact: {
      title: "Открыта к удалённой стажировке AI-разработчиком",
      text: "Астана, UTC+5. Буду рада созвониться.",
      labels: { telegram: "Написать в Telegram", email: "Почта", github: "GitHub", orcid: "ORCID" },
    },

    footer: "© 2026 Ayana Ussenbayeva",
  },
};
