import { useState } from 'react'
import { Tabs, type TabItem } from '../investors/Tabs'
import { PILLARS, PILLARS_SECTION } from './data'
import { PillarSection } from './PillarSection'

const PILLARS_TITLE_ID = 'sus-pillars-title'

const PILLAR_TABS: readonly TabItem<string>[] = PILLARS.map((pillar) => ({
  id: pillar.id,
  label: (
    <>
      <span className={`sus-tab__num sus-tone--${pillar.tone}`} aria-hidden="true">
        {pillar.number}
      </span>
      {pillar.short}
    </>
  ),
  content: <PillarSection pillar={pillar} />,
}))

/**
 * The five pillars as tabs on one coloured band, which takes the open pillar's colour. One pillar shows at a time,
 * so the page stays short instead of stacking five bands.
 */
export function PillarTabs() {
  const [activeId, setActiveId] = useState(PILLARS[0].id)
  const tone = (PILLARS.find((pillar) => pillar.id === activeId) ?? PILLARS[0]).tone

  return (
    <section id={PILLARS_SECTION.id} className={`sus-pillars sus-tone--${tone}`} aria-labelledby={PILLARS_TITLE_ID}>
      <div className="wrap">
        <h2 id={PILLARS_TITLE_ID} className="visually-hidden">
          {PILLARS_SECTION.title}
        </h2>
        <Tabs
          idPrefix="sus-pillar"
          labelledBy={PILLARS_TITLE_ID}
          tabs={PILLAR_TABS}
          activeId={activeId}
          onActiveChange={setActiveId}
        />
      </div>
    </section>
  )
}
