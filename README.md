<p align="center"><img src="docs/banner.jpg" alt="Sajek, Ratargul, the Sundarbans and Cox's Bazar above desktop and phone views of the redesigned homepage" width="100%"></p>

<p align="center">
<img alt="HTML, CSS and JavaScript" src="https://img.shields.io/badge/HTML_CSS_JS-no_frameworks-0E5A5E">
<img alt="No build step" src="https://img.shields.io/badge/build_step-none-F4B81C">
<img alt="Bangla first" src="https://img.shields.io/badge/ভাষা-বাংলা_আগে-B92D1C">
<img alt="Code licence MIT" src="https://img.shields.io/badge/code-MIT-0B2E33">
</p>

<p align="center"><b>পাহাড়ের মেঘ থেকে সাগরের ঢেউ।</b><br>A citizen-first redesign concept for the Bangladesh Tourism Board website, made for the a2i UI Design Challenge 2026.</p>

> **This is a student design concept, not the official website.** The official site is [tourismboard.gov.bd](https://tourismboard.gov.bd/).

<p align="center"><img src="docs/demo.gif" alt="Scrolling from the hills of Sajek to the sea at Cox's Bazar, then through the homepage" width="720"></p>

**Live demo:** [nir-design-alpha.vercel.app](https://nir-design-alpha.vercel.app/) · **Code:** [GitHub](https://github.com/mehedyk/NIR-UI-Design-Challenge-Competition-2026) · **Design file:** [Figma](https://www.figma.com/design/8hHISxgX6pbvkZXe73KB0c)

## The idea

Bangladesh is a country of rivers, so the homepage is one. Scrolling carries you from the hills of Sajek, through Ratargul and the Sundarbans, to the sea at Cox's Bazar. After that, one river line runs behind every section.

It should feel like a travel film and work like a guidebook. A link in the hero skips the journey and goes straight to services.

## What changed

| Current site | This proposal |
| --- | --- |
| Office notices, budgets and tenders sit above visas and attractions | The six services visitors need come right after the hero |
| One long list for everyone | Three doors: travellers, tourism businesses, Board information |
| Travel pass is one item deep in the page | Its own card, with a live "in season" label and a full service page |
| No search by place or season in the main view | Search by place, division, service, season and trip length |

<p align="center"><img src="docs/before-mobile.jpg" alt="Four phone screenshots of the current site: header, notices and office link lists" width="80%"><br><i>Before: the current site on a phone, 31 December 2026</i></p>

<p align="center"><img src="docs/mobile.gif" alt="The new homepage scrolling on a phone" width="260"><br><i>After: the new homepage on a phone</i></p>

## What you can do

- **Travel the hero:** four places, driven by scroll or by the four buttons
- **Search** places, divisions and services, in Bangla or English
- **Explore 32 places** on a real division map
- **Switch between six seasons**, each with its own photo and suggestions
- **Turn the 3D carousel** by button, swipe or arrow key
- **Open the photo wall**, where columns drift at different speeds
- **Read the Saint Martin's travel pass page:** season, limit, fee, steps, island rules and questions
- **Change language:** Bangla and English throughout; main headings in Chinese, Japanese, Italian and German

## Accessibility

The target is WCAG 2.2 level AA. It has not had a formal audit.

- Text size, high contrast, stop motion and read aloud sit in the top bar
- "Stop motion" turns off every animation, and the site follows the device's reduced-motion setting
- The map, carousel and dialogs work from a keyboard
- Photos have descriptions in Bangla and English

## Run it

Download the repo and open `index.html`. There is nothing to install.

To use a local server instead:

```bash
npx serve .
```

## Make it yours

| To change | Edit |
| --- | --- |
| Any text or translation | `I18N` in `assets/js/data.js` |
| Places, seasons, notices | `PL`, `SEAS`, `NOTE` in `assets/js/data.js` |
| A photo | Replace both files in `assets/img`, then update `PHOTO` in `assets/js/data.js` |
| Colours and spacing | The variables at the top of `assets/css/style.css` |

Add `?shot` to the address to see the still version used for the PDF.

<details>
<summary><b>Project structure</b></summary>

```text
index.html                 both pages: home and travel pass
assets/css/style.css       all styles
assets/js/data.js          text, places, seasons, photos and credits
assets/js/map.js           division outlines
assets/js/art.js           drawings used when a photo cannot load
assets/js/app.js           behaviour and animation
docs/                      design notes, deploy guide, images
tools/check.mjs            checks photos, credits and translations
tools/figma-photo-filler/  fills the Figma photo slots
```

</details>

## Limits

- Only the homepage and the travel pass page are designed. Other services open a note with a link to the official site.
- Facts were checked on 31 December 2026 and will go out of date.
- Places without a photo in this repo look one up on Wikimedia Commons, so they need an internet connection.

## Team

- **S. M. Mehedy Kawser:** [GitHub](https://github.com/mehedyk) · [Portfolio](https://mehedy.netlify.app) · [LinkedIn](https://linkedin.com/in/mehedyk)
- **Most. Rohima Khatun Zisa**

## Credits and licence

Code is under the [MIT licence](LICENSE). Photos, map data, fonts and the government emblem keep their own terms, listed in [CREDITS.md](CREDITS.md). Thank you to every photographer and the platforms.
