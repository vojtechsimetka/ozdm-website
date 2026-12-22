<script lang="ts">
  import { page } from '$app/state'

  import ogImage from '#lib/assets/og.png'

  let { title, description }: { title?: string; description: string } = $props()

  const SITE = 'Opavské zastupitelstvo dětí a mládeže'
  let fullTitle = $derived(title === undefined ? `OZDM – ${SITE}` : `${title} – OZDM`)
  let url = $derived(page.url.origin + page.url.pathname)
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="cs_CZ" />
  <meta property="og:site_name" content={SITE} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={new URL(ogImage, url).href} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
