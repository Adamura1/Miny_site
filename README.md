# Miny — Website

Site-ul oficial al **grupului Miny**, construit ca un singur proiect cu două
secțiuni de brand sub același domeniu:

- **Miny Smart Technologies** — automatizări și inginerie (`/automatizari`)
- **Miny Pro Design** — design și creație (`/design`) — *în lucru*

O pagină principală comună (`/`) permite vizitatorului să aleagă direcția care
îl interesează.

Construit cu **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** și
**Framer Motion**, cu suport pentru **dark/light mode** și optimizări SEO
(sitemap, robots, Open Graph).

---

## Cuprins

- [Structura brandurilor](#structura-brandurilor)
- [Domenii de soluții (Smart Technologies)](#domenii-de-soluții-smart-technologies)
- [Stack tehnologic](#stack-tehnologic)
- [Cerințe](#cerințe)
- [Pornire rapidă](#pornire-rapidă)
- [Scripturi disponibile](#scripturi-disponibile)
- [Structura proiectului](#structura-proiectului)
- [Rute](#rute)
- [Conținut & editare](#conținut--editare)
- [Deploy](#deploy)

---

## Structura brandurilor

Site-ul e un singur proiect Next.js, împărțit pe secțiuni:

| Rută | Brand | Stare |
|---|---|---|
| `/` | Landing comun — alegere între cele două branduri | ✅ activ |
| `/automatizari` | **Miny Smart Technologies** (automatizări/inginerie) | ✅ activ |
| `/design` | **Miny Pro Design** (design/creație) | 🚧 în lucru |

Logo-ul din header duce mereu la landing-ul `/`. Meniul principal (Despre,
Soluții, Portofoliu, Contact) aparține secțiunii **Automatizări** și duce sub
`/automatizari/...`.

## Domenii de soluții (Smart Technologies)

| Domeniu | Descriere |
|---|---|
| 🏠 **Smart Home** | Climă, acces, siguranță, iluminat și monitorizare video — controlabile de oriunde. |
| 🏭 **Automatizări Industriale** | Tablouri electrice, automatizări la cheie și eficiență energetică. |
| 🏨 **Management Hotelier (HoReCa)** | Self check-in digital, integrare Booking/Airbnb, acces prin cod PIN/QR. |
| 🌐 **IT & Rețelistică** | Rețele Wi-Fi Mesh, supraveghere AI, printare 3D și gravură laser. |
| ☀️ **Sisteme Fotovoltaice** | Independență energetică, monitorizare producție vs. consum, comutare inteligentă. |

## Stack tehnologic

- **[Next.js 14](https://nextjs.org/)** — App Router, React Server Components
- **[React 18](https://react.dev/)** + **TypeScript 5**
- **[Tailwind CSS 3](https://tailwindcss.com/)** — styling utility-first
- **[Framer Motion](https://www.framer.com/motion/)** — animații și reveal on scroll
- **[next-themes](https://github.com/pacocoursey/next-themes)** — dark/light mode
- **[lucide-react](https://lucide.dev/)** — set de iconițe

## Cerințe

- **Node.js** 18.17 sau mai nou
- **npm** (vine cu Node.js)

## Pornire rapidă

```bash
# 1. Instalează dependențele
npm install

# 2. Pornește serverul de dezvoltare
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) în browser.
Serverul are hot-reload — modificările apar automat.

## Scripturi disponibile

| Comandă | Descriere |
|---|---|
| `npm run dev` | Pornește serverul de dezvoltare (hot-reload) |
| `npm run build` | Construiește versiunea de producție |
| `npm run start` | Rulează build-ul de producție (necesită `build` întâi) |
| `npm run lint` | Verifică erorile de cod cu ESLint |

## Structura proiectului

```
miny-site/
├── app/                          # Rute (App Router)
│   ├── page.tsx                  # Landing comun (alegere brand)
│   ├── automatizari/             # ── Miny Smart Technologies ──
│   │   ├── page.tsx              #    Home Smart Technologies
│   │   ├── despre/               #    Pagina „Despre”
│   │   ├── portofoliu/           #    Portofoliu de proiecte
│   │   ├── contact/              #    Formular de contact
│   │   └── solutii/              #    Paginile pe domenii de soluții
│   │       ├── smart-home/
│   │       ├── industrial/
│   │       ├── horeca/
│   │       ├── it-retelistica/
│   │       └── fotovoltaice/
│   ├── design/                   # ── Miny Pro Design (în lucru) ──
│   │   └── page.tsx
│   ├── layout.tsx                # Layout global + metadata SEO
│   ├── sitemap.ts                # Sitemap generat
│   └── robots.ts                 # robots.txt
├── components/                   # Componente reutilizabile (Header, Footer, UI…)
├── lib/
│   └── content.ts                # Sursă unică de adevăr pentru textele site-ului
├── public/                       # Fișiere statice
├── tailwind.config.ts            # Configurare Tailwind
└── next.config.js                # Configurare Next.js
```

## Rute

- `/` — landing comun
- `/automatizari` — home Smart Technologies
- `/automatizari/despre`
- `/automatizari/solutii/{smart-home,industrial,horeca,it-retelistica,fotovoltaice}`
- `/automatizari/portofoliu`
- `/automatizari/contact`
- `/design` — Miny Pro Design (placeholder)

## Conținut & editare

Aproape tot textul site-ului este centralizat în **`lib/content.ts`**:

- `site` — denumire, tagline, date de contact și date juridice (Reg. com., CIF, adresă)
- `brands` — cele două branduri afișate pe landing
- `nav` — meniul secțiunii Automatizări
- restul: soluții, feature-uri, scenarii, proiecte, clienți, statistici

Pentru a actualiza conținutul, modifică acest fișier — paginile îl consumă automat.

## Deploy

Proiectul este optimizat pentru [Vercel](https://vercel.com/) (creatorii Next.js):

1. Împinge repo-ul pe GitHub.
2. Importă proiectul în Vercel.
3. Vercel detectează automat Next.js — nu e nevoie de configurări suplimentare.

Alternativ, orice platformă care rulează Node.js funcționează cu
`npm run build` urmat de `npm run start`.

---

© Miny Smart Technologies. Toate drepturile rezervate.
