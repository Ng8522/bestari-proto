import type { CSSProperties } from 'react'
import { asset, HERO_DISH } from '../content/site'
import './brand.css'

export interface LineupPack {
  id: string
  /** Flavour or variant, printed under the pack ("Hot & Spicy"). */
  name: string
  /** Net weight, shown in the green pill ("1 kg"). Neighbouring packs of one size share a pill. */
  size: string
  image: string
}

interface SizeGroup {
  size: string
  count: number
  firstId: string
}

/** Runs of neighbouring packs with the same size, left to right. */
function sizeGroups(packs: readonly LineupPack[]): SizeGroup[] {
  const groups: SizeGroup[] = []
  for (const pack of packs) {
    const last = groups[groups.length - 1]
    if (last && last.size === pack.size) last.count += 1
    else groups.push({ size: pack.size, count: 1, firstId: pack.id })
  }
  return groups
}

interface PackLineupProps {
  packs: readonly LineupPack[]
  /** Pack height, when the default does not suit (a CSS length). */
  height?: string
  className?: string
}

/**
 * Packs standing in a row with their names under them and their sizes in green pills, as on the guideline's
 * catalogue pages ("Hot & Spicy · Original · Garlic · Kaw Kaw" over "1 kg", "Mala" over "520 g").
 */
export function PackLineup({ packs, height, className }: PackLineupProps) {
  const style = { '--lineup-n': packs.length, ...(height ? { '--lineup-h': height } : {}) } as CSSProperties
  return (
    <div className={className ? `lineup ${className}` : 'lineup'} style={style}>
      {packs.map((pack) => (
        <figure key={pack.id} className="lineup__pack">
          <img src={pack.image} alt="" loading="lazy" decoding="async" />
          <figcaption>
            {pack.name}
            <span className="visually-hidden">, {pack.size}</span>
          </figcaption>
        </figure>
      ))}
      {sizeGroups(packs).map((group) => (
        <div key={group.firstId} className="lineup__size" style={{ gridColumn: `span ${group.count}` }} aria-hidden="true">
          <span>{group.size}</span>
        </div>
      ))}
    </div>
  )
}

interface DishSceneProps {
  /** Pack files in public/assets standing left of the plate, outermost first. */
  left?: readonly string[]
  /** Pack files standing right of the plate, innermost first. */
  right?: readonly string[]
  /** What the scene shows, read out once. */
  label: string
  className?: string
}

/**
 * The guideline's hero dish on the kitchen table with Bestari packs standing either side of it, as on the
 * catalogue cover and the social posts. On a phone one pack stands each side.
 */
export function DishScene({ left = [], right = [], label, className }: DishSceneProps) {
  return (
    <div className={className ? `scene ${className}` : 'scene'} role="img" aria-label={label}>
      <div className="scene__packs scene__packs--left">
        {left.map((file) => (
          <img key={file} src={asset(file)} alt="" />
        ))}
      </div>
      <img className="scene__dish" src={HERO_DISH.src} alt="" width={536} height={270} />
      <div className="scene__packs scene__packs--right">
        {right.map((file) => (
          <img key={file} src={asset(file)} alt="" />
        ))}
      </div>
    </div>
  )
}
