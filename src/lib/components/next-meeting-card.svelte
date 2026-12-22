<script lang="ts">
  import { resolve } from '$app/paths'

  import { formatDayMonth, weekday } from '#lib/dates.ts'
  import { type EventSummary, formatEventTime, meetingTopic } from '#lib/events.ts'

  import Icon from './icon.svelte'
  import SampleBadge from './sample-badge.svelte'

  let { meeting }: { meeting?: EventSummary } = $props()
  let time = $derived(meeting && formatEventTime(meeting))
</script>

<aside
  aria-label="Příští zasedání"
  class="flex flex-col gap-3.5 rounded-[20px] bg-soft p-[22px] desk:gap-5 desk:rounded-3xl desk:p-8"
>
  <p class="eyebrow flex items-center gap-2 desk:text-sm">
    Příští zasedání
    {#if meeting?.sample}<SampleBadge />{/if}
  </p>
  {#if meeting}
    <p
      class="font-display text-[30px] leading-[1.1] font-extrabold desk:text-[40px] desk:leading-[1.05]"
    >
      {#if meeting.dateLabel}
        {meeting.dateLabel}
      {:else}
        {weekday(meeting.start)}
        {formatDayMonth(meeting.start)}<br />
        {#if time}
          {time}
        {:else}
          <span class="text-2xl desk:text-[28px]">Čas upřesníme</span>
        {/if}
      {/if}
    </p>
    <dl class="flex flex-col gap-2 border-t-2 border-ink pt-3.5 font-medium desk:gap-3 desk:pt-5">
      <div class="flex gap-2 desk:flex-col desk:gap-0.5">
        <dt
          class="text-accent desk:text-[13px] desk:font-bold desk:tracking-[0.06em] desk:text-ink desk:uppercase"
        >
          <span class="desk:hidden"><Icon name="pin" size={22} /></span>
          <span class="sr-only desk:not-sr-only">Kde</span>
        </dt>
        <dd>{meeting.place}</dd>
      </div>
      <div class="flex gap-2 desk:flex-col desk:gap-0.5">
        <dt
          class="text-accent desk:text-[13px] desk:font-bold desk:tracking-[0.06em] desk:text-ink desk:uppercase"
        >
          <span class="desk:hidden"><Icon name="news" size={22} /></span>
          <span class="sr-only desk:not-sr-only">Téma</span>
        </dt>
        <dd>{meeting.summary ?? meetingTopic(meeting.title)}</dd>
      </div>
    </dl>
    <a href={resolve(`akce/${meeting.slug}/`)} class="btn btn-primary">Detail zasedání</a>
  {:else}
    <p class="font-display text-[26px] leading-[1.15] font-extrabold desk:text-[32px]">
      Termín dalšího zasedání upřesníme
    </p>
  {/if}
  <a href={resolve('kalendar/')} class="link hidden py-2.5 text-center font-semibold desk:block">
    Celý kalendář akcí
  </a>
</aside>
