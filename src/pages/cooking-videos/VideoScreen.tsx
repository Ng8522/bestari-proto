import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { findProductLine, productPath } from '../products/catalogue'
import type { CookingVideo } from './data'
import { embedUrl, formatDuration, posterUrl, thumbnailUrl, youtubeIdFor, type VideoLanguage } from './videos'
import './video-screen.css'

const LANGUAGES: readonly { id: VideoLanguage; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'ms', label: 'Bahasa Melayu' },
]

export interface LanguageProps {
  language: VideoLanguage
  onLanguageChange: (language: VideoLanguage) => void
}

interface VideoScreenProps extends LanguageProps {
  /** The first video is the one shown to begin with. */
  videos: readonly CookingVideo[]
  listLabel: string
}

/** The chosen video beside a list that scrolls on its own, so 30 episodes take no more room than five. */
export function VideoScreen({ videos, listLabel, language, onLanguageChange }: VideoScreenProps) {
  const [current, setCurrent] = useState<CookingVideo>(videos[0])
  const [isPlaying, setPlaying] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)

  function playFromPoster() {
    setPlaying(true)
    // The play button is about to go: keep keyboard users at the player.
    frameRef.current?.focus()
  }

  function playFromList(video: CookingVideo) {
    setCurrent(video)
    setPlaying(true)
    // On a phone the list is under the player, which may have scrolled away. (jsdom has no scrollIntoView.)
    frameRef.current?.scrollIntoView?.({ block: 'nearest' })
  }

  return (
    <div className="cv__screen">
      <div className="cv__now">
        <div className="cv__frame" ref={frameRef} tabIndex={-1} role="group" aria-label={`Video player: ${current.title}`}>
          <VideoFrame video={current} language={language} isPlaying={isPlaying} onPlay={playFromPoster} />
        </div>
        <VideoDetails video={current} language={language} onLanguageChange={onLanguageChange} />
      </div>
      <div className="cv__side">
        {/* The role is for Safari, which stops announcing a list once its bullets are styled away. */}
        <ul className="cv__list" role="list" aria-label={listLabel}>
          {videos.map((video) => (
            <li key={video.youtubeId}>
              <VideoItem video={video} language={language} isCurrent={video === current} onSelect={playFromList} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

interface VideoFrameProps {
  video: CookingVideo
  language: VideoLanguage
  isPlaying: boolean
  onPlay: () => void
}

/** The video's picture with a play button. YouTube's player covers it only once the visitor asks for the video. */
function VideoFrame({ video, language, isPlaying, onPlay }: VideoFrameProps) {
  const youtubeId = youtubeIdFor(video, language)
  return (
    <>
      {/* Stays behind the player, so there is something to see while it loads. */}
      <img key={`poster-${youtubeId}`} src={posterUrl(youtubeId, video.isLowRes)} alt="" loading="lazy" />
      {isPlaying ? (
        <iframe
          key={youtubeId}
          src={embedUrl(youtubeId)}
          title={`Bestari video: ${video.title}`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" className="cv__poster" aria-label={`Play video: ${video.title}`} onClick={onPlay}>
          <span className="cv__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width={34} height={34} focusable="false">
              <path fill="currentColor" d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7z" />
            </svg>
          </span>
        </button>
      )}
    </>
  )
}

interface VideoDetailsProps extends LanguageProps {
  video: CookingVideo
}

function VideoDetails({ video, language, onLanguageChange }: VideoDetailsProps) {
  const product = findProductLine(video.productSlug)
  return (
    <div className="cv__details">
      <div>
        {video.episode && <p className="cv__episode">Episode {video.episode}</p>}
        <h3>{video.title}</h3>
        {video.titleMs && <p lang="ms">{video.titleMs}</p>}
        {product && (
          <p className="cv__product">
            Made with{' '}
            <Link to={productPath(product.slug)}>
              {product.name} <span aria-hidden="true">→</span>
            </Link>
          </p>
        )}
      </div>
      {video.youtubeIdMs && (
        <div className="cv__languages" role="group" aria-label="Video language">
          {LANGUAGES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={id === language} onClick={() => onLanguageChange(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

interface VideoItemProps {
  video: CookingVideo
  language: VideoLanguage
  isCurrent: boolean
  onSelect: (video: CookingVideo) => void
}

function VideoItem({ video, language, isCurrent, onSelect }: VideoItemProps) {
  return (
    <button type="button" className="cv-item" aria-current={isCurrent ? 'true' : undefined} onClick={() => onSelect(video)}>
      <span className="cv-item__media">
        <img src={thumbnailUrl(youtubeIdFor(video, language))} alt="" width={320} height={180} loading="lazy" />
        <span className="cv-item__time">{formatDuration(video.seconds)}</span>
      </span>
      <span className="cv-item__text">
        {video.episode && <span className="cv__episode">Episode {video.episode}</span>}
        <span className="cv-item__title">{video.title}</span>
        {video.titleMs && (
          <span className="cv-item__ms" lang="ms">
            {video.titleMs}
          </span>
        )}
      </span>
    </button>
  )
}
