# English Paragraph Explorer

Open `index.html` in a browser to use the app. Keep the accompanying JavaScript and CSS files alongside it. Netlify can publish the repository root using the included configuration. No build step is needed.

## Install on a phone

Publish the site over HTTPS (Netlify provides HTTPS), open its site URL in Chrome on the phone, then choose **Install app** or **Add to Home screen** from Chrome's menu. The manifest and service worker enable the install prompt and cache the app shell for offline use. Opening `index.html` as a local file does not support installation.

## Study features

- Class 6–8 models and revised SSC and HSC models
- Compact sentence maps with on-demand function and connection details
- Sentence notes with Bangla meanings, expression synonyms, and simpler or more advanced alternatives where available
- Independent, saved toggles for each kind of sentence note
- Advanced lexical resources drawn from expressions in the model, cohesive devices and sentence types
- Topic search and saved topics, stored in the current browser when storage is available
- Live paragraph mapping and downloadable HTML or text
- Class-based writing feedback and estimated marks in Evaluate Your Paragraph

## Writing Studio

The studio opens first. Choose a class and topic, then write and check each sentence in sequence. The lesson path shows the purpose and connection of each line. Model lines can be revealed for comparison. The final revision screen helps students check the paragraph's structure and clarity.

SSC models generally use 200–220 words. The supplied descriptive model for A School Magazine retains its original 194 words. Problem–solution paths introduce the problem and its effects, develop two causes and two solutions with explanations and illustrations, and conclude. Other paths use Point–Explanation–Illustration–Link with additional explanation where useful. Narrative paths follow the story arc. Earlier drafts from previous lesson paths are preserved under Progress → Earlier drafts.

The revised HSC non-narrative models use two connected PEIL blocks and a conclusion, generally around 200 words. Explanations develop a mechanism or consequence, and examples make it concrete. HSC problem–solution topics retain their topic category while using the focused two-block writing path.

Practice quizzes give feedback on sentence roles and order. Spaced review offers a recall rating that schedules the next review. The dashboard shows completed lessons, drafts, quiz accuracy, due reviews and recent activity.

Drafts and progress are stored in the current browser when storage is available. When signed in with Google, the app also syncs live writing, sentence feedback and notes, assessment fields, saved topics, Writing Studio drafts, completed lessons, quiz results and review history to the user's account. If the current browser has newer saved progress than the account, the browser copy is synced after sign-in. A free writing path is available alongside the guided lessons, and either path can send a draft to Evaluate Your Paragraph for assessment.

The paragraph review also offers language notes. Full Bangla meanings are available for sentences matching the model collection. Other pasted sentences receive vocabulary and wording suggestions when the local resources support them.

Sentence types are estimated from grammatical patterns. Wording suggestions are drawn from local resources and may require teacher review.

SSC and HSC models use IELTS Band 7–8 and Band 8–9 qualities as learning targets respectively. IELTS assesses complete writing responses, so these paragraphs have no official IELTS scores.

## Writing assessment

Paste a draft in **Evaluate Your Paragraph** and select the class level. Feedback updates as the draft changes. Add the assignment prompt or paragraph title to help the topic check. The marks available field is editable to match the question. The default practice total is 10 marks for all class levels, including HSC.

Open **How your writing is assessed** to see the supplied 10-mark rubric. Content and relevance carry 4 marks, organization and coherence 3, language use 2, and mechanics 1. The score guide describes 5, 6 and 9 marks. Enter guiding questions one per line to include them in the relevance check. The available marks field scales the rubric to the question total.

The scorer considers recurring grammar errors, spelling, repeated ideas, sentence variety, precise vocabulary, concrete examples, collocations and formal exam register. It uses the study vocabulary, a curated list of common misspellings, and adjacent-letter transposition checks. Unfamiliar words alone are not spelling errors. Grammar, word choice and spelling have separate weights; recurring grammar errors count more heavily than an isolated collocation. Scores are calibrated by class: Classes 6–8 receive progressively smaller allowances for age-appropriate writing, with smaller allowances for SSC and HSC. Without guiding questions, a draft with no topic or weak topic match has a class-adjusted ceiling based on 7/10, or 7.5/10 when it develops causes and gives concrete remedies. A clearly on-topic draft can exceed that ceiling, since its development and language quality can still be assessed. Paragraph breaks reduce organization and mechanics marks. Slight word-count differences carry no automatic deduction for approximate targets; exceeding a stated maximum reduces content and organization marks in proportion to the overrun. Set the word instruction to an approximate target, maximum or minimum to match the question. Word and sentence counts update immediately in the paste area and Writing Studio. An unfinished final sentence counts as one sentence.

The rubric follows the criteria supplied for this project. The linked [Dinajpur Board rubric](https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-dinajpureducationboard/2026/6/0445f48f-0d3b-4f9a-a3ed-fdbb25453055.pdf) and [marking instructions](https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-dinajpureducationboard/2026/6/244f54d5-0c28-4013-a37a-110d1f25a709.pdf) could not be independently read during implementation. The automatic scoring rules are local estimates. The spelling vocabulary is finite, and unfamiliar valid words may be flagged as candidates. A teacher should review meaning, coherence, word choice and handwriting. Rebuild the vocabulary with `node scripts/build-writing-wordlist.cjs` after changing the source materials.

The original filename, `english-paragraph-explorer.html`, is also available for existing links. Use `index.html` as the site entry point.

## Tests

Run `node --test tests/*.test.cjs` to check the lesson flows and study resources using Node's built-in test runner.
