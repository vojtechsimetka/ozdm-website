<script lang="ts">
  import NewsCard from '#lib/components/news-card.svelte'
  import Seo from '#lib/components/seo.svelte'

  let { data } = $props()

  const PAGE_SIZE = 9
  let visible = $state(PAGE_SIZE)
</script>

<Seo
  title="Co se dělo"
  description="Reportáže ze zasedání, debat a akcí Opavského zastupitelstva dětí a mládeže."
/>

<div class="wrap flex flex-col gap-6 pt-6 pb-8 desk:gap-9 desk:py-14">
  <h1 class="h-page">Co se dělo</h1>
  {#if data.news.length === 0}
    <p class="text-secondary">První reportáž připravujeme.</p>
  {/if}
  <div class="grid gap-6 desk:grid-cols-3 desk:gap-8">
    {#each data.news as post, index (post.slug)}
      <!-- Older posts stay in the page, so that search engines find them -->
      <div hidden={index >= visible}><NewsCard {post} level="h2" /></div>
    {/each}
  </div>
  {#if data.news.length > visible}
    <button
      type="button"
      onclick={() => (visible += PAGE_SIZE)}
      class="btn btn-secondary desk:self-start"
    >
      Starší novinky
    </button>
  {/if}
</div>
