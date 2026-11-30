import Link from "next/link"
import { DIVISIONS, getWorks } from "@/lib/site"

export function DivisionCards() {
  return (
    <ul className="cards">
      {DIVISIONS.map((division, i) => (
        <li key={division.slug}>
          <Link className="card" href={`/${division.slug}`}>
            <span className="frame cover">
              <img src={`/assets/img/site/cover-${division.slug}.jpg`} alt="" loading="lazy" />
            </span>
            <span className="card-body">
              <span className="ref">
                {division.code} · {String(i + 1).padStart(2, "0")}
              </span>
              <span className="card-title">{division.name}</span>
              <span className="kind">{getWorks(division.slug).length} works →</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
