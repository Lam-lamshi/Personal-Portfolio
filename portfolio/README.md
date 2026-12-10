# Emmanuel Wisdom — Personal Portfolio

React and Vite portfolio published at https://lam-lamshi.github.io/Personal-Portfolio/.

## Local development

The application lives in the `portfolio` subdirectory. Run the commands there, not in the repository root. Use Node.js 22.12 or newer supported by Vite 8.

```powershell
cd portfolio
npm.cmd ci
npm.cmd run dev
```

On platforms without PowerShell execution-policy restrictions, `npm` can be used in place of `npm.cmd`.

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1 --port 4174
```

Open the `/Personal-Portfolio/` path printed by Vite. The configured Vite base keeps asset paths valid under the GitHub Pages repository subdirectory.

## Project cards

`src/assets/Components/Projects.jsx` defines the selected projects and their live/source links. The existing dark cards, blue buttons, typography, and grid are retained.

| Project | Live site | Source |
| --- | --- | --- |
| Personal Portfolio | https://lam-lamshi.github.io/Personal-Portfolio/ | https://github.com/Lam-lamshi/Personal-Portfolio |
| Travel Safe | https://lam-lamshi.github.io/Travel-safe/ | https://github.com/Lam-lamshi/Travel-safe |
| Kavod Cleaning | https://lam-lamshi.github.io/Kavod-cleaning/ | https://github.com/Lam-lamshi/Kavod-cleaning |
| Café Flour | https://lam-lamshi.github.io/Cafe_Flour/ | https://github.com/Lam-lamshi/Cafe_Flour |
| NutriMenu AI | No hosted application configured | https://github.com/Lam-lamshi/NutriMenu-AI |

NutriMenu's card has one **Repo** button linking to its source and clearly notes the AWS setup requirement. It has no demo button until a working app is hosted. Unconfigured e-commerce, dashboard, and generic app placeholders are omitted from the public project collection.

`public/travel-safe.webp` and `public/kavod-cleaning.webp` are screenshots of their live sites. `public/nutrimenu-ai.svg` is an architecture illustration, not an application screenshot. Existing portfolio and café artwork is retained.

The contact form uses Web3Forms, with sending, success, rejection, and connection-error states. It preserves messages after errors, prevents duplicate submissions, and includes a honeypot. The receiving email is configured on the Web3Forms account associated with the access key.

Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY` before running or building. `.env` and local overrides are ignored by Git. The key is read at build time: rebuild after changing it. Vite exposes `VITE_` variables to the browser; this is a public Web3Forms access key, not a private server credential. Only the empty example belongs in source control. Private credentials need a backend and must never be assigned to `VITE_` variables.

Browser checks intercept contact requests; no live test email is sent. Live delivery to the inbox has not been verified.

The landing page uses Manrope, loaded from Google Fonts with system font fallbacks. The hero uses a responsive heading with lighter weight and more open spacing, alongside readable body text. The portrait frame retains the existing palette. The skills section includes Python, JavaScript, Java, Rust, React, backend APIs, data tools, cloud integrations, and deployment tooling. The existing experience/client counters are unchanged at the owner's request and have not been verified.

## Publishing

GitHub Pages currently publishes from the `gh-pages` branch. After reviewing and committing source changes on `main`, run this from `portfolio`:

```powershell
npm.cmd run deploy
```

This builds the app and publishes `dist` to `gh-pages`. Pushing `main` alone does not update the live page under the current Pages configuration.
