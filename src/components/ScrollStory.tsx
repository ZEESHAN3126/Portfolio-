'use client'

import { useEffect, useRef, useState } from 'react'
import { domAnimation, easeInOut, LazyMotion, m, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import type { MotionStyle } from 'motion/react'

import { CaseStudy } from '@/components/CaseStudy'
import { Diary } from '@/components/Diary'
import { Elias, useMediaQuery } from '@/components/Elias'
import type { EliasProps } from '@/components/Elias'
import type { Project } from '@/data/projects'

/** Where the zoom runs; the same query switches the layout in globals.css. Elsewhere the diary simply follows the hero */
const PINNED = '(min-width: 1024px) and (min-aspect-ratio: 5/4) and (prefers-reduced-motion: no-preference)'

/** Progress through the pinned stretch: rest on the hero, zoom in, read the diary, zoom out, rest again */
const STOPS = [0, 0.04, 0.36, 0.64, 0.96, 1]

/** Everything the zoom needs, measured once at rest, in px within the stage */
type Geometry = {
  /** Full zoom: the card covers the window */
  scale: number
  /** The point that stays still while everything grows away from it */
  focus: { x: number; y: number }
  /** Centre of the book card and of the window */
  card: { x: number; y: number }
  view: { x: number; y: number }
}

const measure = (stage: HTMLElement): Geometry | null => {
  const frame = stage.querySelector<HTMLElement>('.ea-book-frame')

  if (!frame) return null

  // offsets rather than getBoundingClientRect, because they ignore the zoom that may be under way
  let left = 0
  let top = 0

  for (let node: HTMLElement | null = frame; node && node !== stage; node = node.offsetParent as HTMLElement | null) {
    left += node.offsetLeft
    top += node.offsetTop
  }

  const viewWidth = stage.clientWidth
  const viewHeight = window.innerHeight
  const scale = Math.max(viewWidth / frame.offsetWidth, viewHeight / frame.offsetHeight)
  const card = { x: left + frame.offsetWidth / 2, y: top + frame.offsetHeight / 2 }
  const view = { x: viewWidth / 2, y: stage.offsetHeight - viewHeight / 2 }

  return {
    scale,
    card,
    view,
    focus: { x: (scale * card.x - view.x) / (scale - 1), y: (scale * card.y - view.y) / (scale - 1) }
  }
}

/**
 * The page's one long shot. The hero is pinned while scrolling zooms into the book card, whose open pages become the
 * project diary at full size; scrolling on zooms back out to the hero, and the page then moves on to what follows.
 */
export const ScrollStory = ({ hero }: { hero: EliasProps }) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const settleRef = useRef<number | undefined>(undefined)
  const [geometry, setGeometry] = useState<Geometry | null>(null)
  const [cover, setCover] = useState<'none' | 'opening' | 'covered'>('none')
  const [project, setProject] = useState<Project | null>(null)
  const pinned = useMediaQuery(PINNED)

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.5 })
  const zoom = useTransform(progress, STOPS, [0, 0, 1, 1, 0, 0], { ease: easeInOut })

  useEffect(() => {
    const stage = stageRef.current

    if (!stage || !pinned) return

    const update = () => {
      // On a window shorter than the hero, the stage pins once its bottom edge is reached
      stage.style.setProperty('--story-top', `${Math.min(0, window.innerHeight - stage.offsetHeight)}px`)
      setGeometry(measure(stage))
    }

    const observer = new ResizeObserver(update)

    observer.observe(stage)
    window.addEventListener('resize', update)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [pinned])

  useMotionValueEvent(zoom, 'change', value => {
    setCover(value > 0.8 ? 'covered' : value > 0.02 ? 'opening' : 'none')

    // While moving, both layers are scaled as ready-made pictures; at rest the browser redraws them sharp
    const stage = stageRef.current

    if (!stage) return

    stage.dataset.moving = ''
    window.clearTimeout(settleRef.current)
    settleRef.current = window.setTimeout(() => delete stage.dataset.moving, 160)
  })

  useEffect(() => () => window.clearTimeout(settleRef.current), [])

  // Growing by a constant ratio, not a constant amount, is what makes a zoom feel even
  const heroTransform = useTransform(zoom, value => {
    if (!geometry || value <= 0) return 'none'

    const scale = geometry.scale ** value

    return `translate(${geometry.focus.x * (1 - scale)}px, ${geometry.focus.y * (1 - scale)}px) scale(${scale})`
  })

  const diaryTransform = useTransform(zoom, value => {
    if (!geometry) return 'scale(0)'

    if (value >= 1) return 'none'

    const scale = geometry.scale ** value
    const x = geometry.focus.x + (geometry.card.x - geometry.focus.x) * scale - geometry.view.x
    const y = geometry.focus.y + (geometry.card.y - geometry.focus.y) * scale - geometry.view.y

    return `translate(${x}px, ${y}px) scale(${scale / geometry.scale})`
  })

  const diaryOpacity = useTransform(zoom, [0.24, 0.4], [0, 1])
  // The words on the card's book clear before the diary's pages fade in over them
  const bookInk = useTransform(zoom, [0.12, 0.25], [1, 0])
  const heroVisibility = useTransform(zoom, value => (value > 0.97 ? 'hidden' : 'visible'))
  // Motion accepts custom properties, but its style type does not list them
  const heroStyle = { transform: heroTransform, visibility: heroVisibility, '--story-ink': bookInk } as MotionStyle
  const covered = pinned && cover === 'covered'

  return (
    <LazyMotion features={domAnimation}>
      <div ref={trackRef} id='top' className='story'>
        {pinned && <span id='projects' className='story-anchor' />}
        <div ref={stageRef} className='story-stage'>
          <m.div
            className='story-hero'
            inert={covered}
            style={pinned ? heroStyle : undefined}
          >
            <Elias {...hero} cover={pinned ? cover : 'none'} />
          </m.div>
          <m.div
            id={pinned ? undefined : 'projects'}
            className='story-diary'
            inert={pinned && !covered}
            style={pinned ? { transform: diaryTransform, opacity: diaryOpacity } : undefined}
          >
            <Diary active={!pinned || covered} project={project} onProject={setProject} />
          </m.div>
        </div>
      </div>
      {/* Outside the diary, which goes inert whenever the page moves away from it */}
      <CaseStudy project={project} onSelect={setProject} onClose={() => setProject(null)} />
    </LazyMotion>
  )
}
