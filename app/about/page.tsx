import type { Metadata } from "next"
import Link from "next/link"
import { ABOUT, ABOUT_LEAD } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_LEAD,
}

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">About</p>
        <h1>The artist</h1>
      </section>
      <section className="article">
        <div className="prose">
          <p className="lead">{ABOUT_LEAD}</p>
          {ABOUT.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <p className="actions">
            <Link className="btn" href="/exhibitions">
              Exhibitions
            </Link>
            <Link className="btn ghost" href="/contact">
              Contact
            </Link>
          </p>
        </div>
        <div className="figs">
          <figure>
            <img src="/assets/img/site/james-merge-festival.jpg" alt="James Capper standing among steel teeth and gas cylinders" />
            <figcaption>James at The Merge Festival</figcaption>
          </figure>
          <figure>
            <img src="/assets/img/site/james-at-work.jpg" alt="James Capper sawing a block" loading="lazy" />
            <figcaption>James sawing at an exhibition</figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
