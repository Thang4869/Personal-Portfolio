import { useEffect, useState } from 'react'

const STORAGE_KEY = 'portfolio-motion'

function getInitialMotionPreference() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'on') return true
  if (saved === 'off') return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReducedMotion() {
  const [motionEnabled, setMotionEnabled] = useState(getInitialMotionPreference)

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off'
    localStorage.setItem(STORAGE_KEY, motionEnabled ? 'on' : 'off')
  }, [motionEnabled])

  return {
    motionEnabled,
    toggleMotion: () => setMotionEnabled((enabled) => !enabled),
  }
}
