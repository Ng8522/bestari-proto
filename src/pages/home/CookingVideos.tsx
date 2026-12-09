import { useState } from 'react'
import { SmartLink } from '../../components/routing'
import { ROUTES } from '../../content/site'
import { VIDEO_SERIES, type CookingVideo } from '../cooking-videos/data'
import { cardPictureUrl, embedUrl, formatDuration } from '../cooking-videos/videos'
import { HOME_VIDEOS } from './data'
import { useCardRow } from './useCardRow'

const TITLE_ID = 'home-videos-title'
const ROW_ID = 'home-videos-row'
const VIDEO_COUNT = VIDEO_SERIES.reduce((count, series) => count + series.videos.length, 0)

/**
 * 04 Cooking videos: a white card for the first video of every series, set slightly askew in a row that runs
 * off the screen's edge, and last a card to all of them. A card plays its video where it is. Under the row,
 * arrows move it a screenful at a time beside a bar that shows where it is (useCardRow.ts). Styles are in
 * styles/videos.css.
 */
export function CookingVideos() {
  // One video at a time: starting another one takes the player out of the card that had it.
  const [playingId, setPlayingId] = useState<string | null>(null)
  const { rowRef, thumbRef, atStart, atEnd, isDragging, step, dragHandlers } = useCardRow()

  return (
    <section className="band band--light band--videos" id="videos" aria-labelledby={TITLE_ID}>
      <div className="wrap">
        <h2 id={TITLE_ID}>Cook along with Bestari.</h2>
        <p className="support">Cooking videos</p>
      </div>
      {/* The role is for Safari, which stops announcing a list once its bullets are styled away. */}
      <ul
        className={isDragging ? 'vcards is-dragging' : 'vcards'}
        id={ROW_ID}
        ref={rowRef}
        role="list"
        aria-label="Cooking videos"
        {...dragHandlers}
      >
        {HOME_VIDEOS.map(({ seriesLabel, video }) => (
          <VideoCard
            key={video.youtubeId}
            seriesLabel={seriesLabel}
            video={video}
            isPlaying={video.youtubeId === playingId}
            onPlay={() => setPlayingId(video.youtubeId)}
          />
        ))}
        <li className="vcard vcard--more">
          <SmartLink className="vcard__more" href={ROUTES.cookingVideos} draggable={false}>
            <span className="vcard__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width={26} height={26} focusable="false">
                <path fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
            <span className="vcard__title">View more</span>
            <span className="vcard__meta">All {VIDEO_COUNT} cooking videos</span>
          </SmartLink>
        </li>
      </ul>
      {/* Only when the row is wider than the screen. The arrows stay focusable at the ends and do nothing there. */}
      <div className="vcards__controls" hidden={atStart && atEnd}>
        <button type="button" className="vcards__arrow" aria-label="Previous videos" aria-controls={ROW_ID} aria-disabled={atStart} onClick={() => !atStart && step(-1)}>
          <Chevron direction="left" />
        </button>
        <span className="vcards__track" aria-hidden="true">
          <span className="vcards__thumb" ref={thumbRef} />
        </span>
        <button type="button" className="vcards__arrow" aria-label="Next videos" aria-controls={ROW_ID} aria-disabled={atEnd} onClick={() => !atEnd && step(1)}>
          <Chevron direction="right" />
        </button>
      </div>
    </section>
  )
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

/**
 * The player appears only once its play button is pressed, and that button is then gone: the player takes
 * the focus, so keyboard and screen reader users land on it (it is named by its title). A function declared
 * here keeps the same identity, so React calls it only when the player is put in, not on every render.
 */
function focusPlayer(player: HTMLIFrameElement | null) {
  player?.focus()
}

interface VideoCardProps {
  seriesLabel: string
  video: CookingVideo
  isPlaying: boolean
  onPlay: () => void
}

function VideoCard({ seriesLabel, video, isPlaying, onPlay }: VideoCardProps) {
  return (
    <li className="vcard" data-playing={isPlaying || undefined}>
      <div className="vcard__media">
        {isPlaying ? (
          <iframe
            ref={focusPlayer}
            src={embedUrl(video.youtubeId)}
            title={`Bestari video: ${video.title}`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" className="vcard__play" aria-label={`Play video: ${video.title}`} onClick={onPlay}>
            <img src={cardPictureUrl(video.youtubeId)} alt="" width={480} height={360} loading="lazy" draggable={false} />
            <span className="vcard__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width={26} height={26} focusable="false">
                <path fill="currentColor" d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7z" />
              </svg>
            </span>
            <span className="vcard__time">{formatDuration(video.seconds)}</span>
          </button>
        )}
      </div>
      <p className="vcard__meta">{seriesLabel}</p>
      <h3 className="vcard__title">{video.title}</h3>
    </li>
  )
}
