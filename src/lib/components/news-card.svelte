<script lang="ts">
  import { resolve } from '$app/paths'

  import { formatDate } from '#lib/dates.ts'
  import { uploadUrl } from '#lib/uploads.ts'

  import Placeholder from './placeholder.svelte'
  import SampleBadge from './sample-badge.svelte'

  type Props = {
    post: {
      slug: string
      title: string
      date: string
      dateLabel?: string
      summary: string
      photo?: { src: string; alt: string }
      sample?: boolean
    }
    level: 'h2' | 'h3'
    class?: string
  }

  let { post, level, class: className = '' }: Props = $props()
</script>

<article class="relative flex flex-col gap-2.5 desk:gap-3 {className}">
  {#if post.photo}
    <img
      src={uploadUrl(post.photo.src)}
      alt={post.photo.alt}
      loading="lazy"
      class="h-[170px] w-full rounded-2xl object-cover desk:h-[220px] desk:rounded-[20px]"
    />
  {:else}
    <Placeholder label="Fotku doplníme" class="h-[170px] desk:h-[220px]" />
  {/if}
  <span class="flex gap-2 text-sm font-semibold text-muted">
    {post.dateLabel ?? formatDate(post.date)}
    {#if post.sample}<SampleBadge />{/if}
  </span>
  <svelte:element
    this={level}
    class="font-display text-[22px] leading-[1.2] font-bold desk:text-2xl"
  >
    <a
      href={resolve(`co-se-delo/${post.slug}/`)}
      class="after:absolute after:inset-0 hover:text-accent"
    >
      {post.title}
    </a>
  </svelte:element>
  <p class="text-base text-secondary">{post.summary}</p>
</article>
