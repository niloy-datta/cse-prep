# CSE Prep

Next.js App Router + strict TypeScript academic MCQ practice website. CSE 417 — Software Engineering & Design Pattern (SEDP).

## Features

- 64 original questions: 25 highest priority, 29 high priority, 10 supporting.
- Subject/priority filters, search, randomized options, immediate explanations, incorrect-answer review and browser-local progress.
- 20-question mock exam with 12 P1, 6 P2 and 2 P3 questions, score and explanations on submission.
- Responsive interface. No database or credentials required.

## Development

Requires Node.js 20.9+.

```sh
npm install
npm run dev
npm test
npm run typecheck
npm run build
```

Open http://localhost:3000. For hosting, import this repository in Vercel with Next.js framework preset and main as production branch.

## Source structure

- `app/`: Next.js routes, layout and styling
- `components/quiz.tsx`: Interactive practice and mock exam
- `lib/questions.ts`: Typed question helpers
- `data/sedp.json`: Original question bank
- `tests/`: Data integrity tests

Priority labels reflect syllabus emphasis, not a measured exam probability. No comprehensive historical exam dataset was available. Local storage is per browser and origin; progress does not sync across devices. V-Model is supplementary.
