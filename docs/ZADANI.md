# Zadání: nový web OZDM

Zadání pro stavbu webu Opavského zastupitelstva dětí a mládeže (OZDM). Je psané tak, aby podle něj
šlo web postavit bez dalšího kontextu. Vzniklo z rozhovoru, ve kterém proběhla kritika současného
webu ozdm.cz, rešerše, návrh obrazovek a stavba loga.

- Souhrnný dokument (kritika, návrh, co se plní): https://claude.ai/artifact/W5EsytpcvvfmLYcMW16Nzu
- Plátno s návrhem obrazovek: https://claude.ai/artifact/YVZxc2KwUW42WAaGFEgWC7
- Zdrojáky návrhu: `docs/navrh/*.dc.html` (snímek z 23. 11. 2026; pokud se plátno od té doby
  ručně měnilo, platí plátno)

## 1. Co stavíme

Statický web v češtině pro mladé lidi 13–26 let z Opavy. Hlavní cíle:

1. Na první pohled je vidět **příští zasedání** (kdy, kde, téma).
2. Je jasné, **jak se zapojit**, a jde to udělat hned.
3. OZDM si web **plní samo** přes redakční rozhraní: akce, reportáže, zápisy.

Repozitář: `vojtechsimetka/ozdm-website`. Hosting: GitHub Pages. Cílová doména později: `ozdm.cz`.

## 2. Technický základ

