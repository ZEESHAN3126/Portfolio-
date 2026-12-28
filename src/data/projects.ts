import type { FolderArt } from '@/components/GlassFolder'

export interface Project {
  id: string
  name: string
  /** Short line on the file inside the folder */
  tag: string
  year: string
  role: string
  status: string
  /** One sentence under the title */
  summary: string
  /** Why it exists */
  brief: string
  /** What was built */
  built: string[]
  /** The decisions worth explaining */
  decisions: { title: string; text: string }[]
  /** Numbers taken from the project's own docs and code */
  facts?: { value: string; label: string }[]
  stack: string[]
  links?: { label: string; href: string }[]
  /** Files in /public/work, all 1440 × 900 */
  shots?: { src: string; alt: string }[]
}

export interface ProjectFolder {
  id: string
  label: string
  art: FolderArt
  seed: number
  projects: Project[]
}

/** In order of priority. A folder shows at most four projects */
export const folders: ProjectFolder[] = [
  {
    id: 'limitless',
    label: 'Limitless',
    art: 'ember',
    seed: 4,
    projects: [
      {
        id: 'limitless',
        name: 'Limitless Productions',
        tag: 'Website',
        year: '2026',
        role: 'Freelance developer',
        status: 'Live',
        summary: 'A cinematic website for a creative production house in Vadodara.',
        brief:
          'Limitless makes films, photography and campaigns. Their site had to feel like their work: dark, confident and moving, while still making it easy to find a service and get in touch.',
        built: [
          'A work archive you can filter, with a page for every project',
          'Pages for services, industries, offers, about and contact',
          'A stack of photos and films on the home page that you can drag through in 3D',
          'A before-and-after slider that shows what colour grading does',
          'Dark and light themes'
        ],
        decisions: [
          {
            title: 'Two concepts, one winner',
            text: 'I designed two directions, kept the darker cinematic one with glass details, and then shaped it through rounds of client review.'
          },
          {
            title: 'A router of its own',
            text: 'Page changes are part of the film feeling, so I wrote a small router with no dependencies instead of bending a library around the transitions.'
          }
        ],
        facts: [
          { value: '78', label: 'commits' },
          { value: '16', label: 'projects in the archive' },
          { value: '18,600+', label: 'lines of code' }
        ],
        stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'WebGL glass'],
        links: [{ label: 'Visit the site', href: 'https://limitlessproductions.in' }],
        shots: [
          { src: '/work/limitless-1.webp', alt: 'Limitless Productions home page with a large headline and a stack of project cards' },
          { src: '/work/limitless-2.webp', alt: 'Featured films and campaigns on the Limitless Productions site' }
        ]
      },
      {
        id: 'operations',
        name: 'Limitless Operations',
        tag: 'Billing + EOD',
        year: '2026',
        role: 'Technical Officer',
        status: 'In use',
        summary: 'The in-house system for billing and end-of-day reports.',
        brief:
          'After the website I joined Limitless as Technical Officer. The team needed one place to raise invoices, track payments and record what everyone finished each day.',
        built: [
          'Invoices and GST invoices, with numbering handled by the server',
          'PDF invoices with clickable links, revisions and voiding',
          'Payment tracking, a client list and a full invoice history',
          'Daily work reports, calendars and reminders for employees',
          'Separate admin and employee areas'
        ],
        decisions: [
          {
            title: 'The server has the last word',
            text: 'Invoice numbers, totals and the final PDF are all made on the server, so nothing in the browser can change a finished invoice.'
          },
          {
            title: 'Two panels, two downloads',
            text: 'Employees never download any admin or billing code. The admin panel loads only after an admin signs in.'
          },
          {
            title: 'Built for the hosting they had',
            text: 'Plain PHP and MariaDB run on their existing plan, so there is no extra server to pay for or look after.'
          }
        ],
        facts: [
          { value: '183', label: 'API tests' },
          { value: '256', label: 'database tests' },
          { value: '137', label: 'security checks' }
        ],
        stack: ['React 19', 'TypeScript', 'PHP 8.3', 'MariaDB', 'Tailwind CSS'],
        shots: [{ src: '/work/ops-1.webp', alt: 'Sign-in screen of Limitless Operations' }]
      }
    ]
  },
  {
    id: 'websites',
    label: 'Company websites',
    art: 'aurora',
    seed: 3,
    projects: [
      {
        id: 'mshriy',
        name: 'MSHRIY Group',
        tag: 'Website',
        year: '2026',
        role: 'Designer and developer',
        status: 'In progress',
        summary: 'One website for three building automation companies.',
        brief:
          'MSHRIY engineers the systems that run buildings. The new site brings three companies and a large catalogue together, and explains technical work to people who are not engineers.',
        built: [
          'An interactive 3D building that shows each system at work',
          'A catalogue with a page for every product',
          'An air handling unit you can run yourself in the browser',
          'Solution, company, careers and news pages'
        ],
        decisions: [
          {
            title: 'Fast pages, then the 3D',
            text: 'Every page is ready-made HTML, so text and links appear first and the 3D building joins in after.'
          },
          {
            title: 'Every product knows its owner',
            text: 'Each product and enquiry belongs to one of the three companies, so a message always reaches the right team.'
          }
        ],
        facts: [
          { value: '146', label: 'products' },
          { value: '3', label: 'companies' },
          { value: '60 fps', label: 'target for the 3D hero' }
        ],
        stack: ['React 19', 'TypeScript', 'Vite', 'Three.js', 'GSAP', 'PHP'],
        links: [{ label: 'Open the preview', href: 'https://mshriy.vercel.app' }],
        shots: [
          { src: '/work/mshriy-1.webp', alt: 'MSHRIY home page with an interactive 3D building' },
          { src: '/work/mshriy-2.webp', alt: 'Wheel of industries on the MSHRIY site' }
        ]
      },
      {
        id: 'bizcivitas',
        name: 'BizCivitas',
        tag: 'Networking',
        year: '2026',
        role: 'Designer and developer',
        status: 'Prototype',
        summary: 'A business network presented as a place, not a form.',
        brief:
          'BizCivitas connects business owners through chapters, events and retreats. The prototype shows what membership feels like before asking anyone to join.',
        built: [
          'One long page in ten sections',
          'Five 3D scenes, from a network of industries to a phone running the app',
          'A side-by-side comparison of memberships',
          'A step-by-step enquiry form'
        ],
        decisions: [
          {
            title: 'Calm where it counts',
            text: 'I removed the tilt effects from the form so that typing and tapping stay steady.'
          }
        ],
        facts: [
          { value: '5', label: '3D scenes' },
          { value: '10', label: 'sections' }
        ],
        stack: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Zod'],
        links: [{ label: 'Open the prototype', href: 'https://bllp.vercel.app' }],
        shots: [
          { src: '/work/bizcivitas-1.webp', alt: 'BizCivitas home page over a photo of a business event' },
          { src: '/work/bizcivitas-2.webp', alt: 'The values of BizCivitas shown as cards' }
        ]
      },
      {
        id: 'care-group',
        name: 'Care Group',
        tag: 'First version',
        year: '2026',
        role: 'Designer and developer',
        status: 'Prototype',
        summary: 'A bright, calm site for a maker of eye surgery lenses.',
        brief:
          'Care Group makes lenses that replace or support the one inside the eye. The first version puts a lens in the middle of the page and lets visitors turn it around.',
        built: [
          'A 3D lens on the home page that you can drag to examine',
          'Separate paths for professionals, patients, partners and research',
          'Menus for the product range and the lens calculators',
          'Sections for technology, manufacturing, evidence and global presence'
        ],
        decisions: [
          {
            title: 'A lens drawn in code',
            text: 'The lens is shaped by code instead of loaded as a model file, so its curves, edge and arms can all be adjusted.'
          },
          {
            title: 'Light, then dark',
            text: 'This version is white and quiet. Version B takes the same content in a dark direction with the original product models.'
          }
        ],
        stack: ['React 19', 'TypeScript', 'React Three Fiber', 'Framer Motion', 'Tailwind CSS'],
        links: [
          { label: 'Open the first version', href: 'https://care-group-beta.vercel.app' },
          { label: 'Compare version B', href: 'https://care-group-git-version-b-zeeshan1236.vercel.app' }
        ],
        shots: [
          { src: '/work/caregroup-a-1.webp', alt: 'Care Group home page with a large 3D lens beside the headline' },
          { src: '/work/caregroup-a-2.webp', alt: 'Four paths for professionals, patients, partners and innovation' }
        ]
      },
      {
        id: 'care-group-b',
        name: 'Care Group, version B',
        tag: 'Eye care',
        year: '2026',
        role: 'Designer and developer',
        status: 'Prototype',
        summary: 'Eye surgery products, explained with real 3D models.',
        brief:
          'A lens implant is a few millimetres wide and hard to picture. This prototype lets surgeons and patients look at the products from every side.',
        built: [
          'A home page that guides surgeons, patients and partners separately',
          'A 3D viewer using the original product models',
          'A clear way through a large product range'
        ],
        decisions: [
          {
            title: 'Two audiences, two voices',
            text: 'Surgeons get specifications and patients get plain explanations, from the same home page.'
          }
        ],
        stack: ['React 19', 'TypeScript', 'React Three Fiber', 'Framer Motion'],
        links: [
          { label: 'Open version B', href: 'https://care-group-git-version-b-zeeshan1236.vercel.app' },
          { label: 'Compare the first version', href: 'https://care-group-beta.vercel.app' }
        ],
        shots: [
          { src: '/work/caregroup-1.webp', alt: 'Care Group version B home page: advancing vision, engineering precision' },
          { src: '/work/caregroup-2.webp', alt: 'Paths for professionals, patients and partners' }
        ]
      }
    ]
  },
  {
    id: 'stylinger',
    label: 'Stylinger',
    art: 'dusk',
    seed: 7,
    projects: [
      {
        id: 'stylinger-launch',
        name: 'Stylinger',
        tag: 'Launch version',
        year: '2026',
        role: 'Founder and developer',
        status: 'Preparing to launch',
        summary: 'Local clothing shops online, and outfits from the clothes you already own.',
        brief:
          'Small clothing shops run on paper and memory, and shoppers buy clothes that never match. Stylinger is my startup, and it gives both sides something useful from the first day.',
        built: [
          'A wardrobe with photos, outfit suggestions and purchases for shoppers',
          'Products, stock per size and counter sales for shops',
          'QR codes that shops print and shoppers scan',
          'An admin area that approves shops before customers see them',
          'An optional AI stylist and photo-to-product details'
        ],
        decisions: [
          {
            title: 'Useful before the first shopper',
            text: 'The stock and sales tools work for a shop even when no customer has scanned a code yet.'
          },
          {
            title: 'One door to the data',
            text: 'The browser only signs in. Every read and write goes through the API, where each rule is checked.'
          }
        ],
        stack: ['React', 'TanStack Start', 'FastAPI', 'Firebase', 'Gemini', 'Docker']
      },
      {
        id: 'stylinger-web',
        name: 'Stylinger Web',
        tag: 'Early access',
        year: '2026',
        role: 'Founder and developer',
        status: 'Live',
        summary: 'The first full web version, for shoppers, shopkeepers and admins.',
        brief:
          'This version proved the idea end to end: a shop adds stock, a shopper builds a wardrobe, and both meet through a QR code in the store.',
        built: [
          'Three roles, each with its own area and permissions',
          'Product catalogue, stock and shop analytics',
          'Digital wardrobe with rule-based outfit suggestions',
          'QR code scanning with the phone camera'
        ],
        decisions: [
          {
            title: 'Permissions live in the database',
            text: 'Row-level security decides who can see what, so a mistake in the interface cannot leak another shop’s data.'
          }
        ],
        facts: [
          { value: '25', label: 'database migrations' },
          { value: '289', label: 'database tests' },
          { value: '3', label: 'user roles' }
        ],
        stack: ['React', 'TanStack Start', 'FastAPI', 'Supabase', 'PostgreSQL'],
        links: [{ label: 'Visit Stylinger', href: 'https://www.stylinger.in' }],
        shots: [
          { src: '/work/stylinger-1.webp', alt: 'Stylinger home page: turning every clothing store into a smart store' },
          { src: '/work/stylinger-2.webp', alt: 'Stylinger features for retailers and shoppers' }
        ]
      },
      {
        id: 'stylinger-android',
        name: 'Stylinger Android',
        tag: 'App prototype',
        year: '2026',
        role: 'Designer and developer',
        status: 'Prototype',
        summary: 'A native Android app for shoppers and merchants in one place.',
        brief:
          'I wanted to see how Stylinger should feel in the hand: scanning in a shop, and choosing an outfit in the morning.',
        built: [
          'A shopper mode and a merchant mode in the same app',
          'Wardrobe, outfit and store screens',
          'A calm ivory and cobalt design of its own'
        ],
        decisions: [
          {
            title: 'Feel first, data later',
            text: 'It runs on sample data, so I could test the flow and the design before connecting a backend.'
          }
        ],
        facts: [{ value: '7,800', label: 'lines of Kotlin' }],
        stack: ['Kotlin', 'Jetpack Compose'],
        links: [{ label: 'See the code', href: 'https://github.com/ZEESHAN3126/Stylinger-MAD' }]
      },
      {
        id: 'try-on',
        name: 'Virtual Try-On',
        tag: 'Research',
        year: '2026',
        role: 'Developer',
        status: 'College project',
        summary: 'See a piece of clothing on your own photo.',
        brief:
          'An experiment for Stylinger: how far can classic image processing go, and where does an AI model take over?',
        built: [
          'An image engine that finds the body and fits the garment',
          'An AI mode for more realistic results',
          'A slider to compare before and after'
        ],
        decisions: [
          {
            title: 'Two engines behind one screen',
            text: 'The simple engine is fast and explainable. The AI model looks better but is slower, so the app offers both.'
          }
        ],
        stack: ['Python', 'OpenCV', 'Flask', 'React', 'IDM-VTON'],
        links: [{ label: 'See the code', href: 'https://github.com/ZEESHAN3126/CGIP-Stylinger' }]
      }
    ]
  },
  {
    id: 'orbelo',
    label: 'Orbelo',
    art: {
      style: 'marble',
      colors: ['#0c1a2c', '#1d4568', '#7fb2d3', '#d3e6f1', '#ff9f80', '#edf5fa'],
      scale: 0.6,
      warp: 3,
      angle: 0.4,
      gloss: 0.4,
      veins: 0.2
    },
    seed: 5,
    projects: [
      {
        id: 'orbelo',
        name: 'Orbelo',
        tag: 'Loyalty cards',
        year: '2026',
        role: 'Founder and developer',
        status: 'Prototype',
        summary: 'Digital loyalty cards for cafés and boutiques.',
        brief:
          'Paper stamp cards get lost, and small shops never learn who comes back. Orbelo replaces the card with a QR code and gives the owner a clear view of regular customers.',
        built: [
          'Customers scan a code and get a live card in the browser, with no app',
          'Stamp and points programmes for each shop',
          'Scanning, rewards and customer history for the owner',
          'A dashboard of visits and returning customers'
        ],
        decisions: [
          {
            title: 'Every stamp leaves a record',
            text: 'Balances change only through a ledger, so any stamp or reward can be traced and reversed.'
          },
          {
            title: 'No app to install',
            text: 'A customer at the counter has a few seconds. A web card opens straight from the scan.'
          }
        ],
        facts: [
          { value: '83', label: 'automated tests' },
          { value: '0', label: 'apps to install' }
        ],
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node', 'Hono', 'Firebase']
      }
    ]
  },
  {
    id: 'concepts',
    label: 'Website concepts',
    art: 'glacier',
    seed: 9,
    projects: [
      {
        id: 'canweld',
        name: 'Canweld Fabricators',
        tag: 'Redesign',
        year: '2026',
        role: 'Designer and developer',
        status: 'Preview',
        summary: 'A steel fabricator in Alberta, rebuilt around the steel itself.',
        brief:
          'Their strongest points, certifications, capacity and real projects, were buried in a template site. The redesign puts them first and lets the steel tell the story.',
        built: [
          'A 3D steel frame that assembles itself as you scroll',
          'A logo intro drawn like a weld',
          'Real workshop photos, prepared in modern formats',
          'Dark and light themes'
        ],
        decisions: [
          {
            title: 'Strong effect, strong moment',
            text: 'The heavy 3D stays in the hero. The rest of the page is simple and quick, so estimators find what they need.'
          }
        ],
        stack: ['React 19', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
        links: [{ label: 'Open the preview', href: 'https://canweld.vercel.app' }],
        shots: [
          { src: '/work/canweld-1.webp', alt: 'Canweld home page with a 3D steel frame being assembled' },
          { src: '/work/canweld-2.webp', alt: 'List of Canweld services beside a workshop photo' }
        ]
      },
      {
        id: 'lumiskypixels',
        name: 'LumiSkyPixels',
        tag: 'Weddings',
        year: '2026',
        role: 'Designer and developer',
        status: 'Prototype',
        summary: 'A quiet, editorial site for a wedding photographer.',
        brief:
          'Couples choose a photographer by feeling first and price second. The site moves in that order: stories, then packages, then a simple way to ask about a date.',
        built: [
          'Six pages, from stories to packages and offers',
          'A gallery you can filter by type of shoot',
          'An enquiry form that keeps your draft, plus WhatsApp'
        ],
        decisions: [
          {
            title: 'Photos do the talking',
            text: 'Soft colours, large images and very little motion keep attention on the pictures.'
          }
        ],
        stack: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS'],
        shots: [
          { src: '/work/lumi-1.webp', alt: 'LumiSkyPixels home page with a couple in warm light' },
          { src: '/work/lumi-2.webp', alt: 'Wedding stories on the LumiSkyPixels site' }
        ]
      }
    ]
  },
  {
    id: 'fun',
    label: 'Just for fun',
    art: 'verdant',
    seed: 6,
    projects: [
      {
        id: 'lilies',
        name: 'Digital flowers',
        tag: 'WebGL',
        year: '2026',
        role: 'Maker',
        status: 'Private gifts',
        summary: 'Flowers that bloom in the browser, sent as a link.',
        brief: 'Small one-time websites for people I care about. The messages stay private, but the technique is worth sharing.',
        built: [
          'Lilies drawn with thousands of points and lines, opening petal by petal',
          'An envelope, a message and a closing scene',
          'A lighter version for phones'
        ],
        decisions: [
          {
            title: 'Bloom while you wait',
            text: 'The flowers are calculated in the background while the first screen is showing, so the bloom starts smoothly.'
          },
          {
            title: 'Standing on good work',
            text: 'The lily grew out of an open-source piece by Kenzamn, which I adapted and extended.'
          }
        ],
        stack: ['WebGL', 'TypeScript', 'React', 'Web Workers'],
        links: [{ label: 'The original lily', href: 'https://github.com/Kenzamn/lily' }]
      },
      {
        id: 'birthdays',
        name: 'Birthday sites',
        tag: 'Gifts',
        year: '2026',
        role: 'Maker',
        status: 'Private gifts',
        summary: 'A birthday card with scenes, music and a secret ending.',
        brief: 'Friends deserve better than a forwarded message. Each site tells a story made for one person, so the content stays private.',
        built: [
          'Scenes that unfold one after another, like a short film',
          'Background music made by the browser itself',
          'Photo walls and hidden notes'
        ],
        decisions: [
          {
            title: 'One person is enough',
            text: 'With an audience of one, I could try bold type, odd timing and jokes that I would never risk on client work.'
          }
        ],
        stack: ['React', 'Next.js', 'Framer Motion', 'Web Audio']
      },
      {
        id: 'zeeshan-plus',
        name: 'Zeeshan+',
        tag: 'Old portfolio',
        year: '2026',
        role: 'Designer and developer',
        status: 'Retired',
        summary: 'My first portfolio, styled like a streaming service.',
        brief: 'It asked who was watching, then changed itself for founders, recruiters or developers. I stopped because it looked like someone else’s brand and not like me.',
        built: ['A logo that draws itself', 'Four versions of the introduction', 'Project rows with a detail view'],
        decisions: [
          {
            title: 'Knowing when to stop',
            text: 'It was about half built when I let it go. This page is what replaced it.'
          }
        ],
        stack: ['Next.js 15', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
        links: [{ label: 'See the code', href: 'https://github.com/ZEESHAN3126/Portfolio' }]
      }
    ]
  }
]

export const allProjects = folders.flatMap(folder => folder.projects)
