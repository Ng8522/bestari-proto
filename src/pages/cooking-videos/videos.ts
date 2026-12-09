/** Links and formatting for the cooking videos in data.ts. */
import { ROUTES } from '../../content/site'
import type { CookingVideo, VideoSeriesId } from './data'

/** Element ids of the page's tabs start with this: Tabs' idPrefix ("videos") and "-tab-". */
export const SERIES_TAB_PREFIX = 'videos-tab-'

export type VideoLanguage = 'en' | 'ms'

/** The cooking videos page opened on one series' tab. */
export function seriesPath(id: VideoSeriesId): string {
  return `${ROUTES.cookingVideos}#${SERIES_TAB_PREFIX}${id}`
}

/** The YouTube video to show: the Bahasa Melayu version when it is asked for and there is one. */
export function youtubeIdFor(video: CookingVideo, language: VideoLanguage): string {
  return language === 'ms' && video.youtubeIdMs ? video.youtubeIdMs : video.youtubeId
}

/** YouTube's cookie-free player. It is only loaded once the visitor asks for a video, so it starts straight away. */
export function embedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`
}

/** 320 × 180 picture for the list. */
export function thumbnailUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`
}

/** 480 × 360 picture: 4:3 with black bars above and below, which a 16:9 box covered by it crops away. */
export function cardPictureUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
}

/** The large picture behind the play button. Videos uploaded below HD only have YouTube's 480px one. */
export function posterUrl(youtubeId: string, isLowRes = false): string {
  return isLowRes ? cardPictureUrl(youtubeId) : `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`
}

/** 72 → "1:12". */
export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
