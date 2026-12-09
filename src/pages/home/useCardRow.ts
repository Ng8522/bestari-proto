import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'

/** A mouse that moves less than this between press and release has clicked, not dragged. */
const DRAG_THRESHOLD_PX = 6

/** Room to spare at the ends, against sub-pixel scroll positions. */
const EDGE_SLACK_PX = 1

interface Drag {
  startX: number
  startLeft: number
  isMoving: boolean
}

/** Whether the row has more to show on either side. A row that fits the screen has neither. */
interface Ends {
  atStart: boolean
  atEnd: boolean
}

function readEnds(row: HTMLElement): Ends {
  const max = row.scrollWidth - row.clientWidth
  return { atStart: row.scrollLeft <= EDGE_SLACK_PX, atEnd: row.scrollLeft >= max - EDGE_SLACK_PX }
}

/** How far one press of an arrow moves the row: every card that fits on the screen at once. */
function pageWidth(row: HTMLElement): number {
  const card = row.firstElementChild
  if (!(card instanceof HTMLElement)) return 0
  const style = getComputedStyle(row)
  const gap = parseFloat(style.columnGap) || 0
  const inner = row.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0)
  const stride = card.offsetWidth + gap
  if (stride <= 0) return 0
  return Math.max(1, Math.floor((inner + gap) / stride)) * stride
}

/**
 * A row of cards that scrolls sideways (the home page's cooking videos): arrows that move it a screenful at a
 * time, a bar that shows where it is, and dragging with a mouse. Touch screens and trackpads scroll it natively.
 */
export function useCardRow() {
  const rowRef = useRef<HTMLUListElement>(null)
  const thumbRef = useRef<HTMLSpanElement>(null)
  const dragRef = useRef<Drag | null>(null)
  // Set by a drag, so the click that ends it does not also press what it ended on.
  const wasDraggedRef = useRef(false)
  const [ends, setEnds] = useState<Ends>({ atStart: true, atEnd: true })
  const [isDragging, setDragging] = useState(false)

  const measure = useCallback(() => {
    const row = rowRef.current
    if (!row) return
    const next = readEnds(row)
    setEnds((old) => (old.atStart === next.atStart && old.atEnd === next.atEnd ? old : next))
    // The bar moves on every scroll, so it is set straight on the element rather than through a render.
    const thumb = thumbRef.current
    if (thumb && row.scrollWidth > 0) {
      thumb.style.setProperty('--thumb-size', String(row.clientWidth / row.scrollWidth))
      thumb.style.setProperty('--thumb-start', String(row.scrollLeft / row.scrollWidth))
    }
  }, [])

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    measure()
    row.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      row.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  function step(direction: 1 | -1) {
    const row = rowRef.current
    if (!row) return
    // Smooth, unless the visitor asked for less motion: videos.css sets the row's scroll-behavior.
    row.scrollBy({ left: direction * pageWidth(row) })
  }

  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    wasDraggedRef.current = false
    const row = rowRef.current
    // Touch and pens scroll the row natively; only a mouse needs dragging.
    if (!row || event.pointerType !== 'mouse' || event.button !== 0) return
    dragRef.current = { startX: event.clientX, startLeft: row.scrollLeft, isMoving: false }
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current
    const row = rowRef.current
    if (!drag || !row) return
    const moved = event.clientX - drag.startX
    if (!drag.isMoving) {
      if (Math.abs(moved) < DRAG_THRESHOLD_PX) return
      drag.isMoving = true
      wasDraggedRef.current = true
      setDragging(true)
    }
    row.scrollLeft = drag.startLeft - moved
  }

  function endDrag() {
    if (dragRef.current?.isMoving) setDragging(false)
    dragRef.current = null
  }

  function onClickCapture(event: MouseEvent<HTMLUListElement>) {
    if (!wasDraggedRef.current) return
    wasDraggedRef.current = false
    // Enter or Space on a button clicks with no mouse behind it (detail 0): never the end of a drag.
    if (event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
  }

  return {
    rowRef,
    thumbRef,
    ...ends,
    isDragging,
    step,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onPointerLeave: endDrag,
      onClickCapture,
    },
  }
}
