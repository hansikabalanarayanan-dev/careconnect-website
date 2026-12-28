# CareConnect website

The website for CareConnect, a phone app that helps people in North Carolina find a clinic, keep track of visits and get to trusted health information, in six languages.

**Live site:** https://careconnect-nc.vercel.app

The app itself lives in [CareConnect-Beta](https://github.com/hansikabalanarayanan-dev/CareConnect-Beta).

## What's here

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `how-we-built-it.html` | Case study and architecture diagram |
| `contact.html`, `privacy.html`, `thank-you.html`, `404.html` | The other pages |
| `site.js` | Settings (at the top), the data map, the search demo, the interpreter card preview and the forms |
| `translations.js` | Every phrase in Spanish, French, Russian, Arabic and Chinese |
| `map-data.js` | 2,120 provider records from the app's data, placed by ZIP code area. No names or addresses. |
| `share.jpg` | Picture for link previews |
| `robots.txt`, `sitemap.xml` | Help search engines find the pages |
| `vercel.json` | Hosting settings and security headers |

It is plain HTML, CSS and JavaScript, with no framework and no build step.

## Settings

Edit the lines at the top of `site.js`:

- `SIGNUP_URL`: the form address (for example, from Formspree). Sign-ups and contact messages both go here.
- `ANALYTICS_ID`: a Google Analytics ID. Optional, and it only loads after a visitor says yes.
- `SUPPORT_EMAIL`: an address to show on the contact page. Optional.
- `GITHUB_REPO`: the repository shown on "How we built it".

## Languages

The language buttons change the whole site, and Arabic switches to a right-to-left layout. You can link straight to a language, for example https://careconnect-nc.vercel.app/?lang=es (`es`, `fr`, `ru`, `ar` or `zh`).

The translations were made with AI help and still need checking by fluent speakers. To fix one, edit the words between the quotes in `translations.js`. If you change English text on a page, change the matching English phrase there too.

## Run it on your computer

```
python3 -m http.server
```

Then open http://localhost:8000.

## Put it live

The site is hosted on Vercel, which is connected to this repository. Each change saved to `main` goes live by itself.
