<script lang="ts">
  /** A dashed box holding the place of a photo or map that is not available yet. */
  let { label, class: className = '' }: { label: string; class?: string } = $props()
</script>

<div
  role="img"
  aria-label="Místo pro obrázek: {label}"
  class="flex items-center justify-center rounded-2xl border-2 border-dashed border-field bg-soft px-4 text-center text-sm font-semibold text-muted desk:rounded-[20px] desk:text-[15px] {className}"
>
  {label}
</div>
