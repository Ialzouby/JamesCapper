"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

type NavLinksProps = {
  items: { href: string; label: string }[]
  onNavigate?: () => void
}

export function NavLinks({ items, onNavigate }: NavLinksProps) {
  const pathname = usePathname()
  return items.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  ))
}
