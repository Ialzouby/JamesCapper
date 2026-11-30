import Link from "next/link"
import { DivisionCards } from "@/components/division-cards"
import { ABOUT, ABOUT_LEAD, EXHIBITIONS, TOTAL_WORKS } from "@/lib/site"

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <img src="/assets/img/site/hero.jpg" alt="Aero Cab, a white cabin on skis, on a snow-covered mountainside" fetchPriority="high" />
        <div className="hero-text">
          <p className="eyebrow">Sculpture · Drawing · Mechanical engineering</p>
          <h1>James Capper</h1>
          <p>{ABOUT_LEAD}</p>
          <p className="actions">
            <a className="btn" href="#divisions">
              View the work
            </a>
            <Link className="btn ghost" href="/about">
              About the artist
            </Link>
          </p>
        </div>
      </section>

      <section className="block" id="divisions">
        <div className="block-head">
          <p className="eyebrow">The work</p>
          <h2>Five divisions</h2>
          <p>
            The practice is organised into divisions, each a family of machines, tools and the drawings that precede
            them. {TOTAL_WORKS} works in total.
          </p>
        </div>
        <DivisionCards />
      </section>

      <section className="block split">
        <figure>
          <img
            src="/assets/img/site/james-merge-festival.jpg"
            alt="James Capper standing among steel teeth and gas cylinders"
            loading="lazy"
          />
          <figcaption>James at The Merge Festival</figcaption>
        </figure>
        <div>
          <p className="eyebrow">About</p>
          <h2>Beautiful precisely because they function</h2>
          <p>{ABOUT[2]}</p>
          <p>
            <Link className="btn" href="/about">
              Read more
            </Link>
          </p>
        </div>
      </section>

      <section className="block split rev">
        <div>
          <p className="eyebrow">Selected exhibitions</p>
          <h2>Shown at the Saatchi Gallery, Yorkshire Sculpture Park, The Armory Show and the Royal Academy</h2>
          <p>
            <Link className="btn" href="/exhibitions">
              All exhibitions
            </Link>
          </p>
        </div>
        <ul className="plain-list">
          {EXHIBITIONS[0].items.slice(0, 5).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
