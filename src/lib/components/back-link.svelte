<script lang="ts">
  import { resolve } from '$app/paths'

  import Icon from './icon.svelte'

  let { path, label }: { path: 'kalendar/' | 'co-se-delo/' | 'zapisy/'; label: string } = $props()
</script>

<a
  href={resolve(path)}
  class="inline-flex min-h-11 items-center gap-1 self-start font-semibold hover:text-accent print:hidden"
>
  <Icon name="left" />{label}
</a>
