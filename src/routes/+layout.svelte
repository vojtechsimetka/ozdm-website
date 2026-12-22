<script lang="ts">
  import bricolage from '#lib/assets/fonts/bricolage-grotesque-latin-opsz-normal.woff2'
  import inter from '#lib/assets/fonts/inter-latin-wght-normal.woff2'
  import DemoDialog from '#lib/components/demo-dialog.svelte'
  import SiteFooter from '#lib/components/site-footer.svelte'
  import SiteHeader from '#lib/components/site-header.svelte'
  import { nextMeeting } from '#lib/events.ts'
  import { useNow } from '#lib/now.svelte.ts'

  import '../app.css'

  let { data, children } = $props()

  const now = useNow(() => data.builtAt)
  let meeting = $derived(nextMeeting(data.upcomingMeetings, now.current))
</script>

<svelte:head>
  {#each [bricolage, inter] as font (font)}
    <link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
  {/each}
</svelte:head>

{#if data.demo}<DemoDialog />{/if}

<div class="flex min-h-dvh flex-col">
  <SiteHeader {meeting} contacts={data.contacts} />
  <main id="obsah" tabindex="-1" class="flex flex-col outline-none">
    {@render children()}
  </main>
  <SiteFooter contacts={data.contacts} year={now.current.slice(0, 4)} />
</div>
