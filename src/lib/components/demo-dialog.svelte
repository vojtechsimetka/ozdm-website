<!-- Warns once per visit that the site is only a demo. Turned on in the site settings. -->
<script lang="ts">
  import { onMount } from 'svelte'

  let dialog: HTMLDialogElement

  const KEY = 'ozdm-demo-seen'

  // Storage may be blocked; the warning then simply shows on every full page load
  function wasSeen(): boolean {
    try {
      return sessionStorage.getItem(KEY) !== null
    } catch {
      return false
    }
  }

  function remember() {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // Nothing to do, see above
    }
  }

  onMount(() => {
    if (!wasSeen()) dialog.showModal()
  })
</script>

<dialog
  bind:this={dialog}
  onclose={remember}
  aria-labelledby="demo-title"
  aria-describedby="demo-text"
  class="m-auto w-[calc(100%-40px)] max-w-[480px] rounded-3xl bg-white p-6 text-ink backdrop:bg-ink/60 desk:p-8 print:hidden"
>
  <form method="dialog" class="flex flex-col gap-4">
    <h2 id="demo-title" class="h-section">Tohle je ukázkový web</h2>
    <p id="demo-text" class="text-secondary">
      Informace tady jsou jen pro ukázku. Termíny, zápisy, jména i reportáže můžou být vymyšlené,
      tak se podle nich prosím neřiď.
    </p>
    <button class="btn btn-primary">Rozumím</button>
  </form>
</dialog>
