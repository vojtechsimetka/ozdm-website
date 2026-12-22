<script lang="ts" module>
  const paths = {
    menu: 'M4 7h16M4 12h16M4 17h16',
    close: 'M6 6l12 12M18 6L6 18',
    right: 'M9 6l6 6-6 6',
    left: 'M15 6l-6 6 6 6',
    pin: 'M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11zM14.5 10a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z',
    mail: 'M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM3.5 7.5l8.5 6 8.5-6',
    news: 'M6 5h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2zM8 9h8M8 13h8M8 17h4',
    calendar:
      'M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2zM4 10h16M9 3v4M15 3v4',
    document: 'M7 3h7l4 4v14H7zM14 3v4h4M10 13h5M10 17h5',
    person:
      'M13.5 8a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0zM3.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M18 8v6M15 11h6',
    clock: 'M20.5 12a8.5 8.5 0 11-17 0 8.5 8.5 0 0117 0zM12 7.5V12l3 2',
    download: 'M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14',
  } as const

  export type IconName = keyof typeof paths
</script>

<script lang="ts">
  let { name, size = 20 }: { name: IconName; size?: number } = $props()
</script>

<svg
  aria-hidden="true"
  class="shrink-0"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d={paths[name]} />
</svg>
