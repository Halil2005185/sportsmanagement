# 🏆 Sports Management Platform

A multilingual, fully responsive website for a sports consulting and management company, built with **React 19 + Vite**. It covers services, news, pricing, a full demo checkout and a contact form, all translated into **11 languages**, with right-to-left layout for Arabic.

The project is front-end only. Every interactive feature (search, checkout, form handling) runs in the browser, so the whole user journey can be tried without a backend.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?style=flat&logo=framer)
![i18next](https://img.shields.io/badge/i18next-11_languages-26A69A?style=flat&logo=i18next)

![Home page screenshot](image.png)

---

## ✨ Highlights

- 🌍 **11 languages with right-to-left support.** English, Turkish, Arabic, Spanish, French, Portuguese, German, Italian, Japanese, Korean and Chinese. The language lives in the URL (`/en/pricing`, `/ar/pricing`), so every page can be shared and bookmarked in any language. Arabic switches the whole layout to right-to-left.
- 💳 **Demo checkout with real validation.** Card numbers are checked with the Luhn algorithm, the card brand (Visa / Mastercard) is detected while typing, and expiry date and security code are validated. The flow ends on a success page with an order number and a downloadable invoice, or on a declined-payment page.
- 🔎 **Live news search.** Articles filter as you type, by title, description, author or tag, with clickable tag filters, a result count and an empty state. **Voice search** uses the Web Speech API in supported browsers.
- 📝 **Accessible contact form.** Inline validation messages linked to their fields with ARIA attributes, focus moves to the first invalid field, plus a character counter, loading state and confirmation screen. The country, language and phone-code pickers are searchable and use live data from the REST Countries API.
- 🎞️ **Animations.** Page sections, cards and results animate with Framer Motion. Swiper powers the touch carousels.
- 📱 **Responsive.** Separate mobile navigation, with layouts tuned from small phones to wide desktops.

---

## 🧭 Pages

| Page | What it does |
|---|---|
| **Home** | Hero video, expandable sport cards, why-choose-us sections, latest news |
| **Services** | Tabbed service categories, expandable FAQ and calls to action |
| **Partners** | Partner programme, benefits and an image carousel |
| **News & Reviews** | Searchable, tag-filterable articles and customer reviews |
| **Article** | Full article with author, tags, reading time and related posts |
| **Pricing** | Two subscription plans that lead into checkout |
| **Payment** | Card form with formatting, validation and a live order summary |
| **Payment result** | Success page with invoice download, or a declined page with retry |
| **About us** | Company story and values |
| **Contact us** | Validated contact form and official contact channels |
| **404** | Shown for unknown pages, article IDs and language codes |

---

## 🧪 Try the checkout

The checkout is a demo, so no real payment is made and card details never leave the browser.

| Card number | Result |
|---|---|
| `4242 4242 4242 4242` | ✅ Payment succeeds |
| `4000 0000 0000 0002` | ❌ Payment is declined |

Use any future expiry date (for example `12/29`), any 3-digit security code and any name.

---

## 🛠️ Built With

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 3 | Utility-first styling |
| Framer Motion | 12 | Animations & transitions |
| React Router | 7 | Client-side routing with language-prefixed URLs |
| i18next / react-i18next | 26 / 17 | Internationalization |
| Swiper | 12 | Touch sliders & carousels |
| React Icons | 5 | Icon library |
| ESLint | 10 | Code quality |

Deployed on **Vercel**, with SPA rewrites in `vercel.json`.

---

## 🧩 Technical Notes

- **Language routing.** `LangWrapper` reads the language from the URL, checks it against the supported list, switches i18next and sets `<html lang>` and `dir`. A shared `useCurrentLang` hook keeps the header, footer and every link in sync with the active language.
- **Content from translation files.** News articles, plans and page text all come from the locale JSON files, so search and checkout work in every language without duplicated components.
- **Payment logic kept separate.** Card formatting, Luhn validation, brand detection and expiry checks live in `src/utils/payment.js` as pure functions, independent of the UI.
- **Page behaviour.** A `RouteEffects` component scrolls to the top on navigation and sets a translated browser-tab title for each page.

---

## 🚀 Getting Started

### Prerequisites

**Node.js** (v18+) and **npm**.

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Halil2005185/sportsmanagement.git

# 2. Go to the project folder
cd sportsmanagement

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app runs at `http://localhost:5173`.

### Other commands

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

---

## 📁 Project Structure

```
sportsmanagement/
├── public/images/          # Images, flags and logos
├── src/
│   ├── assets/             # Videos and bundled media
│   ├── components/         # Reusable UI (Header, Footer, NewCard, NewsList, ...)
│   ├── hooks/              # useCurrentLang, useNewsArticles
│   ├── locales/            # 11 translation files (en, tr, ar, es, fr, pt, de, it, ja, ko, zh)
│   ├── page/               # Route pages (Home, Services, Pricing, Payment, ...)
│   ├── utils/              # Payment validation helpers
│   ├── App.jsx             # Routes
│   ├── i18n.js             # i18next setup and supported languages
│   └── main.jsx            # Entry point
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## 👨‍💻 Author

**Halil Ismail** · [@Halil2005185](https://github.com/Halil2005185)
