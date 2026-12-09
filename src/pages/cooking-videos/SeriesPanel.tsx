import { YOUTUBE_CHANNEL } from '../../content/site'
import type { VideoSeries } from './data'
import { VideoScreen, type LanguageProps } from './VideoScreen'

interface SeriesPanelProps extends LanguageProps {
  series: VideoSeries
}

/** One series: what it is about, then its videos. */
export function SeriesPanel({ series, language, onLanguageChange }: SeriesPanelProps) {
  return (
    <>
      <div className="cv__intro">
        <p>{series.description}</p>
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">
          Bestari on YouTube <span aria-hidden="true">↗</span>
        </a>
      </div>
      <VideoScreen
        videos={series.videos}
        listLabel={`${series.label} videos`}
        language={language}
        onLanguageChange={onLanguageChange}
      />
    </>
  )
}
