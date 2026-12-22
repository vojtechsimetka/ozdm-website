<script lang="ts">
  import { resolve } from '$app/paths'

  import logo from '#lib/assets/logo/ozdm-logo.svg'
  import BackLink from '#lib/components/back-link.svelte'
  import Icon from '#lib/components/icon.svelte'
  import SampleBadge from '#lib/components/sample-badge.svelte'
  import SampleNote from '#lib/components/sample-note.svelte'
  import Seo from '#lib/components/seo.svelte'
  import { formatDate } from '#lib/dates.ts'
  import { formatEventDate, formatEventTime, meetingTopic } from '#lib/events.ts'
  import { formatAttendance, formatVotes } from '#lib/minutes.ts'
  import { uploadUrl } from '#lib/uploads.ts'

  let { data } = $props()

  let record = $derived(data.minutes)
  let topic = $derived(meetingTopic(record.meeting.title))
  let date = $derived(formatEventDate(record.meeting))
  let time = $derived(formatEventTime(record.meeting))
  let details = $derived([
    { label: 'Kdy', text: time === undefined ? date : `${date}, ${time}` },
    { label: 'Kde', text: record.meeting.place },
    { label: 'Vedl/a', text: record.chairedBy },
    { label: 'Zapsal/a', text: record.recordedBy },
    { label: 'Přítomno', text: formatAttendance(record.attendeeCount, record.guestCount) },
  ])

  // "Save as PDF" is a part of the print dialog, so both buttons open it
  const print = () => window.print()

  const SECTION = 'flex flex-col px-5 py-7 desk:p-0 print:p-0'
</script>

<Seo
  sample={record.sample}
  title="Zápis: {topic}"
  description="Zápis ze zasedání OZDM {date}: {topic}."
/>

<div class="flex flex-col desk:wrap desk:gap-5 desk:pt-8 desk:pb-16 print:p-0">
  <img src={logo} alt="" class="mb-6 hidden h-20 w-auto self-start print:block" />
  <div class="flex px-5 pt-3 desk:p-0 print:hidden">
    <BackLink path="zapisy/" label="Zápisy ze zasedání" />
  </div>
  <div
    class="grid gap-3.5 desk:grid-cols-[minmax(0,1fr)_340px] desk:grid-rows-[auto_1fr] desk:gap-x-12 desk:gap-y-9 print:flex print:flex-col print:gap-6"
  >
    <div class="flex flex-col gap-3.5 px-5 pt-3.5 desk:p-0 print:p-0">
      <div class="flex items-center gap-2">
        <span class="tag border-accent text-accent">Zápis</span>
        {#if record.sample}<SampleBadge />{/if}
      </div>
      <h1 class="h-page wrap-break-word print:text-3xl">{topic}</h1>
      {#if record.sample}<SampleNote />{/if}
    </div>

    <aside
      aria-label="Údaje o zasedání"
      class="flex flex-col gap-3.5 px-5 pb-7 desk:row-span-2 desk:self-start desk:rounded-3xl desk:border-2 desk:border-line desk:p-7 print:self-stretch print:border-0 print:p-0"
    >
      <dl>
        {#each details as { label, text } (label)}
          {#if text}
            <div class="flex justify-between gap-4 border-b border-line py-2.5">
              <dt class="shrink-0 text-sm font-semibold text-muted">{label}</dt>
              <dd class="text-right font-medium">{text}</dd>
            </div>
          {/if}
        {/each}
      </dl>
      <div class="flex flex-col gap-3.5 desk:gap-2.5 desk:pt-1 print:hidden">
        <button type="button" onclick={print} class="btn btn-primary">
          <Icon name="download" />Stáhnout PDF
        </button>
        <button type="button" onclick={print} class="btn btn-secondary">Vytisknout</button>
        <p class="text-center text-sm text-muted">
          PDF uložíš v okně tisku volbou „Uložit jako PDF“.
        </p>
      </div>
    </aside>

    <div class="flex flex-col desk:gap-9 print:gap-6">
      <section class="{SECTION} gap-[18px] bg-soft desk:bg-transparent print:bg-transparent">
        <h2 class="h-section">O čem jsme jednali</h2>
        <ol class="flex flex-col gap-[18px]">
          {#each record.points as { title, text }, index (index)}
            <li class="flex flex-col gap-1">
              <h3 class="font-display text-xl leading-[1.2] font-bold desk:text-[22px]">
                <span class="text-accent">{index + 1}.</span>
                {title}
              </h3>
              <p class="whitespace-pre-line text-secondary">{text}</p>
            </li>
          {/each}
        </ol>
      </section>

      {#if record.resolutions.length > 0}
        <section class="{SECTION} gap-3">
          <h2 class="h-section">Na čem jsme se shodli</h2>
          <ul class="flex list-disc flex-col gap-2 pl-5 text-secondary desk:pl-[22px]">
            {#each record.resolutions as resolution, index (index)}
              {const votes = $derived(formatVotes(resolution))}
              <li>
                {resolution.text}
                {#if votes}<span class="font-semibold text-ink">({votes})</span>{/if}
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      {#if record.tasks.length > 0}
        <section
          class="{SECTION} gap-3 bg-soft desk:gap-3.5 desk:bg-transparent print:bg-transparent"
        >
          <h2 class="h-section">Úkoly</h2>
          <ul class="grid gap-3 desk:grid-cols-2 desk:gap-4 print:grid-cols-2">
            {#each record.tasks as { what, who, due }, index (index)}
              <li
                class="flex flex-col gap-1 rounded-2xl bg-white p-4 desk:bg-soft desk:p-[18px] print:break-inside-avoid print:border print:border-line"
              >
                <span class="font-semibold">{what}</span>
                <span class="text-sm text-muted">
                  {due === undefined ? who : `${who} · do ${formatDate(due)}`}
                </span>
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      {#if record.attachments.length > 0 || data.post}
        <section class="{SECTION} gap-2 print:hidden">
          {#if record.attachments.length > 0}
            <h2 class="h-section">Přílohy</h2>
            <ul>
              {#each record.attachments as { label, file } (file)}
                <li>
                  <!-- eslint-disable svelte/no-navigation-without-resolve -- uploaded file -->
                  <a
                    href={uploadUrl(file)}
                    class="flex min-h-[52px] items-center justify-between border-b border-line font-semibold hover:text-accent"
                  >
                    {label}
                    <span class="text-accent"><Icon name="download" /></span>
                  </a>
                  <!-- eslint-enable svelte/no-navigation-without-resolve -->
                </li>
              {/each}
            </ul>
          {/if}
          {#if data.post}
            <a
              href={resolve(`co-se-delo/${data.post}/`)}
              class="link self-start py-3 font-semibold"
            >
              Reportáž a fotky ze zasedání
            </a>
          {/if}
        </section>
      {/if}
    </div>
  </div>
</div>
