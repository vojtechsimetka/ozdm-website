<script lang="ts">
  import { afterNavigate } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { page } from '$app/state'

  import logoShort from '#lib/assets/logo/ozdm-kratke.svg'
  import logo from '#lib/assets/logo/ozdm-logo.svg'
  import { formatDayMonth } from '#lib/dates.ts'
  import type { EventSummary } from '#lib/events.ts'
  import { NAVIGATION } from '#lib/navigation.ts'

  import Icon from './icon.svelte'

  type Props = {
    meeting?: EventSummary
    contacts: { email: string; instagram: string; facebook: string }
  }

  let { meeting, contacts }: Props = $props()
  let menu: HTMLDialogElement

  const HOME_LABEL = 'Opavské zastupitelstvo dětí a mládeže – úvod'
  const MENU = [
    { path: '', menuLabel: 'Úvod' },
    ...NAVIGATION,
    { path: 'pridej-se/', menuLabel: 'Přidej se' },
  ] as const

  const isCurrent = (path: string) =>
    path === '' ? page.route.id === '/' : `${page.route.id?.slice(1)}/`.startsWith(path)

  afterNavigate(() => menu.close())
</script>

<header class="border-b border-line bg-white print:hidden">
  <a
    href="#obsah"
    class="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-3"
  >
    Přeskočit na obsah
  </a>
  <div
    class="mx-auto flex max-w-[1200px] items-center justify-between py-2.5 pr-3 pl-4 desk:gap-8 desk:px-6 desk:py-4"
  >
    <a href={resolve('/')} class="flex min-h-11 items-center">
      <picture>
        <source media="(min-width: 900px)" srcset={logo} width="719" height="488" />
        <img src={logoShort} alt={HOME_LABEL} class="h-11 w-auto desk:h-16" />
      </picture>
    </a>

    <nav aria-label="Hlavní navigace" class="hidden items-center gap-2 desk:flex">
      {#each NAVIGATION as { path, label } (path)}
        <a
          href={resolve(path)}
          aria-current={isCurrent(path) ? 'page' : undefined}
          class="border-b-3 border-transparent px-3 pt-3 pb-[9px] text-base font-semibold hover:text-accent aria-[current]:border-accent"
        >
          {label}
        </a>
      {/each}
      <a
        href={resolve('pridej-se/')}
        aria-current={isCurrent('pridej-se/') ? 'page' : undefined}
        class="ml-2 rounded-full bg-ink px-5 py-3 text-base font-bold text-white hover:bg-secondary"
      >
        Přidej se
      </a>
    </nav>

    <!-- The command attributes open the menu even before (or without) JavaScript -->
    <button
      type="button"
      aria-label="Otevřít menu"
      aria-haspopup="dialog"
      command="show-modal"
      commandfor="menu"
      onclick={() => menu.open || menu.showModal()}
      class="flex size-12 items-center justify-center desk:hidden"
    >
      <Icon name="menu" size={28} />
    </button>
  </div>
</header>

<dialog
  id="menu"
  bind:this={menu}
  aria-label="Menu"
  class="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white text-ink desk:hidden"
>
  <div class="flex min-h-full flex-col">
    <div class="flex items-center justify-between py-2.5 pr-3 pl-4">
      <a href={resolve('/')} onclick={() => menu.close()} class="flex min-h-11 items-center">
        <img src={logoShort} alt={HOME_LABEL} class="h-11 w-auto" />
      </a>
      <form method="dialog">
        <button aria-label="Zavřít menu" class="flex size-12 items-center justify-center">
          <Icon name="close" size={28} />
        </button>
      </form>
    </div>
    <nav aria-label="Hlavní navigace" class="flex flex-col px-5 py-4">
      {#each MENU as { path, menuLabel } (path)}
        <a
          href={path === '' ? resolve('/') : resolve(path)}
          aria-current={isCurrent(path) ? 'page' : undefined}
          onclick={() => menu.close()}
          class="flex min-h-[60px] items-center justify-between border-b border-line py-1 font-display text-[28px] font-bold"
        >
          {menuLabel}
          <span class="text-accent"><Icon name="right" size={24} /></span>
        </a>
      {/each}
    </nav>
    <div class="mt-auto flex flex-col gap-3 p-5">
      {#if meeting}
        <a
          href={resolve(`akce/${meeting.slug}/`)}
          onclick={() => menu.close()}
          class="btn btn-primary"
        >
          Příští zasedání: {meeting.dateLabel ?? formatDayMonth(meeting.start)}
        </a>
      {/if}
      <!-- eslint-disable svelte/no-navigation-without-resolve -- external links -->
      <div class="flex gap-5 font-semibold">
        <a href={contacts.instagram} class="link py-2.5">Instagram</a>
        <a href={contacts.facebook} class="link py-2.5">Facebook</a>
        <a href="mailto:{contacts.email}" class="link py-2.5">E-mail</a>
      </div>
      <!-- eslint-enable svelte/no-navigation-without-resolve -->
    </div>
  </div>
</dialog>
