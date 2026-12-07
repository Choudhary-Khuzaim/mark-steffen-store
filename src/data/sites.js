/** Author websites + Amazon purchase links (client: store refers to sites; books buy on Amazon). */

export const AUTHOR_SITES = [
  {
    id: 'markhsteffen',
    label: 'markhsteffen.com',
    href: 'https://markhsteffen.com/',
    blurb: 'Meet the author and explore creation, purpose, and destiny.',
  },
  {
    id: 'authormarksteffen',
    label: 'authormarksteffen.com',
    href: 'https://authormarksteffen.com/',
    blurb: 'Go deeper on the books — chapters, essays, and study paths.',
  },
]

export const AMAZON_AUTHOR_STORE =
  'https://www.amazon.com/stores/Mark-Steffen/author/B0HBD2NYDH?ref=ap_rdr&shoppingPortalEnabled=true'

/** @deprecated use AMAZON_AUTHOR_STORE */
export const AMAZON_AUTHOR_SEARCH = AMAZON_AUTHOR_STORE

export const AMAZON_BOOKS = {
  1: {
    label: 'Buy on Amazon',
    href: AMAZON_AUTHOR_STORE,
  },
  2: {
    label: 'Buy on Amazon',
    href: AMAZON_AUTHOR_STORE,
  },
}
