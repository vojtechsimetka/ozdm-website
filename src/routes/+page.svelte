<script lang="ts">
  import { resolve } from '$app/paths'

  import Facts from '#lib/components/facts.svelte'
  import Icon, { type IconName } from '#lib/components/icon.svelte'
  import NewsCard from '#lib/components/news-card.svelte'
  import NextMeetingCard from '#lib/components/next-meeting-card.svelte'
  import Seo from '#lib/components/seo.svelte'
  import { nextMeeting } from '#lib/events.ts'
  import { useNow } from '#lib/now.svelte.ts'

  let { data } = $props()

  const now = useNow(() => data.builtAt)
  let meeting = $derived(nextMeeting(data.upcomingMeetings, now.current))

  const SHORTCUTS = [
    { path: 'kalendar/', label: 'Kalendář akcí', icon: 'calendar' },
    { path: 'co-se-delo/', label: 'Co se dělo', icon: 'news' },
    { path: 'zapisy/', label: 'Zápisy', icon: 'document' },
    { path: 'pridej-se/', label: 'Přidej se', icon: 'person' },
  ] as const satisfies { path: string; label: string; icon: IconName }[]

  // The mobile design uses shorter texts
  const ACTIVITIES = [
    {
      title: 'Zasedání s hosty',
      short: 'Každý měsíc jedno téma a hosté, kteří mu rozumí.',
      long: 'Každý měsíc jedno téma, od Evropy přes digitální detox po hodnotové vzdělávání. Chodí za námi hosté, kteří tématu rozumí.',
    },
    {
      title: 'Předvolební debaty',
      short: 'Od roku 2000. Dopoledne pro školy, odpoledne pro veřejnost.',
      long: 'Pořádáme je od roku 2000. Dopoledne pro školy, odpoledne pro veřejnost, vždy s kandidáty tváří v tvář.',
    },
    {
      title: 'Charitativní bazar knih',
      short: 'Na vánočních trzích prodáváme knihy na dobrou věc.',
      long: 'Každý rok prodáváme na opavských vánočních trzích knihy a výtěžek věnujeme na dobrou věc.',
    },
    {
      title: 'Akce pro město',
      short: 'Ukliďme Opavu, Maraton psaní dopisů a další.',
      long: 'Ukliďme Opavu, Maraton psaní dopisů a další akce, do kterých se pouštíme společně.',
    },
  ]

  let steps = $derived([
    {
      title: 'Napiš nám',
      text: `Ozvi se na ${data.contacts.email} nebo na Instagramu @o_z_d_m. Odpovíme a řekneme ti, kdy je další zasedání.`,
    },
    {
      title: 'Přijď se podívat',
      text: 'Přijď na zasedání na Hlásku. Poslechneš si hosty, poznáš ostatní a uvidíš, jestli tě to baví.',
    },
    {
      title: 'Pusť se do toho',
      text: 'Vyber si akci nebo téma, které tě zajímá, a pomoz ho připravit. Nebo přines vlastní nápad.',
    },
  ])
</script>

<Seo
  description="Městský parlament mladých v Opavě pro lidi od 13 do 26 let. Každý měsíc zasedáme na Hlásce, zveme hosty, pořádáme debaty a akce pro město."
/>

<section
  class="wrap grid gap-6 pt-7 pb-8 desk:grid-cols-[minmax(0,1fr)_340px] desk:gap-12 desk:pt-[72px] desk:pb-20"
>
  <div class="flex flex-col justify-center gap-4 desk:gap-7">
    <p class="eyebrow desk:text-[15px] desk:font-semibold">Městský parlament mladých · 13–26 let</p>
    <h1
      class="font-display text-[46px] leading-none font-extrabold tracking-[-0.02em] desk:text-[clamp(44px,7vw,88px)]"
    >
      Opava je i tvoje. <span class="text-accent">Mluv do ní.</span>
    </h1>
    <p
      class="max-w-[620px] text-[17px] text-secondary desk:text-[clamp(18px,2vw,22px)] desk:leading-normal"
    >
      Jsme Opavské zastupitelstvo dětí a mládeže. Každý měsíc se scházíme na Hlásce, zveme hosty,
      pořádáme debaty a akce pro město.
    </p>
    <div class="flex flex-col gap-2.5 pt-1 desk:flex-row desk:gap-3 desk:pt-0">
      <a
        href={resolve('pridej-se/')}
        class="btn btn-primary desk:min-h-[59px] desk:px-7 desk:text-lg"
      >
        Chci se přidat
      </a>
      <a href={resolve('o-nas/')} class="btn btn-secondary desk:hidden">Kdo jsme</a>
      <a
        href="#co-delame"
        class="btn btn-secondary hidden desk:inline-flex desk:min-h-[59px] desk:px-7 desk:text-lg"
      >
        Co děláme
      </a>
    </div>
  </div>
  <NextMeetingCard {meeting} />
