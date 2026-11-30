import type { Metadata } from "next"
import { PRESS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Press",
  description: "Press and writing on the work of James Capper.",
}

export default function PressPage() {
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Press &amp; writing</p>
        <h1>Press</h1>
      </section>
      <section className="posts">
        {PRESS.map((post) => (
          <article key={post.title} className="post">
            <p className="eyebrow">{post.date}</p>
            <h2>{post.title}</h2>
            {post.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            {post.link && (
              <p>
                <a className="btn" href={post.link.href} target="_blank" rel="noopener noreferrer">
                  {post.link.label} ↗
                </a>
              </p>
            )}
          </article>
        ))}
      </section>
    </>
  )
}
