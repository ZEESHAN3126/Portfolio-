'use client'

import { useEffect, useRef, useState } from 'react'

import GlassFolder from '@/components/GlassFolder'
import { folders } from '@/data/projects'
import type { Project, ProjectFolder } from '@/data/projects'

/** A folder's height for a width of 1, as drawn by GlassFolder */
const FOLDER_RATIO = 326 / 340

type FolderCellProps = {
  folder: ProjectFolder
  width: number
  open: boolean
  onOpenChange: (open: boolean) => void
  onProject: (project: Project) => void
}

const FolderCell = ({ folder, width, open, onOpenChange, onProject }: FolderCellProps) => (
  <div className='dy-cell' data-open={open || undefined}>
    <GlassFolder
      label={folder.label}
      meta={`${folder.projects.length} ${folder.projects.length === 1 ? 'project' : 'projects'}`}
      art={folder.art}
      seed={folder.seed}
      files={folder.projects.map(project => ({
        name: project.name,
        meta: project.tag,
        image: project.shots?.[0].src.replace('-1.webp', '-thumb.webp')
      }))}
      action='none'
      appear={false}
      width={width}
      open={open}
      onOpenChange={onOpenChange}
      onFileSelect={(_, index) => onProject(folder.projects[index])}
    />
  </div>
)

type DiaryProps = {
  /** False while the diary is out of view: its folders close, ready for the next visit */
  active: boolean
  /** The project being read on top of the diary, if any */
  project: Project | null
  onProject: (project: Project) => void
}

/** The open diary: two pages of folders, each holding projects. Choosing a project opens its case study. */
export const Diary = ({ active, project, onProject }: DiaryProps) => {
  const [openId, setOpenId] = useState<string | null>(null)
  const [width, setWidth] = useState(240)
  const bookRef = useRef<HTMLDivElement>(null)

  // Folders are sized in px, so they follow the size of the cell the page gives them
  useEffect(() => {
    const cell = bookRef.current?.querySelector('.dy-cell')

    if (!cell) return

    const observer = new ResizeObserver(([entry]) => {
      const { width: cellWidth, height } = entry.contentRect

      setWidth(Math.round(Math.max(130, Math.min(cellWidth, height / FOLDER_RATIO, 320))))
    })

    observer.observe(cell)

    return () => observer.disconnect()
  }, [])

  const openFolder = active ? openId : null

  useEffect(() => {
    if (!active) setOpenId(null)
  }, [active])

  const cell = (folder: ProjectFolder) => (
    <FolderCell
      key={folder.id}
      folder={folder}
      width={width}
      open={openFolder === folder.id}
      onOpenChange={open => {
        // Escape and clicks inside a case study also reach the folder behind it, which should stay open
        if (project && !open) return

        setOpenId(current => (open ? folder.id : current === folder.id ? null : current))
      }}
      onProject={onProject}
    />
  )

  return (
    <section className='dy' aria-labelledby='dy-title'>
      <div ref={bookRef} className='dy-book'>
        <div className='dy-page dy-page-left'>
          <header className='dy-head'>
            <h2 id='dy-title' className='dy-title'>
              Project diary
            </h2>
            <p>Everything I’ve built, kept in folders. Open one and pick a project to read its story.</p>
          </header>
          {folders.slice(0, 2).map(cell)}
        </div>
        <div className='dy-page dy-page-right'>{folders.slice(2).map(cell)}</div>
        <span aria-hidden className='dy-ribbon' />
      </div>
      <p className='dy-hint'>Keep scrolling to close the diary</p>
    </section>
  )
}
