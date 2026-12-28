import type { ContactProps } from '@/components/Contact'
import type { EliasProps } from '@/components/Elias'

/** Everything the hero says. Edit the words here; the layout lives in components/Elias.tsx */
export const hero = {
  brand: { name: 'Zeeshan', href: '#top' },
  navLinks: {
    left: [
      { label: 'Home', href: '#top', active: true },
      { label: 'Projects', href: '#projects' }
    ],
    right: [
      { label: 'Stylinger', href: 'https://www.stylinger.in' },
      { label: 'GitHub', href: 'https://github.com/ZEESHAN3126' }
    ]
  },
  navCta: { label: 'Contact', href: '#contact' },
  navStatus: { label: 'Building', detail: 'Stylinger' },
  name: { first: 'Zeeshan', last: 'Vahora' },
  intro: {
    roles: ['Developer', 'Founder', 'Technical Officer'],
    headline: ['Building products', 'people remember.'],
    description: 'I build websites and software for real businesses, and I’m the founder of Stylinger.'
  },
  portrait: {
    src: '/zeeshan.webp',
    alt: 'Zeeshan Vahora in a white shirt, one hand behind his head',
    width: 1404,
    height: 1750
  },
  bookCard: { href: '', open: 'Open', close: 'Close and show the next project after', folio: '1' },
  books: [
    {
      label: 'Limitless',
      title: 'Limitless Productions',
      coverLines: ['Limitless', 'Produc-', 'tions'],
      topics: ['Website', 'Film', 'Live'],
      art: 'film',
      colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
      chapter: 'Client work',
      chapterTitle: 'A studio on screen',
      text: 'A cinematic site for a Vadodara production house. I built it, then joined the team.',
      href: 'https://limitlessproductions.in'
    },
    {
      label: 'MSHRIY',
      title: 'MSHRIY Group',
      coverLines: ['MSHRIY'],
      topics: ['Website', '3D', 'Preview'],
      art: 'building',
      colors: { cover: '#cfe5e1', type: '#171412', spine: '#86b8af' },
      chapter: 'Company site',
      chapterTitle: 'Buildings, explained',
      text: 'One site for three building automation companies, with a 3D building to explore.',
      href: 'https://mshriy.vercel.app'
    },
    {
      label: 'BizCivitas',
      title: 'BizCivitas',
      coverLines: ['Biz', 'Civitas'],
      topics: ['Website', 'Network', '3D'],
      art: 'network',
      colors: { cover: '#f3dfe3', type: '#171412', spine: '#d3a3ae' },
      chapter: 'Prototype',
      chapterTitle: 'A place to belong',
      text: 'A business network shown as a place, with five 3D scenes along the way.',
      href: 'https://bllp.vercel.app'
    },
    {
      label: 'Care Group',
      title: 'Care Group',
      coverLines: ['Care', 'Group'],
      topics: ['Website', 'Eye care', '3D'],
      art: 'lens',
      colors: { cover: '#d9e0f2', type: '#171412', spine: '#8ea2d2' },
      chapter: 'Prototype',
      chapterTitle: 'A lens up close',
      text: 'Eye surgery lenses you can turn around in 3D, designed in two versions.',
      href: 'https://care-group-beta.vercel.app'
    },
    {
      label: 'Operations',
      title: 'Limitless Operations',
      coverLines: ['Limitless', 'Opera-', 'tions'],
      topics: ['Billing', 'Reports', 'In use'],
      art: 'ledger',
      colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
      chapter: 'In-house',
      chapterTitle: 'The daily engine',
      text: 'Invoices, payments and daily staff reports, built as Technical Officer.'
    },
    {
      label: 'Stylinger',
      title: 'Stylinger',
      coverLines: ['Styl-', 'inger'],
      topics: ['Startup', 'Fashion', 'Retail'],
      art: 'hanger',
      colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
      chapter: 'My startup',
      chapterTitle: 'Shops meet wardrobes',
      text: 'Local clothing shops online, and outfits from clothes you already own.',
      href: 'https://www.stylinger.in'
    },
    {
      label: 'Orbelo',
      title: 'Orbelo',
      coverLines: ['Orbelo'],
      topics: ['Loyalty', 'QR', 'Prototype'],
      art: 'stamps',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
      chapter: 'Product',
      chapterTitle: 'Come back soon',
      text: 'Loyalty cards for cafés and boutiques. Scan a QR code, no app needed.'
    },
    {
      label: 'Canweld',
      title: 'Canweld Fabricators',
      coverLines: ['Can-', 'weld'],
      topics: ['Website', '3D', 'Preview'],
      art: 'steel',
      colors: { cover: '#ece2c6', type: '#171412', spine: '#cbb87c' },
      chapter: 'Redesign',
      chapterTitle: 'Steel in 3D',
      text: 'A redesign for a steel fabricator in Alberta, with an interactive 3D frame.',
      href: 'https://canweld.vercel.app'
    }
  ],
  letter: {
    eyebrow: 'A letter to tomorrow',
    greeting: 'Dear tomorrow,',
    stamp: 'Seal it',
    postmark: 'Opens',
    seal: 'Z',
    sealing: 'Sealed for tomorrow',
    counter: 'Letter',
    messages: [
      'I will ship something real, not just something new.',
      'I will build it the way I would want to use it.',
      'I will ask one more question before I write the code.',
      'I will make a small shop feel like a big one.'
    ]
  },
  socialLinks: [
    { label: '+91 70432 55355', href: 'tel:+917043255355' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zeeshan-vahora-890535237' },
    { label: 'Instagram', href: 'https://www.instagram.com/unfilteredzeeshan' }
  ]
} satisfies EliasProps

/** The contact section at the end of the page */
export const contact = {
  title: 'Contact',
  text: 'Have a project in mind, or just want to say hello? Call, email or message me.',
  items: [
    { icon: 'phone', label: 'Phone', value: '+91 70432 55355', href: 'tel:+917043255355' },
    { icon: 'email', label: 'Email', value: 'vahorazeeshan2@gmail.com', href: 'mailto:vahorazeeshan2@gmail.com' },
    { icon: 'linkedin', label: 'LinkedIn', value: 'Zeeshan Vahora', href: 'https://www.linkedin.com/in/zeeshan-vahora-890535237' },
    { icon: 'instagram', label: 'Instagram', value: '@unfilteredzeeshan', href: 'https://www.instagram.com/unfilteredzeeshan' },
    { icon: 'github', label: 'GitHub', value: 'ZEESHAN3126', href: 'https://github.com/ZEESHAN3126' }
  ]
} satisfies ContactProps
