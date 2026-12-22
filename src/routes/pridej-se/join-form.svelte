<script lang="ts">
  import { joinMailto, mailto } from '#lib/mailto.ts'

  let { email }: { email: string } = $props()

  let form = $state({ name: '', email: '', school: '', message: '' })
  let sent = $state(false)

  // The site has no server: the form opens the visitor's e-mail app with the message filled in.
  function send(event: SubmitEvent) {
    event.preventDefault()
    window.location.href = joinMailto(email, form)
    sent = true
  }
</script>

<!-- Without JavaScript the browser itself hands the fields over to the e-mail app -->
<form
  action={mailto(email, 'Chci se přidat')}
  method="post"
  enctype="text/plain"
  onsubmit={send}
  class="flex flex-col gap-4"
>
  <div class="grid gap-4 desk:grid-cols-2">
    <div class="flex min-w-0 flex-col gap-1.5">
      <label for="jmeno" class="text-[15px] font-semibold">Jméno</label>
      <input
        id="jmeno"
        name="Jméno"
        type="text"
        autocomplete="name"
        required
        bind:value={form.name}
        class="field h-12"
      />
    </div>
    <div class="flex min-w-0 flex-col gap-1.5">
      <label for="e-mail" class="text-[15px] font-semibold">E-mail</label>
      <input
        id="e-mail"
        name="E-mail"
        type="email"
        autocomplete="email"
        required
        bind:value={form.email}
        class="field h-12"
      />
    </div>
  </div>
  <div class="flex flex-col gap-1.5">
    <label for="skola" class="text-[15px] font-semibold">Škola (nepovinné)</label>
    <input id="skola" name="Škola" type="text" bind:value={form.school} class="field h-12" />
  </div>
  <div class="flex flex-col gap-1.5">
    <label for="zprava" class="text-[15px] font-semibold">Co bys chtěl/a vědět nebo dělat?</label>
    <textarea
      id="zprava"
      name="Zpráva"
      rows="5"
      required
      bind:value={form.message}
      class="field resize-y py-3"></textarea>
  </div>
  <button type="submit" class="btn btn-primary min-h-[52px] desk:self-start desk:px-8">
    Odeslat
  </button>
  <p role="status" class={sent ? 'font-medium' : 'text-sm text-muted'}>
    {#if sent}
      Otevřeli jsme ti e-mail s vyplněnou zprávou, stačí ho odeslat. Nic se neotevřelo? Napiš nám
      přímo na adresu níž.
    {:else}
      Otevře se ti e-mail s vyplněnou zprávou. Údaje použijeme jen k tomu, abychom ti odpověděli.
    {/if}
  </p>
</form>
