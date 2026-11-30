import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Gallery } from "@/components/gallery"
import { DIVISIONS, getWorks } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  return DIVISIONS.map((d) => ({ division: d.slug }))
}

type Props = { params: Promise<{ division: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division: slug } = await params
  const division = DIVISIONS.find((d) => d.slug === slug)
  if (!division) return {}
  const count = getWorks(slug).length
  const description = `${division.name}: ${count} drawings, sculptures and photographs by James Capper.`
  return { title: division.name, description, openGraph: { title: division.name, description } }
}

const pad = (n: number) => String(n).padStart(2, "0")

export default async function DivisionPage({ params }: Props) {
  const { division: slug } = await params
  const index = DIVISIONS.findIndex((d) => d.slug === slug)
  if (index === -1) notFound()

  const division = DIVISIONS[index]
  const works = getWorks(slug)
  const prev = DIVISIONS[(index - 1 + DIVISIONS.length) % DIVISIONS.length]
  const next = DIVISIONS[(index + 1) % DIVISIONS.length]

  return (
    <>
      <Gallery division={division} works={works}>
        <p className="eyebrow">
          Division {pad(index + 1)} / {pad(DIVISIONS.length)} · {division.code}
        </p>
        <h1>{division.name}</h1>
        <p className="lede">
          {works.length} works. Select any image to view it full size; use the arrow keys to move through the division.
        </p>
      </Gallery>
      <nav className="pager" aria-label="Divisions">
        <Link href={`/${prev.slug}`}>
          <span>Previous division</span>
          {prev.name}
        </Link>
        <Link href={`/${next.slug}`}>
          <span>Next division</span>
          {next.name}
        </Link>
      </nav>
    </>
  )
}
