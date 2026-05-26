# AI Interview Trainer

Тренажёр для подготовки к IT-интервью с AI-интервьюером. Поддерживает OpenAI GPT-4o и Google Gemini 2.0 Flash.

## Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev
```

Открыть [http://localhost:3000](http://localhost:3000)

## Функции

- **6 ролей**: Frontend, Backend, Fullstack, ML/AI, DevOps, Mobile
- **4 уровня**: Junior, Middle, Senior, Lead
- **2 провайдера**: OpenAI GPT-4o / Google Gemini 2.0 Flash
- **Кастомное кол-во вопросов**: 3, 5, 7, 10
- **Парсинг вакансии**: вставь JD для более точных вопросов
- **Детальный фидбек**: оценка, сильные стороны, зоны роста, эталонный ответ
- **Итоговый отчёт**: общий скор, вердикт, аналитика по всем ответам
- **Языки**: русский и английский

## Структура проекта

```
ai-interviewer/
├── app/
│   ├── api/interview/route.ts   # API роут — проксирует вызовы к OpenAI/Gemini
│   ├── layout.tsx
│   ├── page.tsx                 # Главная страница (оркестратор)
│   └── globals.css
├── components/
│   ├── SetupForm.tsx            # Форма настройки интервью
│   ├── InterviewChat.tsx        # Основной экран интервью
│   ├── FeedbackCard.tsx         # Фидбек после каждого ответа
│   └── FinalReport.tsx          # Итоговый отчёт
└── lib/
    ├── types.ts                 # TypeScript типы
    └── prompts.ts               # Промпты для AI
```

## API ключи

Пользователь вводит API ключ прямо в интерфейсе — он хранится только в памяти браузера и не сохраняется на сервере. Сервер используется только как прокси для обхода CORS.

- **OpenAI**: получить на [platform.openai.com](https://platform.openai.com/api-keys)
- **Gemini**: получить на [aistudio.google.com](https://aistudio.google.com/app/apikey)
