import { AMAZON_AUTHOR_STORE } from '../data/sites'

function PromoBar() {
  return (
    <div className="w-full bg-[#000000] px-4 py-2.5 text-center">
      <p className="font-condensed text-xs uppercase tracking-widest text-white">
        <a
          href={AMAZON_AUTHOR_STORE}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-brand-orange underline-offset-4 transition hover:text-brand-orange"
        >
          Books on Amazon
        </a>
        <span className="mx-2.5 text-brand-orange" aria-hidden="true">
          •
        </span>
        Learn more at{' '}
        <a
          href="https://markhsteffen.com/"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-brand-orange underline-offset-4 transition hover:text-brand-orange"
        >
          markhsteffen.com
        </a>
        <span className="mx-2.5 text-brand-orange" aria-hidden="true">
          •
        </span>
        <a
          href="https://authormarksteffen.com/"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-brand-orange underline-offset-4 transition hover:text-brand-orange"
        >
          authormarksteffen.com
        </a>
      </p>
    </div>
  )
}

export default PromoBar
