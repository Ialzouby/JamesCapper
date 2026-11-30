"use client"

import Link from "next/link"
import { useState } from "react"
import { NAV_INFO, NAV_WORK } from "@/lib/site"
import { NavLinks } from "./nav-links"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" onClick={close}>
        James Capper <span>Sculpture</span>
      </Link>
      <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((v) => !v)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav" aria-label="Main" className={open ? "open" : undefined}>
        <div className="nav-group">
          <span className="nav-label">Work</span>
          <NavLinks items={NAV_WORK} onNavigate={close} />
        </div>
        <div className="nav-group">
          <span className="nav-label">Info</span>
          <NavLinks items={NAV_INFO} onNavigate={close} />
        </div>
      </nav>
    </header>
  )
}
