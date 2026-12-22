<script lang="ts">
  import { resolve } from '$app/paths'

  import BackLink from '#lib/components/back-link.svelte'
  import Icon, { type IconName } from '#lib/components/icon.svelte'
  import Placeholder from '#lib/components/placeholder.svelte'
  import SampleBadge from '#lib/components/sample-badge.svelte'
  import SampleNote from '#lib/components/sample-note.svelte'
  import Seo from '#lib/components/seo.svelte'
  import { KIND_LABELS, formatEventDate, formatEventWhen, isPast } from '#lib/events.ts'
  import externalLinks from '#lib/external-links.ts'
  import { mailto } from '#lib/mailto.ts'
  import { useNow } from '#lib/now.svelte.ts'
  import { uploadUrl } from '#lib/uploads.ts'

  let { data } = $props()

  const now = useNow(() => data.builtAt)
  let event = $derived(data.event)
  let past = $derived(isPast(event, now.current))
  let isMeeting = $derived(event.kind === 'zasedani')
  let details = $derived<{ icon: IconName; label: string; text?: string }[]>([
    { icon: 'clock', label: 'Kdy', text: formatEventWhen(event, now.current) },
    { icon: 'pin', label: 'Kde', text: event.place },
    { icon: 'person', label: 'Pro koho', text: event.audience },
  ])
</script>

<Seo
  sample={event.sample}
  title={event.title}
  description={event.summary ?? `${event.title}: ${formatEventDate(event)}, ${event.place}.`}
/>

<div class="flex flex-col desk:wrap desk:gap-5 desk:pt-8 desk:pb-16">
  <div class="flex px-5 pt-3 desk:p-0">
    <BackLink path="kalendar/" label="Kalendář akcí" />
  </div>
  <div
    class="grid gap-3.5 desk:grid-cols-[minmax(0,1fr)_340px] desk:grid-rows-[auto_1fr] desk:gap-x-12 desk:gap-y-8"
  >
    <div class="flex flex-col gap-3.5 px-5 pt-3.5 desk:p-0">
      <div class="flex items-center gap-2">
        <span class="tag {isMeeting ? 'border-accent text-accent' : 'border-ink'}">
          {KIND_LABELS[event.kind]}
        </span>
        {#if event.sample}<SampleBadge />{/if}
      </div>
      <h1 class="h-page wrap-break-word">{event.title}</h1>
      {#if event.sample}<SampleNote />{/if}
    </div>

    <aside
      aria-label="Praktické informace"
      class="flex flex-col gap-3.5 px-5 pb-7 desk:row-span-2 desk:gap-6 desk:self-start desk:rounded-3xl desk:border-2 desk:border-line desk:p-7"
    >
      <dl
        class="flex flex-col gap-3.5 rounded-2xl border-2 border-line p-[18px] desk:gap-[18px] desk:border-0 desk:p-0"
      >
        {#each details as { icon, label, text } (label)}
          {#if text}
            <div class="flex gap-3">
              <span class="pt-0.5 text-accent"><Icon name={icon} size={22} /></span>
              <div class="flex flex-col">
                <dt class="text-xs leading-normal font-bold tracking-[0.06em] text-muted uppercase">
                  {label}
                </dt>
                <dd class="font-medium">{text}</dd>
              </div>
            </div>
          {/if}
        {/each}
      </dl>
      {#if !past}
        <div class="flex flex-col gap-3.5 desk:gap-2.5">
          <!-- eslint-disable svelte/no-navigation-without-resolve -- e-mail and a file -->
          <a href={mailto(data.contacts.email, `Přijdu: ${event.title}`)} class="btn btn-primary">
            Dej vědět, že přijdeš
          </a>
          {#if event.dateLabel === undefined}
            <a href="kalendar.ics" download="{event.slug}.ics" class="btn btn-secondary">
              <Icon name="calendar" />Přidat do kalendáře
            </a>
          {/if}
          <!-- eslint-enable svelte/no-navigation-without-resolve -->
        </div>
      {/if}
    </aside>

    <div class="flex flex-col desk:gap-8">
      {#if event.summary}
        <p class="px-5 pb-7 text-[17px] text-secondary desk:p-0 desk:text-xl">{event.summary}</p>
      {/if}
      {#if event.program.length > 0}
        <section class="flex flex-col gap-3 bg-soft px-5 py-7 desk:bg-transparent desk:p-0">
          <h2 class="h-section">Program</h2>
          <ol class="flex list-decimal flex-col gap-2 pl-[22px] text-secondary desk:pl-6">
            {#each event.program as item, index (index)}<li>{item}</li>{/each}
          </ol>
        </section>
      {/if}
      {#if event.guests}
        <section class="flex flex-col gap-3 px-5 py-7 desk:p-0">
          <h2 class="h-section">Hosté</h2>
          <p class="whitespace-pre-line text-secondary">{event.guests}</p>
        </section>
      {/if}
      {#if !past}
        <section class="flex flex-col gap-3 px-5 pb-7 desk:p-0">
          <h2 class="h-section">Jak se k nám dostaneš</h2>
          <Placeholder label="Mapa: {event.place}" class="h-[180px] desk:h-[300px]" />
          {#if event.directions}
            <p class="whitespace-pre-line text-secondary">{event.directions}</p>
          {/if}
          <!-- eslint-disable svelte/no-navigation-without-resolve -- external link -->
          <a
            href={externalLinks.mapSearch(event.place)}
            class="link inline-flex min-h-11 items-center self-start font-semibold"
          >
            Otevřít v mapách
          </a>
          <!-- eslint-enable svelte/no-navigation-without-resolve -->
        </section>
      {/if}
      <div class="px-5 pb-8 desk:p-0">
        <div class="rounded-2xl bg-soft p-[18px] text-secondary desk:p-5">
          {#if data.minutes || data.post}
            <ul class="flex flex-col">
              {#if data.minutes}
                <li>
                  <!-- eslint-disable svelte/no-navigation-without-resolve -- may be a PDF -->
                  <a
                    href={data.minutes.legacyPdf === undefined
                      ? resolve(`zapisy/${data.minutes.slug}/`)
                      : uploadUrl(data.minutes.legacyPdf)}
                    class="link inline-block py-2.5 font-semibold text-ink"
                  >
                    {data.minutes.legacyPdf === undefined
                      ? 'Zápis ze zasedání'
                      : 'Zápis ze zasedání (PDF)'}
                  </a>
                  <!-- eslint-enable svelte/no-navigation-without-resolve -->
                </li>
              {/if}
              {#if data.post}
                <li>
                  <a
                    href={resolve(`co-se-delo/${data.post}/`)}
                    class="link inline-block py-2.5 font-semibold text-ink"
                  >
                    {isMeeting ? 'Reportáž a fotky ze zasedání' : 'Reportáž a fotky z akce'}
                  </a>
                </li>
              {/if}
            </ul>
          {:else if past}
            {isMeeting ? 'Zápis a fotky připravujeme.' : 'Reportáž a fotky připravujeme.'}
          {:else}
            {isMeeting
              ? 'Po zasedání tady najdeš zápis a fotky.'
              : 'Po akci tady najdeš reportáž a fotky.'}
          {/if}
        </div>
      </div>
    </div>
  </div>
</div>
