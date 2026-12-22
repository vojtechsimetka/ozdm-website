<script lang="ts">
  import logo from '#lib/assets/logo/ozdm-logo-negativ.svg'

  import BrandIcon, { type BrandName } from './brand-icon.svelte'

  type Props = {
    contacts: { email: string; instagram: string; facebook: string; address: string[] }
    year: string
  }

  let { contacts, year }: Props = $props()

  let accounts = $derived<{ name: BrandName; network: string; url: string; account: string }[]>([
    {
      name: 'instagram',
      network: 'Instagram',
      url: contacts.instagram,
      account: `@${new URL(contacts.instagram).pathname.split('/')[1]}`,
    },
    {
      name: 'facebook',
      network: 'Facebook',
      url: contacts.facebook,
      account: 'Opavské zastupitelstvo dětí a mládeže',
    },
  ])
</script>

{#snippet heading(text: string)}
  <h2 class="text-sm font-bold tracking-[0.08em] text-gold uppercase">{text}</h2>
{/snippet}

<!-- eslint-disable svelte/no-navigation-without-resolve -- external links -->
<footer class="mt-auto bg-ink text-white print:hidden">
  <div class="wrap flex flex-col gap-5 pt-8 pb-6 desk:gap-10 desk:pt-16 desk:pb-10">
    <div class="flex flex-col gap-5 desk:grid desk:grid-cols-[1.2fr_1fr_1fr_0.8fr] desk:gap-10">
      <div class="flex flex-col gap-3">
        <img
          src={logo}
          alt="Opavské zastupitelstvo dětí a mládeže"
          class="h-16 w-auto self-start desk:h-[88px]"
        />
        <p class="hidden text-base text-zinc-300 desk:block">
          Opavské zastupitelstvo dětí a mládeže při Středisku volného času Opava.
        </p>
      </div>
      <div class="flex flex-col gap-1 desk:gap-2">
        <div class="hidden desk:block">{@render heading('Kontakt')}</div>
        <a href="mailto:{contacts.email}" class="py-2.5 underline hover:no-underline desk:py-1.5">
          {contacts.email}
        </a>
        {#each contacts.address as line (line)}<span>{line}</span>{/each}
      </div>
      <div class="hidden flex-col gap-2 desk:flex">
        {@render heading('Kde zasedáme')}
        <span>Zasedací místnost rady města</span>
        <span>Hláska, Horní náměstí 69, Opava</span>
      </div>
      <div class="flex flex-col gap-1 desk:gap-2">
        <div class="hidden desk:block">{@render heading('Sleduj nás')}</div>
        {#each accounts as { name, network, url, account } (name)}
          <a href={url} class="group flex min-h-11 items-center gap-3">
            <BrandIcon {name} />
            <span class="sr-only">{network}:</span>
            <span class="leading-snug underline group-hover:no-underline">{account}</span>
          </a>
        {/each}
      </div>
    </div>
    <p class="border-t border-secondary pt-4 text-[13px] text-zinc-300 desk:pt-6 desk:text-sm">
      © {year} Opavské zastupitelstvo dětí a mládeže
    </p>
  </div>
</footer>
