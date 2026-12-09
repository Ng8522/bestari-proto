/**
 * Halal Policy page content, written for the public (shoppers and home cooks). Sustainability, for B2B and
 * investor readers, stays on its own page outside the menus. The structure (statement, objectives, numbered
 * commitments, scope) follows the Nando's Malaysia Halal policy the client referenced; the copy is Bestari's own.
 *
 * The JAKIM, HACCP and ISO 22000 certifications are already stated across the site. The rest is draft copy, shown
 * without an on-page note: Bestari must approve it, or replace it with its signed Halal policy, before launch.
 */
import { asset, COMPANY, type ImageAsset } from '../../content/site'

export const HERO = {
  title: 'Halal Policy',
  /** The hero's supporting message. */
  support: 'Halal in every pack',
}

/** The official mark: the same vector artwork as CertMarks, unaltered. */
export const HALAL_MARK: ImageAsset = {
  src: asset('certs/halal.svg'),
  alt: 'Halal Malaysia, MS1500, 1018-05/2004',
}

export const MARK_NOTE = 'Look for this mark on our packs.'

export const OBJECTIVES_SECTION = { title: 'What we aim for' } as const

export type ObjectiveIconId = 'integrity' | 'safety' | 'standards'

export interface Objective {
  icon: ObjectiveIconId
  text: string
}

export const OBJECTIVES: readonly Objective[] = [
  { icon: 'integrity', text: 'Keep every product truly Halal' },
  { icon: 'safety', text: 'Keep your food clean and safe' },
  { icon: 'standards', text: 'Meet all Halal laws and standards' },
]

export const COMMITMENTS_SECTION = { title: 'Our commitments' } as const

export interface Commitment {
  title: string
  text: string
}

export const COMMITMENTS: readonly Commitment[] = [
  {
    title: 'Halal at every step',
    text: 'We build Halal checks into each stage of our work, and keep records so every batch can be traced.',
  },
  {
    title: 'Approved ingredients',
    text: 'We use only Halal ingredients, and check them against JAKIM’s requirements before they go into our products.',
  },
  {
    title: 'Clean, safe production',
    text: 'We make our food under HACCP and ISO 22000 food safety systems, with good hygiene on every shift.',
  },
  { title: 'Trained people', text: 'We train our team in Halal awareness and safe food handling.' },
  {
    title: 'Well-kept equipment',
    text: 'We keep our machines, tools and storage clean, in good order and free from anything non-Halal.',
  },
  { title: 'Protected premises', text: 'We keep non-Halal food and materials out of our production site.' },
]

/** Beside commitments 1 to 3. */
export const KITCHEN_PHOTO: ImageAsset = {
  src: asset('about-1.jpg'),
  alt: 'Two people preparing fresh vegetables and whole spices on a clean white kitchen counter',
}

/**
 * Beside commitments 4 to 6. An illustrative picture generated with ChatGPT, not a photo of Bestari's own line:
 * swap in a real production photo when Bestari supplies one.
 */
export const POWDER_PHOTO: ImageAsset = {
  src: asset('halal/chicken-powder-sifting.jpg'),
  alt: 'A gloved food maker sifting golden chicken seasoning powder into a steel bowl, with chicken, garlic and spices beside it',
}

export const SCOPE = {
  title: 'Who this policy covers',
  text: 'Everyone who works with us: management, employees, contractors, suppliers and visitors to our site.',
} as const

export const CONTACT = {
  title: 'Questions about Halal?',
  text: 'Ask us about any Bestari product or its ingredients.',
  link: COMPANY.email,
} as const
