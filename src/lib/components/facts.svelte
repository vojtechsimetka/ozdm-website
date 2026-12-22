<script lang="ts">
  const FACTS = [
    { value: '13–26', label: 'let je našim členům' },
    { value: '2000', label: 'rok, kdy jsme vznikli' },
    { value: '1× měsíčně', label: 'zasedáme na Hlásce' },
    { value: '0', label: 'politických stran za námi' },
  ]
</script>

<ul class="grid grid-cols-2 gap-3 desk:gap-4">
  {#each FACTS as { value, label } (value)}
    <li
      class="flex flex-col gap-0.5 rounded-2xl border-2 border-line p-4 desk:gap-1 desk:rounded-[20px] desk:p-[22px]"
    >
      <span
        class="font-display text-[30px] leading-[1.05] font-extrabold text-accent desk:text-[44px] desk:leading-none"
      >
        {value}
      </span>
      <span class="text-sm font-semibold desk:text-base">{label}</span>
    </li>
  {/each}
</ul>
