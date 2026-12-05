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

## Listen & focus accessibility

- English read-aloud for questions, options, and revealed explanations; selectable installed voices, voice preview, repeat and stop controls, four reading speeds (0.85 default).
- Optional focus mode presents one question at a time, with explicit previous/next navigation and no timer. Large text and high contrast are independent settings saved locally.
- Speech uses the browser Web Speech API; voices, quality and availability vary by device. Remote voices may use the browser vendor's speech service. No separate paid TTS API is configured. Text remains available when speech is unsupported.
- Design references: [W3C COGA](https://www.w3.org/TR/coga-usable/), [MDN SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis). These features support accessibility but have not been validated with people living with dementia or against all WCAG criteria.

### Natural AI voice (default)

Kokoro-82M neural narration runs on the user's device in a dedicated Web Worker, with Heart, Bella, Emma and Michael English voices. The model is lazy-loaded from Hugging Face using the version-pinned kokoro-js 1.2.1 CDN module. First use requires downloading model/runtime assets and can be slow on low-powered devices; subsequent requests reuse the loaded model and up to 24 generated clips in memory. Speech speed is set at synthesis time. Device voice remains an explicitly selectable fallback. No separate paid TTS API or server-side synthesis is used. Browser inference and audio quality still require real-device validation.

References: https://github.com/hexgrad/kokoro/tree/main/kokoro.js and https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX.

## SEDP Master 100

Open `/sedp-master` from the home page. The original 64 questions and saved answers remain unchanged. The new 100-question pack has independent browser-local progress, six subject groups, Bangla explanations and memory cues for every question, and collapsible bilingual chapter notes. The existing 20-question weighted mock, filters, focus mode, theme and English narration work with the selected pack. Bangla is text-only; the neural English voice is unchanged. The master pack is syllabus-based practice, not a prediction of actual exam questions.
