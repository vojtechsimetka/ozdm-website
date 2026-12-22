<script lang="ts">
  import { resolve } from '$app/paths'

  import BackLink from '#lib/components/back-link.svelte'
  import Placeholder from '#lib/components/placeholder.svelte'
  import SampleBadge from '#lib/components/sample-badge.svelte'
  import SampleNote from '#lib/components/sample-note.svelte'
  import Seo from '#lib/components/seo.svelte'
  import { formatDate } from '#lib/dates.ts'
  import { uploadUrl } from '#lib/uploads.ts'

  let { data } = $props()

  let post = $derived(data.post)
  let [cover, ...gallery] = $derived(post.photos)
</script>

<Seo sample={post.sample} title={post.title} description={post.summary} />

<article class="wrap flex flex-col gap-3.5 pt-3 pb-8 desk:gap-5 desk:pt-8 desk:pb-16">
  <BackLink path="co-se-delo/" label="Co se dělo" />
  <div class="flex max-w-[860px] flex-col gap-3.5">
    <p class="flex gap-2 text-sm font-semibold text-muted">
      {post.dateLabel ?? formatDate(post.date)}
      {#if post.sample}<SampleBadge />{/if}
    </p>
    <h1 class="h-page">{post.title}</h1>
    {#if post.sample}<SampleNote />{/if}
  </div>
  <div class="flex max-w-[860px] flex-col gap-5 desk:gap-8 desk:pt-3">
    {#if cover}
      <img
        src={uploadUrl(cover.src)}
        alt={cover.alt}
        class="max-h-[560px] w-full rounded-2xl object-cover desk:rounded-[20px]"
      />
    {:else}
      <Placeholder label="Fotku doplníme" class="h-[200px] desk:h-[420px]" />
    {/if}
    <p class="text-[17px] font-medium desk:text-xl">{post.summary}</p>
    {#if data.bodyHtml}
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- written by editors in the repository -->
      <div class="prose">{@html data.bodyHtml}</div>
    {/if}
    {#if gallery.length > 0}
      <ul class="grid grid-cols-2 gap-3 desk:gap-4">
        {#each gallery as { src, alt } (src)}
          <li>
            <img
              src={uploadUrl(src)}
              {alt}
              loading="lazy"
              class="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </li>
        {/each}
      </ul>
    {/if}
    {#if post.event}
      <div class="flex flex-col gap-3 pt-2 desk:flex-row">
        <a href={resolve(`akce/${post.event}/`)} class="btn btn-secondary">Podrobnosti o akci</a>
        {#if data.minutes}
          <a href={resolve(`zapisy/${data.minutes}/`)} class="btn btn-secondary">
            Zápis ze zasedání
          </a>
        {/if}
      </div>
    {/if}
  </div>
</article>
