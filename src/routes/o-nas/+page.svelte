<script lang="ts">
  import { resolve } from '$app/paths'

  import SampleBadge from '#lib/components/sample-badge.svelte'
  import Seo from '#lib/components/seo.svelte'
  import { uploadUrl } from '#lib/uploads.ts'

  let { data } = $props()
</script>

<Seo
  title="O nás"
  description="OZDM je apolitické sdružení mladých Opavanů od 13 do 26 let. Přečti si, jak fungujeme, odkud jdeme a kdo nás vede."
/>

<section class="wrap pt-6 pb-7 desk:py-14">
  <div class="flex max-w-[860px] flex-col gap-3.5 desk:gap-5">
    <h1 class="h-page">O nás</h1>
    <p class="text-[17px] text-secondary desk:text-xl">
      OZDM je apolitické sdružení mladých Opavanů od 13 do 26 let. Zhruba jednou měsíčně zasedáme na
      Hlásce. Učíme se tu vystupovat, argumentovat a starat se o město, ve kterém žijeme.
    </p>
  </div>
</section>

<section class="bg-soft">
  <div class="wrap flex flex-col gap-3 py-7 desk:gap-5 desk:py-14">
    <h2 class="h-section">Jak fungujeme</h2>
    <div class="grid gap-3 text-secondary desk:grid-cols-3 desk:gap-8">
      <p>Členy jsou zástupci školních parlamentů i lidé, kteří přišli sami za sebe.</p>
      <p>
        Na zasedání si zveme hosty k tématu, které nás zajímá. Mezi zasedáními připravujeme debaty a
        akce.
      </p>
      <p>Patříme pod Středisko volného času Opava, které nám dává zázemí.</p>
    </div>
  </div>
</section>

{#if data.timeline.length > 0}
  <section class="wrap flex flex-col gap-3.5 py-7 desk:gap-6 desk:py-14">
    <h2 class="h-section">Odkud jdeme</h2>
    <ol class="grid gap-3 desk:grid-cols-4 desk:gap-6">
      {#each data.timeline as { year, text } (`${year} ${text}`)}
        <li
          class="flex gap-3.5 desk:flex-col desk:gap-1.5 desk:border-t-3 desk:border-ink desk:pt-3.5"
        >
          <span
            class="w-14 shrink-0 font-display text-xl font-extrabold text-accent desk:text-[28px]"
          >
            {year}
          </span>
          <span class="text-secondary">{text}</span>
        </li>
      {/each}
    </ol>
  </section>
{/if}

<section class="bg-soft">
  <div class="wrap flex flex-col gap-4 pt-7 pb-8 desk:gap-6 desk:py-14">
    {#if data.people.length > 0}
      <h2 class="h-section">Kdo nás vede</h2>
      <ul class="grid gap-4 desk:grid-cols-2 desk:gap-6">
        {#each data.people as { name, role, photo, sample } (role)}
          <li class="flex items-center gap-3.5 desk:gap-4">
            {#if photo}
              <img
                src={uploadUrl(photo)}
                alt=""
                class="size-14 shrink-0 rounded-full object-cover desk:size-[72px]"
              />
            {:else}
              <div
                role="img"
                aria-label="Místo pro portrét"
                class="size-14 shrink-0 rounded-full border-2 border-dashed border-field bg-white desk:size-[72px]"
              ></div>
            {/if}
            <div class="flex flex-col">
              <span class="font-bold desk:text-[19px]">{name}</span>
              <span class="text-sm text-muted desk:text-[15px]">{role}</span>
              {#if sample}
                <span class="pt-1"><SampleBadge /></span>
              {/if}
            </div>
          </li>
        {/each}
      </ul>
    {/if}
    <a href={resolve('pridej-se/')} class="btn btn-primary desk:self-start">Chci se přidat</a>
  </div>
</section>
