import type { Metadata } from "next"
import { CONTACT } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact James Capper Sculpture.",
}

export default function ContactPage() {
  return (
    <section className="contact">
      <img
        src="/assets/img/site/contact.jpg"
        alt="Greenhorn, an orange-hulled machine with a hydraulic crane, at work in woodland"
      />
      <div className="contact-card">
        <p className="eyebrow">Contact</p>
        <h1>Get in touch</h1>
        <dl>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </dd>
          <dt>Telephone</dt>
          <dd>
            <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phone}</a>
          </dd>
          <dt>Studio</dt>
          <dd>
            London SE15 1TW ·{" "}
            <a
              href="https://www.google.com/maps/search/?api=1&query=SE15+1TW"
              target="_blank"
              rel="noopener noreferrer"
            >
              Map ↗
            </a>
          </dd>
        </dl>
      </div>
    </section>
  )
}