</section>

<nav aria-label="Rychlé odkazy" class="grid grid-cols-2 gap-3 px-5 pb-8 desk:hidden">
  {#each SHORTCUTS as { path, label, icon } (path)}
    <a
      href={resolve(path)}
      class="flex flex-col gap-2 rounded-2xl border-2 border-line p-4 font-bold"
    >
      <span class="text-accent"><Icon name={icon} size={26} /></span>{label}
    </a>
  {/each}
</nav>

<section class="wrap hidden grid-cols-2 gap-12 py-[72px] desk:grid">
  <div class="flex flex-col gap-5">
    <h2 class="h-home">Kdo jsme</h2>
    <p class="text-[19px] text-secondary">
      OZDM je apolitické sdružení mladých lidí, které funguje od roku 2000 a od roku 2013 patří pod
      Středisko volného času Opava. Učíme se tu vystupovat, argumentovat a starat se o město, ve
      kterém žijeme.
    </p>
    <p class="text-[19px] text-secondary">
      Členy jsou zástupci školních parlamentů i lidé, kteří přišli sami za sebe.
    </p>
  </div>
  <Facts />
</section>

<section id="co-delame" class="bg-soft">
  <div class="wrap flex flex-col gap-3.5 py-8 desk:gap-8 desk:py-[72px]">
    <h2 class="h-home">Co děláme</h2>
    <ul class="grid gap-3.5 desk:grid-cols-4 desk:gap-5">
      {#each ACTIVITIES as { title, short, long }, index (title)}
        <li
          class="flex flex-col gap-1.5 rounded-2xl bg-white p-[18px] desk:gap-3 desk:rounded-[20px] desk:p-7"
        >
          <span class="font-display text-base font-extrabold text-accent desk:text-xl">
            0{index + 1}
          </span>
          <h3 class="font-display text-xl leading-[1.2] font-bold desk:text-2xl">{title}</h3>
          <p class="text-[15px] text-secondary desk:text-base">
            <span class="desk:hidden">{short}</span>
            <span class="hidden desk:inline">{long}</span>
          </p>
        </li>
      {/each}
    </ul>
  </div>
</section>

<section class="wrap hidden flex-col gap-9 py-[72px] desk:flex">
  <div class="flex max-w-[720px] flex-col gap-3">
    <h2 class="h-home">Jak se zapojit</h2>
    <p class="text-[19px]">
      Nemusíš být ve školním parlamentu. Stačí ti být mezi 13 a 26 lety a chtít v Opavě něco změnit.
    </p>
  </div>
  <ol class="grid grid-cols-3 gap-5">
    {#each steps as { title, text }, index (title)}
      <li class="flex flex-col gap-3 rounded-[20px] border-2 border-line p-[26px]">
        <span
          class="flex size-11 items-center justify-center rounded-full border-2 border-accent font-display text-xl font-extrabold text-accent"
        >
          {index + 1}
        </span>
        <h3 class="font-display text-2xl leading-[1.2] font-bold">{title}</h3>
        <p class="text-base text-secondary">{text}</p>
      </li>
    {/each}
  </ol>
  <a href={resolve('pridej-se/')} class="btn btn-primary min-h-[59px] self-start px-7 text-lg">
    Napsat OZDM
  </a>
</section>

{#if data.news.length > 0}
  <section class="wrap flex flex-col gap-6 py-8 desk:gap-8 desk:py-[72px]">
    <div class="flex items-baseline justify-between gap-6">
      <h2 class="h-home">Co se dělo</h2>
      <a href={resolve('co-se-delo/')} class="link hidden py-3 font-bold desk:block">
        Všechny novinky
      </a>
    </div>
    <div class="grid gap-6 desk:grid-cols-3">
      {#each data.news as post, index (post.slug)}
        <NewsCard {post} level="h3" class={index === 2 ? 'hidden desk:flex' : ''} />
      {/each}
    </div>
    <a href={resolve('co-se-delo/')} class="btn btn-secondary desk:hidden">Všechny novinky</a>
  </section>
{/if}

<section class="hidden bg-soft desk:block">
  <div class="wrap flex items-center justify-between gap-12 py-14">
    <div class="flex flex-col gap-2">
      <h2 class="font-display text-[clamp(26px,3vw,34px)] leading-[1.15] font-extrabold">
        Zápisy ze zasedání
      </h2>
      <p class="text-secondary">
        Z každého zasedání zveřejňujeme zápis. Přečteš si ho přímo na webu nebo stáhneš jako PDF.
      </p>
    </div>
    <a href={resolve('zapisy/')} class="btn btn-primary shrink-0">Otevřít zápisy</a>
  </div>
</section>
