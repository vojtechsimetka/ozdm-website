<script lang="ts">
  import Icon from '#lib/components/icon.svelte'
  import Seo from '#lib/components/seo.svelte'
  import SocialLinks from '#lib/components/social-links.svelte'
  import { mailto } from '#lib/mailto.ts'

  import JoinForm from './join-form.svelte'

  let { data } = $props()

  const STEPS = [
    { title: 'Napiš nám', text: 'Formulářem na téhle stránce, e-mailem nebo na Instagramu.' },
    {
      title: 'Přijď se podívat',
      text: 'Na zasedání na Hlásce poznáš ostatní a uvidíš, jestli tě to baví.',
    },
    { title: 'Pusť se do toho', text: 'Vyber si akci nebo téma, nebo přines vlastní nápad.' },
  ]
</script>

<Seo
  title="Přidej se"
  description="Je ti 13 až 26 a chceš v Opavě něco změnit? Napiš nám a přijď se podívat na zasedání OZDM na Hlásku."
/>

<div class="desk:wrap desk:grid desk:grid-cols-2 desk:items-start desk:gap-14 desk:py-14">
  <div class="flex flex-col desk:gap-8">
    <div class="flex flex-col gap-3 px-5 pt-6 pb-7 desk:gap-6 desk:p-0">
      <h1 class="h-page">Přidej se</h1>
      <p class="text-[17px] text-secondary desk:text-xl">
        Nemusíš být ve školním parlamentu. Stačí ti být mezi 13 a 26 lety a chtít v Opavě něco
        změnit.
      </p>
    </div>
    <ol class="flex flex-col gap-5 bg-soft px-5 py-7 desk:gap-6 desk:bg-transparent desk:p-0">
      {#each STEPS as { title, text }, index (title)}
        <li class="flex gap-3.5 desk:gap-4">
          <span
            class="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-white font-display text-lg font-extrabold text-accent desk:size-11 desk:text-xl"
          >
            {index + 1}
          </span>
          <div class="flex flex-col gap-0.5">
            <h2 class="font-display text-xl leading-[1.2] font-bold desk:text-2xl">{title}</h2>
            <p class="text-[15px] desk:text-[17px] desk:text-secondary">{text}</p>
          </div>
        </li>
      {/each}
    </ol>
  </div>

  <section
    aria-label="Kontaktní formulář"
    class="flex flex-col gap-4 px-5 pt-7 pb-8 desk:rounded-3xl desk:bg-soft desk:p-8"
  >
    <h2 class="h-section">Napiš nám</h2>
    <JoinForm email={data.contacts.email} />
    <!-- eslint-disable svelte/no-navigation-without-resolve -- external links -->
    <div class="flex flex-col gap-1 border-t border-line pt-4 desk:border-zinc-300">
      <h3 class="font-semibold">Nebo nám napiš přímo</h3>
      <a
        href={mailto(data.contacts.email, 'Chci se přidat')}
        class="group flex min-h-11 items-center gap-3"
      >
        <Icon name="mail" size={24} />
        <span class="sr-only">E-mail:</span>
        <span class="leading-snug underline group-hover:no-underline">{data.contacts.email}</span>
      </a>
      <SocialLinks contacts={data.contacts} />
    </div>
    <!-- eslint-enable svelte/no-navigation-without-resolve -->
  </section>
</div>
