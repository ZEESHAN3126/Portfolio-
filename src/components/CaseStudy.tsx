'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'

import { allProjects } from '@/data/projects'
import type { Project } from '@/data/projects'

type CaseStudyProps = {
  project: Project | null
  onSelect: (project: Project) => void
  onClose: () => void
}

/** One project's whole story, on a page that slides up over the diary. Escape or the back button returns to it. */
export const CaseStudy = ({ project, onSelect, onClose }: CaseStudyProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  // The last project stays on the page while it slides away
  const [shown, setShown] = useState(project)

  if (project && project !== shown) setShown(project)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (!project) {
      if (dialog.open) dialog.close()

      return
    }

    if (!dialog.open) dialog.showModal()

    // A new project always starts at its top, with focus on its title
    dialog.scrollTop = 0
    titleRef.current?.focus({ preventScroll: true })
  }, [project])

  const next = shown && allProjects[(allProjects.indexOf(shown) + 1) % allProjects.length]

  return (
    <dialog
      ref={dialogRef}
      className='cs' aria-labelledby='cs-title' onClose={onClose}>
      {shown && next && (
        <article key={shown.id} className='cs-page'>
          <div className='cs-bar'>
            <button type='button' className='cs-back' onClick={() => dialogRef.current?.close()}>
              <ArrowLeftIcon aria-hidden size={18} />
              Back to the diary
            </button>
          </div>

          <header className='cs-head'>
            <h2 ref={titleRef} id='cs-title' tabIndex={-1} className='cs-title'>
              {shown.name}
            </h2>
            <p className='cs-summary'>{shown.summary}</p>
            <dl className='cs-meta'>
              <div>
                <dt>Role</dt>
                <dd>{shown.role}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{shown.status}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{shown.year}</dd>
              </div>
            </dl>
            {shown.links && (
              <p className='cs-links'>
                {shown.links.map(link => (
                  <a key={link.href} href={link.href} target='_blank' rel='noreferrer' className='cs-link'>
                    {link.label}
                    <ArrowUpRightIcon aria-hidden size={18} />
                  </a>
                ))}
              </p>
            )}
          </header>

          {shown.shots?.[0] && (
            <Image
              className='cs-shot'
              src={shown.shots[0].src}
              alt={shown.shots[0].alt}
              width={1440}
              height={900}
              sizes='(min-width: 1240px) 1160px, 94vw'
            />
          )}

          <section className='cs-row'>
            <h3>Why it exists</h3>
            <p className='cs-lead'>{shown.brief}</p>
          </section>

          {shown.facts && (
            <ul className='cs-facts' aria-label='In numbers'>
              {shown.facts.map(fact => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </ul>
          )}

          <section className='cs-row'>
            <h3>What I built</h3>
            <ul className='cs-built'>
              {shown.built.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {shown.shots?.[1] && (
            <Image
              className='cs-shot'
              src={shown.shots[1].src}
              alt={shown.shots[1].alt}
              width={1440}
              height={900}
              sizes='(min-width: 1240px) 1160px, 94vw'
            />
          )}

          <section className='cs-row'>
            <h3>{shown.decisions.length > 1 ? 'Decisions' : 'A decision'}</h3>
            <div className='cs-decisions'>
              {shown.decisions.map(decision => (
                <div key={decision.title}>
                  <h4>{decision.title}</h4>
                  <p>{decision.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className='cs-row'>
            <h3>Made with</h3>
            <p className='cs-stack'>{shown.stack.join(', ')}</p>
          </section>

          <button type='button' className='cs-next' onClick={() => onSelect(next)}>
            <span>Next project</span>
            <strong>{next.name}</strong>
            <ArrowRightIcon aria-hidden size={40} />
          </button>
        </article>
      )}
    </dialog>
  )
}
