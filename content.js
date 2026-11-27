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

// Order of the language buttons.
// To add a language, add its code here and a block with the same code to `content`.
export const localeOrder = ["en", "ru"];

export const content = {
  en: {
    label: "EN",
    ui: { language: "Page language" },
    hero: [
      { t: "I’m " },
      { t: "Ayana", e: "PER" },
      { t: " from " },
      { t: "Astana", e: "LOC" },
      { t: ". I build models that read " },
      { t: "Kazakh", e: "LANG" },
      { t: " and " },
      { t: "Russian", e: "LANG" },
      { t: " text." },
    ],
    lede:
      "Computer Science graduate of Astana IT University (2026) and first author of an IEEE paper. I’m best at finding out exactly why a model fails.",
    status: "Looking for a remote AI developer internship.",
    cta: {
      github: "Code on GitHub",
      paper: "Read the paper",
      telegram: "Message on Telegram",
    },
    legend: {
      caption: "Tagged the way my NER models tag text:",
      PER: "person",
      LOC: "place",
      LANG: "language",
    },
    debug: {
      title: "How I find out why a model fails",
      intro:
        "In our IEEE paper, an XLM-⁠RoBERTa model found route numbers in citizen complaints well but missed most street names. The scores are F1, where 1.0 is perfect.",
      bars: [
        { tag: "ROUTE_NUM", label: "route numbers", value: 0.92, text: "0.92" },
        { tag: "STREET_NAME", label: "street names", value: 0.28, text: "0.28" },
      ],
      steps: [
        { text: "I asked why. My first idea: mixed Kazakh–Russian text confuses the model." },
        {
          text: "I tested it with statistical tests and control experiments over 3 runs. The idea was wrong.",
        },
        {
          text: "I found where the problem really is: in how the model represents street names.",
          link: "Code and results are on GitHub.",
        },
      ],
      takeaway:
        "I handle product bugs the same way: reproduce the problem, test the obvious explanation, and keep going until I find the real cause.",
    },
    thesis: {
      title: "Graduation thesis: four approaches to one task",
      intro:
        "Team of three, grade A−. The task: find six types of geotags, such as route numbers, stops and streets, in 2,750 citizen complaints written in Kazakh, Russian or a mix of both.",
      head: ["Approach", "Result"],
      rows: [
        [
          "Qwen2.5 7B with few-shot prompts, run locally with Ollama",
          "Best precision (0.788) and macro F1 (0.635). The only approach that found street intersections.",
        ],
        ["The same LLM pipeline with a fine-tuned Multilingual-E5 encoder", "Best recall (0.653)."],
        ["Fine-tuned XLM-⁠RoBERTa", "Most accurate on route numbers (F1 0.920)."],
        ["Fine-tuned ruBERT", "Could not handle mixed Kazakh–Russian text (macro F1 0.461)."],
      ],
    },
    paper: {
      title: "Publication",
      work: "Heterogeneous Entity Extraction for Geotagging and Spatio-Temporal Analysis of Public Transport Complaints",
      authors: ["A. Ussenbayeva", "D. Khussainova", "D. Otepova", "T. Orazov", "D. Rakhimzhanov"],
      venue:
        "2026 IEEE 6th International Conference on Smart Information Systems and Technologies (SIST), pp. 1–6",
      doi: "DOI 10.1109/SIST61674.2026.11596166",
      note:
        "I’m the first author. The work comes from a research project at Astana IT University funded by a state research grant (2025–2026). My part: I helped annotate the 2,750 texts in Label Studio, wrote Python pipelines to collect and clean them, and fine-tuned and evaluated XLM-⁠RoBERTa.",
    },
    built: {
      title: "Also built",
      items: [
        {
          name: "Q&A chatbot for legal documents",
          text: "Answers questions about legal documents with a local LLM through Ollama, sentence embeddings, a MongoDB vector store and multi-query retrieval. The interface is in Streamlit.",
        },
      ],
    },
    tools: {
      title: "Tools I use",
      rows: [
        ["Code", "Python, SQL, Git and GitHub, Linux"],
        ["Machine learning", "PyTorch, Hugging Face Transformers, scikit-learn, pandas, NumPy, SciPy"],
        ["LLMs", "Ollama, Qwen2.5, embeddings, retrieval-augmented generation"],
        ["Data", "Label Studio, PostgreSQL, MongoDB"],
        ["Languages", "Kazakh (native), Russian (fluent), English (B2)"],
      ],
    },
    learn: {
      title: "What I want to learn with your team",
      text: "Shipping features end to end in a real product: Next.js, Firebase, Stripe payments and background jobs in Trigger.dev. Working with Claude Code in a shared codebase, through pull requests and code review. Checking with data whether a feature actually helps users.",
    },
    made: {
      title: "How I made this page",
      text: "With Claude as an AI pair programmer. I wrote the brief and the facts, reviewed the code, checked every number against my paper and thesis, and deployed the page on Vercel. Built with Next.js, React and plain CSS.",
      link: "Source code on GitHub",
    },
    contacts: {
      title: "Contacts",
      where: "I’m in Astana, UTC+5.",
      labels: { github: "GitHub", orcid: "ORCID", telegram: "Telegram", email: "Email" },
    },
  },

  ru: {
    label: "RU",
    ui: { language: "Язык страницы" },
    hero: [
      { t: "Я " },
      { t: "Аяна", e: "PER" },
      { t: " из " },
      { t: "Астаны", e: "LOC" },
      { t: ". Делаю модели, которые понимают тексты на " },
      { t: "казахском", e: "LANG" },
      { t: " и " },
      { t: "русском", e: "LANG" },
      { t: "." },
    ],
    lede:
      "Выпускница Astana IT University по Computer Science (2026) и первый автор статьи IEEE. Лучше всего у меня получается выяснять, почему именно модель ошибается.",
    status: "Ищу удалённую стажировку AI-разработчиком.",
    cta: {
      github: "Код на GitHub",
      paper: "Читать статью",
      telegram: "Написать в Telegram",
    },
    legend: {
      caption: "Размечено так, как мои NER-модели размечают текст:",
      PER: "человек",
      LOC: "место",
      LANG: "язык",
    },
    debug: {
      title: "Как я ищу причину ошибки",
      intro:
        "В нашей статье IEEE модель XLM-⁠RoBERTa хорошо находила в жалобах жителей номера маршрутов и пропускала большинство названий улиц. Оценка — F1, где 1,0 — идеальный результат.",
      bars: [
        { tag: "ROUTE_NUM", label: "номера маршрутов", value: 0.92, text: "0,92" },
        { tag: "STREET_NAME", label: "названия улиц", value: 0.28, text: "0,28" },
      ],
      steps: [
        { text: "Спросила себя: почему? Первая идея — модель путает смесь казахского и русского." },
        {
          text: "Проверила статистическими тестами и контрольными экспериментами на 3 запусках. Идея оказалась неверной.",
        },
        {
          text: "Нашла, где на самом деле проблема: в том, как модель представляет названия улиц.",
          link: "Код и результаты — на GitHub.",
        },
      ],
      takeaway:
        "С багами в продукте работаю так же: воспроизвожу проблему, проверяю очевидное объяснение и иду дальше, пока не найду настоящую причину.",
    },
    thesis: {
      title: "Диплом: четыре подхода к одной задаче",
      intro:
        "Команда из трёх человек, оценка A−. Задача: находить шесть типов геотегов — номера маршрутов, остановки, улицы и другие — в 2 750 жалобах жителей на казахском, русском или их смеси.",
      head: ["Подход", "Результат"],
      rows: [
        [
          "Qwen2.5 7B с few-shot-промптами, локально через Ollama",
          "Лучшие precision (0,788) и macro F1 (0,635). Единственный подход, который нашёл перекрёстки.",
        ],
        ["Тот же LLM-пайплайн с дообученным энкодером Multilingual-E5", "Лучший recall (0,653)."],
        ["Дообученная XLM-⁠RoBERTa", "Точнее всех на номерах маршрутов (F1 0,920)."],
        ["Дообученная ruBERT", "Не справилась со смесью казахского и русского (macro F1 0,461)."],
      ],
    },
    paper: {
      title: "Публикация",
      work: "Heterogeneous Entity Extraction for Geotagging and Spatio-Temporal Analysis of Public Transport Complaints",
      authors: ["A. Ussenbayeva", "D. Khussainova", "D. Otepova", "T. Orazov", "D. Rakhimzhanov"],
      venue:
        "2026 IEEE 6th International Conference on Smart Information Systems and Technologies (SIST), pp. 1–6",
      doi: "DOI 10.1109/SIST61674.2026.11596166",
      note:
        "Я первый автор. Работа выросла из исследовательского проекта Astana IT University по государственному научному гранту (2025–2026). Моя часть: участвовала в разметке 2 750 текстов в Label Studio, писала пайплайны на Python для сбора и очистки текстов, дообучала и оценивала XLM-⁠RoBERTa.",
    },
    built: {
      title: "Ещё сделала",
      items: [
        {
          name: "Чат-бот по юридическим документам",
          text: "Отвечает на вопросы по юридическим документам: локальная LLM через Ollama, эмбеддинги предложений, векторное хранилище в MongoDB и поиск по нескольким переформулировкам запроса. Интерфейс на Streamlit.",
        },
      ],
    },
    tools: {
      title: "Инструменты",
      rows: [
        ["Код", "Python, SQL, Git и GitHub, Linux"],
        ["Машинное обучение", "PyTorch, Hugging Face Transformers, scikit-learn, pandas, NumPy, SciPy"],
        ["LLM", "Ollama, Qwen2.5, эмбеддинги, поиск с генерацией ответа (RAG)"],
        ["Данные", "Label Studio, PostgreSQL, MongoDB"],
        ["Языки", "казахский (родной), русский (свободно), английский (B2)"],
      ],
    },
    learn: {
      title: "Чему хочу научиться у вас",
      text: "Доводить функции до продакшена в настоящем продукте: Next.js, Firebase, платежи в Stripe и фоновые задачи в Trigger.dev. Работать с Claude Code в общем коде через pull request и code review. Проверять на данных, помогает ли функция пользователям.",
    },
    made: {
      title: "Как сделана эта страница",
      text: "Вместе с Claude как с AI-напарником. Я написала задание и все факты, проверила код и каждую цифру по статье и диплому, выложила страницу на Vercel. Next.js, React и обычный CSS.",
      link: "Код на GitHub",
    },
    contacts: {
      title: "Контакты",
      where: "Я в Астане, UTC+5.",
      labels: { github: "GitHub", orcid: "ORCID", telegram: "Telegram", email: "Почта" },
    },
  },
};
