import type { Metadata } from "next"
import { EXHIBITIONS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Exhibitions",
  description: "Selected exhibitions by James Capper, 2008–2013.",
}

export default function ExhibitionsPage() {
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">2008 – 2013</p>
        <h1>Selected exhibitions</h1>
        <div className="filters">
          {EXHIBITIONS.map(({ year }) => (
            <a key={year} className="chip" href={`#y${year}`}>
              {year}
            </a>
          ))}
        </div>
      </section>
      <section className="years">
        {EXHIBITIONS.map(({ year, items }) => (
          <section key={year} className="year" id={`y${year}`}>
            <h2>{year}</h2>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="year">
          <h2>Featured in</h2>
          <ul>
            <li>Saatchi Gallery, London</li>
            <li>Hannah Barry Gallery, London</li>
          </ul>
        </section>
      </section>
    </>
  )
}
