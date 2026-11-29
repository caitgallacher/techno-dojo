'use client'
import { useEffect, useRef } from 'react'

/** Closes a dialog on Escape, keeps the page behind it still, and puts focus back where it was. */
export function useDialog(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', key)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector<HTMLElement>('button, a, input')?.focus()
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = overflow; prev?.focus?.() }
  }, [onClose])
  return ref
}
