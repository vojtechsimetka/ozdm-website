<script lang="ts">
  import { resolve } from '$app/paths'

  import Icon from '#lib/components/icon.svelte'
  import SampleBadge from '#lib/components/sample-badge.svelte'
  import Seo from '#lib/components/seo.svelte'
  import { uploadUrl } from '#lib/uploads.ts'

  let { data } = $props()

  let picked = $state<string>()
  let active = $derived(picked ?? data.groups.at(0)?.year)
</script>

<Seo
  title="Zápisy ze zasedání"
  description="Zápisy ze zasedání Opavského zastupitelstva dětí a mládeže: o čem jsme jednali a na čem jsme se shodli."
/>

<div class="wrap flex flex-col gap-3 pt-6 pb-8 desk:gap-5 desk:py-14">
  <div class="flex max-w-[860px] flex-col gap-3 desk:gap-5">
    <h1 class="h-page">Zápisy ze zasedání</h1>
    <p class="text-secondary desk:text-[19px]">
      Z každého zasedání zveřejňujeme zápis: o čem jsme jednali a na čem jsme se shodli. Každý si
      můžeš přečíst tady nebo stáhnout jako PDF.
    </p>
    {#if data.groups.length === 0}
      <p>První zápis připravujeme.</p>
    {:else}
      <nav aria-label="Roky" class="flex flex-wrap gap-2 pt-1 desk:pt-0">
        {#each data.groups as { year } (year)}
          <a
            href="#rok-{year}"
            onclick={() => (picked = year)}
            class="chip {active === year ? 'border-ink bg-ink text-white' : 'border-line bg-white'}"
          >
            {year}
          </a>
        {/each}
      </nav>
    {/if}
    {#each data.groups as { year, records } (year)}
      <section id="rok-{year}" class="flex scroll-mt-4 flex-col gap-3 pt-3 desk:gap-5">
        <h2 class="font-display text-[22px] leading-[1.15] font-extrabold desk:text-[32px]">
          {year}
        </h2>
        <ul>
          {#each records as { slug, date, topic, legacyPdf, sample } (slug)}
            <li>
              <!-- eslint-disable svelte/no-navigation-without-resolve -- may be a PDF -->
              <a
                href={legacyPdf === undefined ? resolve(`zapisy/${slug}/`) : uploadUrl(legacyPdf)}
                class="group flex min-h-16 items-center justify-between gap-3 border-b border-line py-2.5 desk:min-h-[68px] desk:gap-6"
              >
                <span class="flex min-w-0 flex-col desk:flex-row desk:items-baseline desk:gap-6">
                  <span
                    class="flex shrink-0 gap-2 text-sm font-semibold text-muted desk:w-[130px] desk:text-[15px]"
                  >
                    {date}
                  </span>
                  <span
                    class="text-[17px] leading-[1.3] font-semibold group-hover:text-accent desk:text-[19px]"
                  >
                    {topic}
                    {#if sample}<SampleBadge />{/if}
                  </span>
                </span>
                <span
                  class="flex shrink-0 items-center gap-1 text-sm font-bold text-accent desk:text-[15px]"
                >
                  {#if legacyPdf === undefined}
                    Číst<Icon name="right" />
                  {:else}
                    <Icon name="download" />PDF
                  {/if}
                </span>
              </a>
              <!-- eslint-enable svelte/no-navigation-without-resolve -->
            </li>
          {/each}
        </ul>
      </section>
    {/each}
  </div>
</div>
