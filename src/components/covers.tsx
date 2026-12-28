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

// MSHRIY Group: a building with one system switched on
const CoverBuilding = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#cfe5e1' />
    <rect y='120' width='100' height='19' fill='#b5d5cf' />
    <rect x='16' y='88' width='24' height='32' fill='#a3cac3' />
    <rect x='40' y='68' width='42' height='52' fill='#f0f8f5' />
    {Array.from({ length: 9 }, (_, index) => (
      <rect
        key={index}
        x={46 + (index % 3) * 11}
        y={75 + Math.floor(index / 3) * 14}
        width='8'
        height='8'
        rx='1'
        fill={index === 4 ? '#ff9f80' : '#86b8af'}
      />
    ))}
    <path d='M22 96h12M22 104h12M22 112h12' stroke='#f0f8f5' strokeWidth='3' strokeLinecap='round' />
  </svg>
)

// BizCivitas: people around a shared centre
const CoverNetwork = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#f3dfe3' />
    <g transform='translate(0 -13)'>
      <path d='M50 95 22 76M50 95l28-19M50 95 18 108M50 95l32 13M50 95v29M22 76h56M18 108l32 16 32-16' fill='none' stroke='#d3a3ae' strokeWidth='2.6' />
      {[[22, 76], [78, 76], [18, 108], [82, 108], [50, 124]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r='6' fill='#fbf1f3' stroke='#c18997' strokeWidth='3' />
      ))}
      <circle cx='50' cy='95' r='10' fill='#ff9f80' />
    </g>
  </svg>
)

// Care Group: a lens implant with its two curved arms
const CoverLens = (props: CoverProps) => (
  <svg {...cover} {...props}>
    <rect width='100' height='139' fill='#d9e0f2' />
    <g transform='translate(0 -7)'>
      <path d='M30 88c-2-18 24-26 44-16M70 100c2 18-24 26-44 16' fill='none' stroke='#8ea2d2' strokeWidth='5' strokeLinecap='round' />
      <circle cx='50' cy='94' r='21' fill='#f2f5fc' stroke='#8ea2d2' strokeWidth='3' />
      <circle cx='50' cy='94' r='12' fill='#c3cfea' />
      <circle cx='50' cy='94' r='5' fill='#ff9f80' />
    </g>
  </svg>
)

export const COVER_ART = {
  film: CoverFilm,
  ledger: CoverLedger,
  hanger: CoverHanger,
  stamps: CoverStamps,
  steel: CoverSteel,
  building: CoverBuilding,
  network: CoverNetwork,
  lens: CoverLens
}

export type CoverArt = keyof typeof COVER_ART
