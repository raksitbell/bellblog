'use client'

import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Synced once on mount to match the class the inline script in layout.tsx
    // already applied pre-hydration, without causing a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggle = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative flex h-8 w-16 items-center justify-between rounded-full border border-border bg-surface p-1"
    >
      <span className="flex h-6 w-6 items-center justify-center text-xs text-muted">☀</span>
      <span className="flex h-6 w-6 items-center justify-center text-xs text-muted">☾</span>
      <span
        className={`absolute left-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent-bg text-xs text-accent-fg transition-transform ${
          isDark ? 'translate-x-8' : 'translate-x-0'
        }`}
      >
        {isDark ? '☾' : '☀'}
      </span>
    </button>
  )
}
