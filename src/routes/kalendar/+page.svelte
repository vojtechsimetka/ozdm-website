<script lang="ts">
  import { resolve } from '$app/paths'
  import { page } from '$app/state'

  import {
    type KindFilter,
    type Month,
    dateString,
    dayLabel,
    isOnDay,
    monthGrid,
    monthLabel,
    monthOf,
    selectEvents,
    shiftMonth,
  } from '#lib/calendar.ts'
  import Icon from '#lib/components/icon.svelte'
  import SampleBadge from '#lib/components/sample-badge.svelte'
  import Seo from '#lib/components/seo.svelte'
  import { formatDate, parseDate, weekdayShort } from '#lib/dates.ts'
  import { KIND_LABELS, formatEventTime } from '#lib/events.ts'
  import { useNow } from '#lib/now.svelte.ts'

  let { data } = $props()

  const now = useNow(() => data.builtAt)
  let currentMonth = $derived(monthOf(now.current))

  let pickedMonth = $state<Month>()
  let filter = $state<KindFilter>('vse')
  let day = $state<number>()

  let month = $derived(pickedMonth ?? currentMonth)
  let monthEvents = $derived(selectEvents(data.events, month, filter))
  let shown = $derived(selectEvents(data.events, month, filter, day))
  let isCurrentMonth = $derived(
    month.year === currentMonth.year && month.month === currentMonth.month,
  )
  let listTitle = $derived.by(() => {
    if (day !== undefined) return formatDate(dateString(month, day))
    return isCurrentMonth ? 'Tento měsíc' : monthLabel(month)
  })
  let icsUrl = $derived(new URL('../kalendar.ics', page.url.href).href)

  const FILTERS: { value: KindFilter; label: string }[] = [
    { value: 'vse', label: 'Vše' },
    { value: 'zasedani', label: 'Zasedání' },
    { value: 'akce', label: 'Akce' },
  ]
  const WEEKDAYS = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne']

  function move(by: number) {
    pickedMonth = shiftMonth(month, by)
    day = undefined
  }

  function pickFilter(value: KindFilter) {
    filter = value
    day = undefined
  }
</script>

<Seo
  title="Kalendář akcí"
  description="Zasedání OZDM na Hlásce, debaty, bazar knih a další akce v Opavě. Kalendář si můžeš odebírat v telefonu."
/>