Stejné nastavení jako `snaha/kept-website` (https://github.com/snaha/kept-website). Než začneš,
přečti si jeho `CLAUDE.md`, `package.json`, `vite.config.ts`, `eslint.config.mjs`, `knip.ts`,
`.prettierrc` a `.github/workflows/*` a drž se jich.

- SvelteKit 3, Svelte 5 (runes), TypeScript strict, Tailwind CSS 4, pnpm 11, Node >= 22
- `@sveltejs/adapter-static`, všechny stránky prerenderované (`export const prerender = true`
  v `src/routes/+layout.ts`)
- Není `svelte.config.js`: nastavení SvelteKitu jde do pluginu `sveltekit(...)` ve `vite.config.ts`
- Importy přes `#lib/...` (pole `imports` v `package.json`), ne `$lib`; `#lib` importy mají plný
  název souboru včetně přípony
- Interní odkazy přes `resolve()` z `$app/paths` (hlídá to ESLint pravidlo
  `svelte/no-navigation-without-resolve`)
- Assety používané v komponentách patří do `src/lib/assets/` a importují se přes Vite; `static/` je
  jen pro soubory s pevnou adresou (favicony, `.nojekyll`, `admin/`)
- Externí odkazy na jednom místě v `src/lib/external-links.ts`
- Nikdy `null` (jen `undefined`) a nikdy `any`
- Názvy souborů kebab-case; komponenty jedné stránky u její routy, sdílené v `src/lib/components/`
- Logika bez UI má unit testy (Vitest) vedle zdrojáku
- Před commitem `pnpm format` a `pnpm check:all`; conventional commits
- Workflows: `check.yaml`, `deploy-prod.yaml` (větev `gh-pages` přes
  `JamesIves/github-pages-deploy-action`), náhledy PR

Rozdíl proti kept-website: web poběží nejdřív na `https://vojtechsimetka.github.io/ozdm-website/`,
tedy s base path `/ozdm-website`. `VITE_BASE_URL` proto musí být nastavený i v produkčním buildu
(a náhledy PR na `/ozdm-website/pr-{num}`). Po přechodu na vlastní doménu se base path vyprázdní.
Udělej to přepínatelné jednou proměnnou repozitáře.

## 3. Stránky a routy

| Routa | Stránka | Návrh (mobil / desktop) |
| --- | --- | --- |
| `/` | Úvod | `Mobil-Uvod` / `Main` |
| `/o-nas` | O nás | `Mobil-ONas` / `Desktop-ONas` |
| `/kalendar` | Kalendář akcí | `Mobil-Kalendar` / `Desktop-Kalendar` |
| `/akce/[slug]` | Detail zasedání nebo akce | `Mobil-Akce` / `Desktop-Akce` |
| `/co-se-delo` | Seznam reportáží | `Mobil-Novinky` / `Desktop-Novinky` |
| `/co-se-delo/[slug]` | Detail reportáže | návrh neexistuje, odvoď z detailu akce |
| `/zapisy` | Seznam zápisů podle roků | `Mobil-Zapisy` / `Desktop-Zapisy` |
| `/zapisy/[slug]` | Detail zápisu | `Mobil-Zapis` / `Desktop-Zapis` |
| `/pridej-se` | Jak se zapojit + formulář | `Mobil-Zapoj` / `Desktop-Zapoj` |
| `/kalendar.ics` | Odběr kalendáře | generovaný soubor |
| `/admin` | Redakční rozhraní | `Mobil-ZapisForm` ukazuje, jak má vypadat formulář zápisu |

Mobilní menu (`Mobil-Menu`) je překryv přes celou obrazovku, ne samostatná stránka.

Jeden responzivní web, ne dvě verze. Mobilní návrhy (390 px) jsou výchozí, desktopové (1440 px,
obsah max. 1200 px) ukazují rozložení od cca 900 px výš.

## 4. Vzhled

- Barvy: červená `#CC0001`, text a černá tlačítka `#1A1A1A`, podklad `#FFFFFF`, světlé plochy
  `#F5F4F2`, linky `#E4E4E7`, sekundární text `#3F3F46`, tlumený text `#52525B`, zlatá `#F6BE2C`
  (jen nadpisy v patičce a logo)
- **Červená je jen akcent, nikdy plná plocha.** Smí být na: zvýrazněném slově v hlavním nadpisu,
  malých štítcích a popiscích, ikonách, číslech, tečkách v kalendáři, tenkých obrysech. Tlačítka
  jsou černá (primární) nebo s černým obrysem (sekundární).
- Písmo: nadpisy Bricolage Grotesque (700, 800), text Inter (400–700). Fonty nahraj do repozitáře
  jako woff2 (subset latin + latin-ext kvůli češtině), ne z Google Fonts CDN.
- Zaoblení: karty 16–24 px, tlačítka a štítky pilulka.
- Ikony: jednoduché obrysové SVG (viz návrh), žádné emoji.
- Přístupnost: skutečné `<button>`, `<a>`, `<label>`; kontrast textu aspoň 4,5 : 1; dotykové plochy
  aspoň 44 px; `aria-label` u tlačítek jen s ikonou; funkční ovládání klávesnicí; respektuj
  `prefers-reduced-motion`.
- Místa pro fotky jsou v návrhu čárkované obdélníky. Dokud fotky nejsou, nech je tak.

Přesné rozměry, mezery a texty ber z `docs/navrh/*.dc.html`. Jsou to HTML soubory s inline styly;
bloky `<x-dc>`, `<sc-for>`, `<sc-if>` a `{{ … }}` jsou šablonovací syntaxe návrhového nástroje,
ne cílový kód. Adresy `/_blob/…` v nich jsou loga, viz níže.

### Logo

Soubory v `src/lib/assets/logo/`:

| Soubor | Použití |
| --- | --- |
| `ozdm-kratke.svg` | Záhlaví na mobilu, administrace |
| `ozdm-logo.svg` | Záhlaví na desktopu (červený text) |
| `ozdm-logo-negativ.svg` | Patička (tmavý podklad) |
| `ozdm-kratke-negativ.svg`, `ozdm-logo-cerny-text.svg` | rezerva |
| `ozdm-znak.svg` | Favicon, ikony |

Štít je levá polovina znaku Opavy z Wikimedia Commons (volné dílo), text Carlito Bold v křivkách.
Logo zatím OZDM neschválilo.

## 5. Obsah a datový model

Obsah je v souborech v repozitáři (`src/content/`), jeden soubor na položku, ve formátu, který umí
číst web i redakční rozhraní (JSON nebo Markdown s front matter – vyber podle toho, co redakční
rozhraní podporuje nejlépe). Načítání přes `import.meta.glob` s relativní cestou a validací typů.

```ts
type EventKind = 'zasedani' | 'akce'

type Event = {
  slug: string
  kind: EventKind
  title: string // např. "Prosincové zasedání: Evropa a vše kolem ní"
  start: string // ISO datum a čas, Europe/Prague
  end?: string
  place: string // výchozí: "Zasedací místnost rady města, Hláska, Horní náměstí 69"
  audience?: string // "Pro koho"
  summary?: string // jedna věta do seznamu a kalendáře
  program?: string[]
  guests?: string
  directions?: string
}

type NewsPost = {
  slug: string
  title: string
  date: string
  summary: string // 2–3 věty
  body?: string // Markdown
  photos: { src: string; alt: string }[]
  event?: string // slug akce, ke které reportáž patří
}

type Minutes = {
  slug: string
  event: string // slug zasedání; datum a místo se berou z něj
  published: boolean // false = koncept, na webu se neukáže
  chairedBy?: string
  recordedBy?: string
  attendeeCount?: number
  guestCount?: number
  points: { title: string; text: string }[] // povinné, aspoň jeden
  resolutions?: { text: string; votesFor?: number; votesAgainst?: number; abstained?: number }[]
  tasks?: { what: string; who: string; due?: string }[]
  attachments?: { label: string; file: string }[]
  legacyPdf?: string // staré zápisy existují jen jako PDF
}

type Person = { name: string; role: string; photo?: string }

type SiteSettings = {
  email: string
  instagram: string
  facebook: string
  address: string[]
  people: Person[]
  timeline: { year: number; text: string }[]
}
```

Pravidla:

- **Příští zasedání** = nejbližší budoucí `Event` s `kind: 'zasedani'`. Vybírá se v prohlížeči podle
  aktuálního data, aby proběhlá akce zmizela i bez nového buildu. Když žádné není, karta ukáže
  „Termín dalšího zasedání upřesníme“. K tomu noční build přes `schedule` ve workflow.
- Detail proběhlého zasedání ukáže odkaz na zápis (pokud je `published`) a na reportáž.
- Seznam zápisů: nové zápisy vedou na stránku zápisu („Číst“), záznamy s `legacyPdf` na soubor
  („PDF“).
- Úvod ukazuje dvě (mobil) až tři (desktop) nejnovější reportáže.
- Ve veřejném zápisu se neuvádí jmenný seznam přítomných, jen počty.

### Co je skutečné a co ukázkové

Skutečné (můžeš použít jako výchozí obsah):

- Kontakt: `ozdm@svcopava.cz`, Středisko volného času Opava, Jaselská 4, 746 01 Opava
- Instagram `https://www.instagram.com/o_z_d_m/`, Facebook
  `https://www.facebook.com/OpavskeZastupitelstvoDetiaMladeze/`
- Místo zasedání: zasedací místnost rady města, Hláska, Horní náměstí 69
- Fakta: členové 13–26 let, vznik 2000 (některé zdroje uvádějí 2002), od 2013 pod Střediskem
  volného času, apolitické, zasedá zhruba 1× měsíčně
- Zasedání 26. 3. 2026, 8:00–12:30, „Evropa a vše kolem ní“
- Reportáž 1. 3. 2026 „Únor patřil pedagogice a hodnotovému vzdělávání“
- Debata kandidátů na primátora v Klubu Art, 22. 9. 2026 (datum ověřit)
- Bazar knih, prosinec 2025: osmý ročník, 13 tisíc Kč pro Sírius
- Archivní zápisy jako PDF: říjen 2023 („Digitální a jiný detox“), 17. 2. 2020
- Časová osa: 2000 vznik při středisku Areka a první předvolební debata; 2013 přechod pod SVČ;
  2024 první debata k volbám do Evropského parlamentu; 2026 debata kandidátů na primátora

Ukázkové (nahraď nebo jasně označ jako ukázku):

- Termíny v kalendáři: zasedání 3. 12. 2026 a 7. 1. 2027, bazar knih 5. 12. 2026, Maraton psaní
  dopisů 10. 12. 2026
- Všechny marketingové texty stránek (jsou návrh, ne převzaté formulace OZDM)
- Všechno v hranatých závorkách: `[ČAS]`, `[TÉMA]`, `[JMÉNO]`, `[BOD PROGRAMU]`…

Telefon z webnode stránek do webu nedávej, může být zastaralý.

## 6. Funkce

- **Kalendář** (`/kalendar`): měsíční mřížka od pondělí, přepínání měsíců, filtr Vše / Zasedání /
  Akce, klik na den vyfiltruje seznam, klik znovu výběr zruší. Na desktopu je název akce přímo
  v políčku dne, na mobilu tečka (červená = zasedání, černá = akce). Logiku mřížky a filtrů dej do
  `src/lib/` s testy.
- **Odběr kalendáře**: `/kalendar.ics` generovaný při buildu ze všech akcí (správné časové pásmo,
  stabilní UID). Tlačítka „Odebírat kalendář“ a „Přidat do kalendáře“ (u detailu jedna akce).
- **Zápis jako PDF**: tlačítka „Stáhnout PDF“ a „Vytisknout“ spouští tisk prohlížeče; připrav
  tiskový styl stránky zápisu (bez záhlaví, patičky a tlačítek, s logem a údaji o zasedání).
- **Formulář „Přidej se“**: pole Jméno, E-mail, Škola (nepovinné), zpráva. Statický web neumí
  posílat e-maily; navrhni řešení (služba pro formuláře, nebo `mailto:` s předvyplněným textem)
  a zeptej se, než nějakou službu zapojíš. Bez JavaScriptu musí formulář pořád nějak fungovat.
- **SEO a sdílení**: `<title>`, popis a Open Graph na každé stránce, `lang="cs"`, sitemap, 404.

## 7. Redakční rozhraní (`/admin`)

Rozhodnutí: obsah v souborech + webové redakční rozhraní nad repozitářem. Navržené je Sveltia CMS
(https://github.com/sveltia/sveltia-cms): statická stránka `static/admin/index.html`, která načte
skript CMS, a `config.yml` s kolekcemi. Před zapojením ověř v aktuální dokumentaci:

- jak se CMS načítá a konfiguruje (a jestli se skript vyplatí připnout na konkrétní verzi),
- přihlášení na GitHub Pages: osobní přístupový token, nebo OAuth přes autentizátor
  (https://github.com/sveltia/sveltia-cms-auth); redaktoři potřebují GitHub účet s právem zápisu,
- jestli umí koncept a schválení jako samostatný krok. Pokud ne, stačí pole `published`,
- nahrávání fotek a příloh (kam se ukládají, zmenšování).

Kolekce: Akce a zasedání, Co se dělo, Zápisy, Nastavení webu (kontakty, lidé, časová osa).
Formulář zápisu má odpovídat návrhu `Mobil-ZapisForm`: výběr zasedání, kdo vedl, kdo zapsal, počet
přítomných, hosté, opakovatelné body programu, usnesení, opakovatelné úkoly, přílohy. Popisky polí
česky, povinné jen body programu.

Kdyby Sveltia CMS nevyhovovalo, obsah zůstává v obyčejných souborech a rozhraní jde vyměnit.

## 8. Hotovo je, když

- `pnpm check:all` a `pnpm build` projdou a CI je zelené
- web běží na GitHub Pages včetně náhledů PR
- všechny stránky z tabulky v kapitole 3 odpovídají návrhu na 390 px i 1440 px
- kalendář, odběr `.ics`, tisk zápisu a mobilní menu fungují
- přes `/admin` jde přidat akci, reportáž a zápis a změna se po uložení objeví na webu
- `README.md` popisuje vývoj, nasazení a jak se plní obsah (krátký návod pro redaktora)

## 9. Otevřené otázky (neblokují stavbu)

- Kdo bude web spravovat; schválení loga; jak uvádět jména v zápisech
- Kdo vlastní doménu ozdm.cz a kdy ji přesměrovat
- Přenést staré články a zápisy z WordPressu a Webnode, nebo začít načisto
- Rok vzniku (2000 vs. 2002)
