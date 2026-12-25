import type { SVGProps } from 'react'

type CoverProps = SVGProps<SVGSVGElement>

const cover = { viewBox: '0 0 100 139', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true } as const

// Limitless Productions: a camera lens over a strip of film
const CoverFilm = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#f8dccb' />
    <rect y='66' width='100' height='46' fill='#f3c7ae' />
    {Array.from({ length: 9 }, (_, index) => (
      <g key={index} fill='#fbe7da'>
        <rect x={3 + index * 11} y='69' width='6' height='4' rx='1' />
        <rect x={3 + index * 11} y='105' width='6' height='4' rx='1' />
      </g>
    ))}
    <circle cx='50' cy='89' r='26' fill='#fbe7da' />
    <circle cx='50' cy='89' r='18' fill='#ff9f80' />
    <circle cx='50' cy='89' r='9' fill='#e9765a' />
    <circle cx='44' cy='83' r='3' fill='#fbe7da' />
  </svg>
)

// Limitless Operations: an invoice with one line ticked off
const CoverLedger = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#d3e3d2' />
    <rect x='22' y='66' width='56' height='56' rx='3' fill='#f4f8ef' />
    {[76, 86, 96].map(y => (
      <g key={y}>
        <rect x='29' y={y} width='26' height='3' rx='1.5' fill='#a9c8b1' />
        <rect x='61' y={y} width='10' height='3' rx='1.5' fill='#8fb59a' />
      </g>
    ))}
    <circle cx='70' cy='113' r='11' fill='#ff9f80' />
    <path d='m65 113 4 4 7-8' fill='none' stroke='#f4f8ef' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
)

// Stylinger: a hanger on a rail
const CoverHanger = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#e2daf0' />
    <rect y='70' width='100' height='3' fill='#b4a6d8' />
    <path
      d='M50 82c0-4 6-4 6-9s-10-6-11 0M50 82v5l33 20c3 2 2 6-2 6H19c-4 0-5-4-2-6l33-20'
      fill='none'
      stroke='#8d7cc0'
      strokeWidth='4'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <circle cx='82' cy='90' r='5' fill='#ff9f80' />
  </svg>
)

// Orbelo: a loyalty card, one stamp away from the reward
const CoverStamps = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#d3e6f1' />
    <rect x='12' y='68' width='76' height='50' rx='6' fill='#edf5fa' />
    {Array.from({ length: 10 }, (_, index) => (
      <circle
        key={index}
        cx={23 + (index % 5) * 13.5}
        cy={83 + Math.floor(index / 5) * 20}
        r='5'
        fill={index === 9 ? '#ff9f80' : '#a3c8de'}
      />
    ))}
  </svg>
)

// Canweld: a steel portal frame with one bright weld
const CoverSteel = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#ece2c6' />
    <rect y='118' width='100' height='21' fill='#dccd9f' />
    <path d='M20 118V84l30-16 30 16v34M20 84h60M50 68v16M35 76v8M65 76v8' fill='none' stroke='#a8945a' strokeWidth='4' strokeLinejoin='round' />
    <circle cx='80' cy='84' r='9' fill='#f8efd6' />
    <circle cx='80' cy='84' r='5' fill='#ff9f80' />
  </svg>
)

export const COVER_ART = {
  film: CoverFilm,
  ledger: CoverLedger,
  hanger: CoverHanger,
  stamps: CoverStamps,
  steel: CoverSteel
}

export type CoverArt = keyof typeof COVER_ART