{#snippet arrow(label: string, icon: 'left' | 'right', by: number)}
  <button
    type="button"
    aria-label={label}
    onclick={() => move(by)}
    class="flex size-12 items-center justify-center rounded-full border-2 border-line bg-white hover:border-ink"
  >
    <Icon name={icon} size={24} />
  </button>
{/snippet}

<div class="wrap flex flex-col gap-4 pt-6 desk:gap-7 desk:py-14">
  <div class="flex flex-col gap-4 desk:flex-row desk:items-end desk:justify-between desk:gap-8">
    <h1 class="h-page">Kalendář akcí</h1>
    <div role="group" aria-label="Zobrazit" class="flex flex-wrap gap-2">
      {#each FILTERS as { value, label } (value)}
        <button
          type="button"
          aria-pressed={filter === value}
          onclick={() => pickFilter(value)}
          class="chip {filter === value ? 'border-ink bg-ink text-white' : 'border-line bg-white'}"
        >
          {label}
        </button>
      {/each}
    </div>
  </div>

  <div class="grid desk:grid-cols-[minmax(0,1fr)_340px] desk:items-start desk:gap-10">
    <div class="flex flex-col gap-4 pb-7 desk:gap-3 desk:pb-0">
      <div class="flex items-center justify-between pt-1 desk:pt-0">
        {@render arrow('Předchozí měsíc', 'left', -1)}
        <p aria-live="polite" class="font-display text-[22px] font-extrabold desk:text-[28px]">
          {monthLabel(month)}
        </p>
        {@render arrow('Další měsíc', 'right', 1)}
      </div>
      <div
        aria-hidden="true"
        class="grid grid-cols-7 gap-1 text-center text-[13px] font-bold text-muted desk:gap-1.5 desk:px-2 desk:text-left desk:text-sm"
      >
        {#each WEEKDAYS as weekday (weekday)}<span>{weekday}</span>{/each}
      </div>
      <div class="grid grid-cols-7 gap-1 desk:gap-1.5">
        {#each monthGrid(month) as cell, index (index)}
          {#if cell === undefined}
            <span></span>
          {:else}
            {const date = $derived(dateString(month, cell))}
            {const onDay = $derived(monthEvents.filter((event) => isOnDay(event, date)))}
            {const selected = $derived(day === cell)}
            {const isMeeting = $derived(onDay.some(({ kind }) => kind === 'zasedani'))}
            <button
              type="button"
              aria-label={[dayLabel(month, cell), ...onDay.map(({ title }) => title)].join(', ')}
              aria-pressed={selected}
              aria-current={date === now.current.slice(0, 10) ? 'date' : undefined}
              onclick={() => (day = selected ? undefined : cell)}
              class={[
                'flex h-12 flex-col items-center justify-center gap-[3px] overflow-hidden rounded-xl border-2 font-semibold hover:border-ink desk:h-24 desk:items-start desk:justify-start desk:gap-1 desk:p-2 desk:text-left',
                selected && 'border-ink bg-ink text-white',
                !selected && onDay.length > 0 && 'border-line bg-white',
                !selected && onDay.length === 0 && 'border-transparent bg-white desk:border-line',
              ]}
            >
              <span class="text-base leading-normal desk:font-bold">{cell}</span>
              <span
                class={[
                  'size-1.5 rounded-full desk:hidden',
                  onDay.length > 0 && selected && 'bg-white',
                  onDay.length > 0 && !selected && (isMeeting ? 'bg-accent' : 'bg-ink'),
                ]}
              ></span>
              {#if onDay.length > 0}
                <span
                  class={[
                    'hidden w-full text-[13px] leading-[1.25] wrap-break-word desk:line-clamp-3',
                    !selected && onDay[0].kind === 'zasedani' && 'text-accent',
                  ]}
                >
                  {onDay.map(({ title }) => title).join(', ')}
                </span>
              {/if}
            </button>
          {/if}
        {/each}
      </div>
      <div class="flex gap-4 text-sm text-muted desk:gap-5 desk:pt-1">
        <span class="flex items-center gap-1.5">
          <span class="size-2.5 rounded-full bg-accent"></span>Zasedání
        </span>
        <span class="flex items-center gap-1.5">
          <span class="size-2.5 rounded-full bg-ink"></span>Akce
        </span>
      </div>
    </div>

    <section
      aria-label="Seznam akcí"
      class="-mx-5 flex flex-col gap-3.5 bg-soft px-5 pt-7 pb-8 desk:mx-0 desk:rounded-3xl desk:p-7"
    >
      <h2 class="font-display text-2xl leading-[1.15] font-extrabold desk:text-[26px]">
        {listTitle}
      </h2>
      {#each shown as event (event.slug)}
        {const time = $derived(formatEventTime(event))}
        <a
          href={resolve(`akce/${event.slug}/`)}
          class="group flex items-stretch gap-3.5 rounded-2xl bg-white p-3.5"
        >
          <span
            class={[
              'flex w-14 shrink-0 flex-col items-center justify-center rounded-xl border-2 py-1',
              event.kind === 'zasedani' ? 'border-accent text-accent' : 'border-ink',
            ]}
          >
            <span class="font-display text-2xl leading-none font-extrabold">
              {parseDate(event.start).day}
            </span>
            <span class="text-xs font-bold uppercase">{weekdayShort(event.start)}</span>
          </span>
          <span class="flex min-w-0 flex-col gap-0.5">
            <span
              class="flex gap-2 text-xs leading-normal font-bold tracking-[0.06em] text-muted uppercase"
            >
              {KIND_LABELS[event.kind]}
              {#if event.sample}<SampleBadge />{/if}
            </span>
            <span class="font-display text-[19px] leading-[1.2] font-bold group-hover:text-accent">
              {event.title}
            </span>
            <span class="text-sm text-secondary">
              {time === undefined ? event.place : `${time} · ${event.place}`}
            </span>
          </span>
        </a>
      {:else}
        <p class="text-secondary">V tomhle výběru zatím nic není. Zkus jiný měsíc nebo filtr.</p>
      {/each}
      <!-- eslint-disable svelte/no-navigation-without-resolve -- webcal: opens a calendar app -->
      <a href={icsUrl.replace(/^https?:/, 'webcal:')} class="btn btn-primary">
        <Icon name="calendar" />Odebírat kalendář
      </a>
      <p class="text-center text-sm text-muted">
        Nic se neotevřelo?
        <a href={icsUrl} class="link inline-block py-1">Adresa kalendáře (.ics)</a>
      </p>
      <!-- eslint-enable svelte/no-navigation-without-resolve -->
    </section>
  </div>
</div>
