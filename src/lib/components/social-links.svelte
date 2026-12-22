<script lang="ts">
  import BrandIcon, { type BrandName } from './brand-icon.svelte'

  let { contacts }: { contacts: { instagram: string; facebook: string } } = $props()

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

<!-- eslint-disable svelte/no-navigation-without-resolve -- external links -->
{#each accounts as { name, network, url, account } (name)}
  <a href={url} class="group flex min-h-11 items-center gap-3">
    <BrandIcon {name} />
    <span class="sr-only">{network}:</span>
    <span class="leading-snug underline group-hover:no-underline">{account}</span>
  </a>
{/each}
