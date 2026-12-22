<script lang="ts">
  import { resolve } from '$app/paths'
  import { page } from '$app/state'
</script>

<svelte:head>
  <title>Stránka nenalezena – OZDM</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="wrap flex flex-col items-start gap-5 py-14 desk:py-24">
  <p class="eyebrow">Chyba {page.status}</p>
  <h1 class="h-page">
    {page.status === 404 ? 'Tahle stránka tu není' : 'Něco se pokazilo'}
  </h1>
  <p class="text-lg text-secondary">Možná se přesunula, nebo je v adrese překlep.</p>
  <div class="flex flex-wrap gap-3">
    <a href={resolve('/')} class="btn btn-primary">Na úvod</a>
    <a href={resolve('kalendar/')} class="btn btn-secondary">Kalendář akcí</a>
  </div>
</section>
