import { CONTACT, NAV_INFO, NAV_WORK } from "@/lib/site"
import { NavLinks } from "./nav-links"

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="wordmark">
          James Capper <span>Sculpture</span>
        </p>
        <p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <br />
          <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phone}</a>
        </p>
      </div>
      <nav aria-label="Footer">
        <div>
          <span className="nav-label">Work</span>
          <NavLinks items={NAV_WORK} />
        </div>
        <div>
          <span className="nav-label">Info</span>
          <NavLinks items={NAV_INFO} />
        </div>
      </nav>
      <p className="copy">© James Capper Sculpture. All works and images © the artist.</p>
    </footer>
  )
}
