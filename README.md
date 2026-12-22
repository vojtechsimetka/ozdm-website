# Web OZDM

Web Opavského zastupitelstva dětí a mládeže. Statický SvelteKit na GitHub Pages, obsah v souborech
v tomhle repozitáři. Zadání je v [docs/ZADANI.md](docs/ZADANI.md), návrh obrazovek v `docs/navrh/`.

## Jak se plní obsah (pro redaktory)

Otevři `/admin/` na adrese webu a přihlas se účtem na GitHubu, který má právo zápisu do tohoto
repozitáře. Uložená změna je na webu za několik minut.

**Přihlášení tokenem.** Na GitHubu otevři Settings → Developer settings → Fine-grained tokens a
vytvoř token jen pro tento repozitář s právy _Contents: Read and write_ a _Pull requests: Read and
write_. V administraci zvol přihlášení tokenem a vlož ho. Token nikomu neposílej.

| Co              | Kdy                | Na co myslet                                                             |
| --------------- | ------------------ | ------------------------------------------------------------------------ |
| Akce a zasedání | 2–3 týdny předem   | Příští zasedání se na úvodní stránku a do menu dostane samo podle data   |
| Co se dělo      | do týdne po akci   | 2–3 věty, 4–6 fotek s popisky; fotky se zmenší samy                      |
| Zápisy          | po každém zasedání | Vyber zasedání, vyplň aspoň jeden bod; jména přítomných nepiš, jen počty |
| Nastavení webu  | když se něco změní | Kontakty, lidé na stránce O nás, časová osa                              |

- **Zápis má schvalování.** Uloží se jako koncept, pak ho pošleš ke schválení a na webu je až po
  zveřejnění.
- **Neznáš čas?** Zapni „Čas ještě neznáme“. Neznáš den? Vyplň „Přibližné datum“.
- **Ukázkový obsah** má na webu štítek „Ukázková data“. Před spuštěním ho smaž nebo přepiš a štítek vypni.
- **Úvodní okno** s upozorněním na ukázkový web se vypíná v Nastavení webu („Ukázkový web“).
- Akci, na kterou odkazuje zápis nebo reportáž, nemaž. Web by se nesestavil a zůstala by na něm
  předchozí verze.

## Vývoj

Potřebuješ Node 22+ a pnpm 11.

```bash
pnpm install
pnpm dev
```

| Příkaz           | Co dělá                                      |
| ---------------- | -------------------------------------------- |
| `pnpm build`     | Sestaví web do `build/`                      |
| `pnpm preview`   | Ukáže sestavený web                          |
| `pnpm format`    | Zformátuje kód                               |
| `pnpm check:all` | Lint, typy, knip a testy; pusť před commitem |

Administraci vyzkoušíš bez přihlášení: spusť `pnpm dev`, v Chromu nebo Edgi otevři
`http://localhost:5173/admin/index.html` a zvol práci s místním repozitářem.

| Kde                         | Co                                                             |
| --------------------------- | -------------------------------------------------------------- |
| `src/content/`              | Obsah v JSON, jeden soubor na položku; název souboru je adresa |
| `src/lib/content-schema.ts` | Pravidla obsahu, kontrolují se při sestavení                   |
| `src/lib/server/content.ts` | Načtení obsahu a vazby mezi akcemi, zápisy a reportážemi       |
| `static/admin/config.yml`   | Pole v administraci; musí odpovídat pravidlům obsahu           |
| `static/uploads/`           | Fotky a přílohy nahrané přes administraci                      |

## Nasazení

Push do `main` web sestaví a nahraje do větve `gh-pages`. Stejný build běží každou noc. Každý pull
request dostane náhled na `/pr-{číslo}/`.

První spuštění: v repozitáři nastav Settings → Pages → _Deploy from a branch_ → `gh-pages` a
Settings → Actions → General → _Read and write permissions_.

**Přechod na vlastní doménu:** nastav doménu v Settings → Pages, přidej proměnnou repozitáře
`SITE_URL` (například `https://ozdm.cz`) a uprav `site_url` v `static/admin/config.yml`.

**Přihlášení do administrace tlačítkem** místo tokenu vyžaduje autentizátor, viz
[dokumentace Sveltia CMS](https://sveltiacms.app/en/docs/backends/github). Jeho adresa patří do
`base_url` v `static/admin/config.yml`.

## Licence písem, znaku a ikon

Bricolage Grotesque a Inter mají licenci SIL OFL (texty jsou v `src/lib/assets/fonts/`). Štít v logu
vychází ze [znaku Opavy](https://commons.wikimedia.org/wiki/File:Opava_CoA.svg) (volné dílo). Ikony sociálních sítí jsou ze
[Simple Icons](https://simpleicons.org) (CC0).
