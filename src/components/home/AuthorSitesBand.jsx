import { ExternalLink } from 'lucide-react'
import { AMAZON_AUTHOR_SEARCH, AUTHOR_SITES } from '../../data/sites'

function AuthorSitesBand() {
  return (
    <section className="border-y border-black/5 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-[#fc783c]">
          Go Deeper
        </p>
        <h2 className="mt-4 max-w-3xl font-condensed text-4xl font-normal uppercase leading-none tracking-[0.04em] text-pure-black sm:text-5xl md:text-6xl">
          Learn more on Mark&apos;s websites.
        </h2>
        <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-pure-black/70 sm:text-lg">
          Book purchases are on Amazon. These sites explain the author and the
          books in more depth — essays, chapters, and the ideas behind the work.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {AUTHOR_SITES.map((site) => (
            <a
              key={site.id}
              href={site.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between border border-pure-black/10 bg-[#f5f0ea] p-6 transition hover:border-pure-black/30 hover:bg-[#180c3c] sm:p-8"
            >
              <div>
                <p className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#fc783c]">
                  Official Site
                </p>
                <p className="mt-3 font-condensed text-3xl font-normal uppercase tracking-[0.03em] text-pure-black transition group-hover:text-white sm:text-4xl">
                  {site.label}
                </p>
                <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-pure-black/65 transition group-hover:text-white/70">
                  {site.blurb}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.16em] text-pure-black transition group-hover:text-[#fc783c]">
                Visit site
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </a>
          ))}
        </div>

        <p className="mt-8 font-sans text-sm text-pure-black/55">
          Ready to buy?{' '}
          <a
            href={AMAZON_AUTHOR_SEARCH}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-pure-black underline decoration-[#fc783c] underline-offset-4 transition hover:text-[#fc783c]"
          >
            Find Mark&apos;s books on Amazon
          </a>
          .
        </p>
      </div>
    </section>
  )
}

export default AuthorSitesBand
