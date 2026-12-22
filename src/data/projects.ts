export type WorkCategory = 'Editing' | 'Design' | 'Content'
export type ProjectFilter = 'All' | WorkCategory

export interface Project {
  id: string
  title: string
  category: WorkCategory
  discipline: string
  summary: string
  image: string
  color: string
  detail: string
}

export const projectFilters: ProjectFilter[] = [
  'All',
  'Editing',
  'Design',
  'Content',
]

export const projects: Project[] = [
  {
    id: 'still-moving',
    title: 'Still Moving',
    category: 'Editing',
    discipline: 'Cinematic edit study',
    summary: 'A quiet sequence built around movement, light and a patient cut.',
    image: '/projects/still-moving.png',
    color: 'amber',
    detail:
      'A concept study in cinematic pacing. The focus is on atmosphere, visual rhythm and the small details that help a scene linger.',
  },
  {
    id: 'glass-notes',
    title: 'Glass Notes',
    category: 'Design',
    discipline: 'Art direction study',
    summary: 'A tactile visual language shaped from glass, light and shadow.',
    image: '/projects/glass-notes.png',
    color: 'silver',
    detail:
      'A visual direction exercise exploring material, contrast and a restrained palette for a motion-led design system.',
  },
  {
    id: 'blue-hour',
    title: 'Blue Hour',
    category: 'Content',
    discipline: 'Social content study',
    summary: 'A close, atmospheric frame imagined for a short-form story.',
    image: '/projects/blue-hour-study.png',
    color: 'blue',
    detail:
      'A placeholder content concept built around a single strong image, a clear focal point and a visual hook that reads quickly.',
  },
  {
    id: 'final-frame',
    title: 'Final Frame',
    category: 'Editing',
    discipline: 'Editorial treatment study',
    summary: 'An analogue-inspired study of the tools and textures behind a cut.',
    image: '/projects/final-frame.png',
    color: 'bronze',
    detail:
      'A concept for an editorial film treatment, using warm highlights, deep shadows and film-inspired texture to set a considered tone.',
  },
  {
    id: 'red-signal',
    title: 'Red Signal',
    category: 'Content',
    discipline: 'Campaign visual study',
    summary: 'One vivid form, held in the dark, made to stop the scroll.',
    image: '/projects/red-signal.png',
    color: 'red',
    detail:
      'A placeholder campaign visual focused on contrast and simplicity. Replace this study with a real social or campaign project when ready.',
  },
  {
    id: 'soft-forms',
    title: 'Soft Forms',
    category: 'Design',
    discipline: 'Visual identity study',
    summary: 'A minimal shape language with a little light running through it.',
    image: '/projects/soft-forms.png',
    color: 'green',
    detail:
      'A visual identity exercise exploring form, surface and a fresh accent colour across a flexible set of graphic assets.',
  },
]
