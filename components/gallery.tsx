"use client"

import { useRef, useState } from "react"
import { FILTERS, KIND_LABEL } from "@/lib/site"
import type { Division, Work, WorkKind } from "@/lib/types"
import { Lightbox, type LightboxItem } from "./lightbox"

type GalleryProps = {
  division: Division
  works: Work[]
  children: React.ReactNode
}

export function Gallery({ division, works, children }: GalleryProps) {
  const [filter, setFilter] = useState<WorkKind | "all">("all")
  const [viewer, setViewer] = useState<{ items: LightboxItem[]; start: number } | null>(null)
  const openerRef = useRef<HTMLAnchorElement | null>(null)

  const items: LightboxItem[] = works.map((work, i) => {
    const n = String(i + 1).padStart(2, "0")
    const ref = `${division.code}–${n}`
    const kind = KIND_LABEL[work.kind]
    return {
      ...work,
      ref,
      label: work.title || "Untitled",
      meta: `${ref} · ${kind}`,
      kindLabel: kind,
      full: `/assets/img/${division.slug}/${n}.jpg`,
      thumb: `/assets/img/${division.slug}/thumb/${n}.jpg`,
      alt: `${work.title ? `${work.title}, ` : ""}${kind.toLowerCase()} from James Capper’s ${division.name} division`,
    }
  })

  const isVisible = (item: LightboxItem) => filter === "all" || item.kind === filter
  const counts = works.reduce<Record<WorkKind, number>>(
    (acc, w) => ({ ...acc, [w.kind]: acc[w.kind] + 1 }),
    { d: 0, p: 0, r: 0 },
  )

  function openViewer(event: React.MouseEvent<HTMLAnchorElement>, item: LightboxItem) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    openerRef.current = event.currentTarget
    const visible = items.filter(isVisible)
    setViewer({ items: visible, start: visible.indexOf(item) })
  }

  function closeViewer() {
    setViewer(null)
    openerRef.current?.focus()
  }

  return (
    <>
      <section className="page-head">
        {children}
        <div className="filters" role="group" aria-label="Filter works">
          <button className="chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            All <b>{works.length}</b>
          </button>
          {FILTERS.filter((f) => counts[f.kind] > 0).map((f) => (
            <button key={f.kind} className="chip" aria-pressed={filter === f.kind} onClick={() => setFilter(f.kind)}>
              {f.label} <b>{counts[f.kind]}</b>
            </button>
          ))}
        </div>
      </section>

      <ul className="gallery">
        {items.map((item) => (
          <li key={item.ref} className="tile" hidden={!isVisible(item)}>
            <a href={item.full} onClick={(e) => openViewer(e, item)}>
              <span className={item.cover ? "frame cover" : "frame"}>
                <img src={item.thumb} alt={item.alt} loading="lazy" width={item.width} height={item.height} />
              </span>
              <span className="cap">
                <span className="ref">{item.ref}</span>
                <span className="ttl">{item.label}</span>
                <span className="kind">{item.kindLabel}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {viewer && <Lightbox items={viewer.items} start={viewer.start} onClose={closeViewer} />}
    </>
  )
}
