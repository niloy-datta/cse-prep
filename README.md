# CSE Prep

An exam-focused, browser-based academic MCQ practice website.

## CSE 417 — Software Engineering & Design Pattern (SEDP)

64 original practice MCQs, each with four choices, a correct answer and an explanation. Questions are ordered by study priority: P1 (25), P2 (29), P3 (10).

| Subject | Questions |
|---|---:|
| UML | 22 |
| SOLID | 9 |
| Design Patterns | 16 |
| SDLC | 11 |
| Software Engineering | 6 |

### Features

- Priority-ranked practice, topic search, subject and priority filters.
- Shuffled answer choices, instant feedback and explanations.
- Incorrect-answer review and browser-local progress.
- 20-question mock test: 12 P1, 6 P2, 2 P3 questions with results after submission.
- Responsive static HTML/CSS/JavaScript; no server or external dependencies required.

### Priority methodology

P1 emphasizes the previously identified CSE 417 CT-2 syllabus and scenario-based questions (UML, SOLID, Singleton, Factory Method, Builder, Decorator, Strategy). P2 covers additional UML and pattern details plus SDLC. P3 covers supporting topics. V-Model is supplementary; Lecture 5 was not available and Lecture 7 is not included as a dedicated unit. Priorities are qualitative study recommendations, not empirical exam probabilities. No comprehensive historical exam dataset was available.

### Run locally

Open `index.html` in a modern browser, or serve the repository root with any static web server. GitHub Pages can also publish from `main` / root if enabled in repository settings. No live deployment is asserted.

### Validation

The question data was checked for unique IDs, four distinct choices, valid answer indices and descending priority order. Browser interaction tests have not yet been run.
