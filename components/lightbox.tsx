"use client"

import { useEffect, useEffectEvent, useRef, useState } from "react"
import type { Work } from "@/lib/types"

export type LightboxItem = Work & {
  ref: string
  label: string
  meta: string
  kindLabel: string
  full: string
  thumb: string
  alt: string
}

type LightboxProps = {
  items: LightboxItem[]
  start: number
  onClose: () => void
}

export function Lightbox({ items, start, onClose }: LightboxProps) {
  const [at, setAt] = useState(start)
  const rootRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  const go = (i: number) => setAt((i + items.length) % items.length)
  const item = items[at]

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose()
    else if (e.key === "ArrowLeft") go(at - 1)
    else if (e.key === "ArrowRight") go(at + 1)
    else if (e.key === "Tab") {
      const buttons = rootRef.current?.querySelectorAll("button")
      if (!buttons?.length) return
      const first = buttons[0]
      const last = buttons[buttons.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  })

  useEffect(() => {
    closeRef.current?.focus()
    document.body.style.overflow = "hidden"
    const handler = (e: KeyboardEvent) => onKeyDown(e)
    document.addEventListener("keydown", handler)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", handler)
    }
  }, [])

  useEffect(() => {
    const next = items[(at + 1) % items.length]
    if (next) new Image().src = next.full
  }, [at, items])

  return (
    <div
      ref={rootRef}
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) go(at + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="lb-bar">
        <span className="lb-meta">{item.meta}</span>
        <button ref={closeRef} className="lb-close" onClick={onClose}>
          Close ✕
        </button>
      </div>
      <div
        className="lb-stage"
        onClick={(e) => {
          if (e.target instanceof HTMLImageElement) go(at + 1)
          else onClose()
        }}
      >
        <img src={item.full} alt={item.alt} />
      </div>
      <div className="lb-foot">
        <span className="lb-title">{item.label}</span>
        <span className="lb-count">
          {at + 1} / {items.length}
        </span>
        <span className="lb-nav">
          <button className="lb-prev" onClick={() => go(at - 1)}>
            ← Prev
          </button>
          <button className="lb-next" onClick={() => go(at + 1)}>
            Next →
          </button>
        </span>
      </div>
    </div>
  )
}
