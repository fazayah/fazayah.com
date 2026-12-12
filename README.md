# fazayah.com

Static site: course catalogs for two schools (mechanical engineering and mineral engineering) in five languages (English, Arabic, Urdu, French, Spanish) with subscription prices. It can be installed as an app and opens offline. No build step; serve the folder.

- `assets/data-ui.js`: languages, schools, plan prices, checkout links and all interface text.
- `assets/data-mechanical.js`: the BSc-level mechanical engineering courses and their English text. The other languages are in `assets/data-mechanical.<lang>.js`.
- `assets/data-mechanical-grad.js`: the MSc-level, PhD-level and exam-preparation courses, with the other languages in `assets/data-mechanical-grad.<lang>.js`. Each course names its `program`.
- `assets/data-courses.js`: the mineral engineering courses, in every language.
- `assets/lessons.js`: the written lessons, one per module, keyed by course code: explanation, key relation, worked example. `lessons` is English; `lessons_<lang>` holds the other languages. The lesson counts on the page are counted from this file, and a course without an entry shows its syllabus only.
- `assets/app.js`, `assets/styles.css`: rendering and styles.
- `manifest.webmanifest`, `sw.js`, `assets/icon*`: the installable app.

The first school in `schools` in `assets/data-ui.js` is the one visitors see first; `?school=mineral` links straight to the other.

To open enrollment, put each plan's payment link in its `checkout` field in `assets/data-ui.js`.

## Weather app

`weather/index.html` is Anwa Weather, a single-file app at `/weather`: live forecast for any city (data from Open-Meteo), an animated sky drawn from the current conditions, a briefing written from the forecast numbers, and subscription prices, in ten languages.

- Plan prices and payment links are in `PLANS` at the top of the script; while `checkout` is empty the button says subscriptions are not open yet.
- Interface text is in `TEXT`, one list per language, in the order given by `KEYS`.
- When the forecast service cannot be reached the page shows a sample forecast with a notice.

## Nuclear engineering guide

`nuclear-engineering-guide.html` is a standalone page: a free advanced nuclear engineering reference guide, marked as a draft for study only. It does not use the course data files.

## Radiation protection academy

`radiation/index.html` is Sievert Academy, a single-file app at `/radiation`: radiation protection lessons at School, BSc, MSc and PhD level, grouped into ten topic sections with a lesson search, dose tools and subscription prices, with the interface in six languages.

- The lessons are in `C` in the script, one list per level; each course has a title `t`, a section code `s` (a to j) and its lessons `l`.
- The lessons are a study draft and have not been reviewed by a radiation protection specialist; the footer says so.
- Choosing a plan only records the choice in the browser; no payment is taken.
- The lesson translate button appears only inside Claude, so on this site lesson text is in English.
