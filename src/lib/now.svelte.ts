import { onMount } from 'svelte'

import { pragueNow } from './dates'

/**
 * The current Prague time for components: the build time in the prerendered page, corrected in the
 * browser, so that past events disappear without a new build.
 */
export function useNow(builtAt: () => string): { readonly current: string } {
  let current = $state<string>()
  onMount(() => {
    const update = () => (current = pragueNow())
    update()
    const timer = setInterval(update, 60_000)
    return () => clearInterval(timer)
  })
  return {
    get current() {
      return current ?? builtAt()
    },
  }
}
