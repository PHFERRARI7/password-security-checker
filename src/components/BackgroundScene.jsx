import { motion, useReducedMotion } from 'framer-motion'

const VP = { x: 720, y: 355 }

const CIRCUITS = [
  { id: 'c0', x2: 60,   y2: 130,  mx: 340, my: 240 },
  { id: 'c1', x2: 0,    y2: 405,  mx: 230, my: 405 },
  { id: 'c2', x2: 60,   y2: 680,  mx: 340, my: 570 },
  { id: 'c3', x2: 480,  y2: 810,  mx: 540, my: 650 },
  { id: 'c4', x2: 960,  y2: 810,  mx: 900, my: 650 },
  { id: 'c5', x2: 1380, y2: 680,  mx: 1100, my: 570 },
  { id: 'c6', x2: 1440, y2: 405,  mx: 1210, my: 405 },
  { id: 'c7', x2: 1380, y2: 130,  mx: 1100, my: 240 },
]

const PARTICLES = [
  { x: 140, y: 210, d: 0 },    { x: 290, y: 640, d: 0.7 },
  { x: 460, y: 140, d: 1.3 },  { x: 610, y: 730, d: 0.4 },
  { x: 210, y: 460, d: 1.8 },  { x: 910, y: 160, d: 0.9 },
  { x: 1060, y: 710, d: 0.2 }, { x: 1210, y: 210, d: 1.5 },
  { x: 1310, y: 510, d: 0.6 }, { x: 390,  y: 410, d: 2.1 },
  { x: 1110, y: 390, d: 1.1 }, { x: 710,  y: 720, d: 0.3 },
]

function RackUnit({ x, y, w, h }) {
  const bays = Math.floor(h / 20)
  return (
    <g opacity={0.85}>
      <rect x={x} y={y} width={w} height={h} fill="#060e1c" rx={2} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#0c2040" strokeWidth={1} rx={2} />
      {Array.from({ length: bays }, (_, i) => (
        <line key={i} x1={x + 6} y1={y + i * 20 + 14} x2={x + w - 4} y2={y + i * 20 + 14}
          stroke="#0b1e38" strokeWidth={0.6} />
      ))}
      {Array.from({ length: Math.min(bays, 14) }, (_, i) => (
        <circle key={i} cx={x + 5} cy={y + i * 20 + 9} r={2}
          fill={i % 5 === 0 ? '#00d4ff' : i % 3 === 0 ? '#38a169' : '#004d8a'}
          opacity={0.65} />
      ))}
    </g>
  )
}

export default function BackgroundScene() {
  const reducedMotion = useReducedMotion()

  const PX = VP.x
  const PY = VP.y

  return (
    <svg
      viewBox="0 0 1440 810"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: -1 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020a16" />
          <stop offset="100%" stopColor="#050f1e" />
        </linearGradient>
        <radialGradient id="center-halo" cx="50%" cy="44%" r="38%">
          <stop offset="0%" stopColor="#0088cc" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0088cc" stopOpacity="0" />
        </radialGradient>
        <filter id="glow-lg" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="20" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-sm" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect width="1440" height="810" fill="url(#bg)" />
      <rect width="1440" height="810" fill="url(#center-halo)" />

      {/* Corridor perspective */}
      <g stroke="#081828" strokeWidth="1" opacity="0.8">
        <line x1="0"    y1="810" x2={PX} y2={PY} />
        <line x1="360"  y1="810" x2={PX} y2={PY} />
        <line x1="720"  y1="810" x2={PX} y2={PY} />
        <line x1="1080" y1="810" x2={PX} y2={PY} />
        <line x1="1440" y1="810" x2={PX} y2={PY} />
        <line x1="0"    y1="0"   x2={PX} y2={PY} />
        <line x1="480"  y1="0"   x2={PX} y2={PY} />
        <line x1="720"  y1="0"   x2={PX} y2={PY} />
        <line x1="960"  y1="0"   x2={PX} y2={PY} />
        <line x1="1440" y1="0"   x2={PX} y2={PY} />
        {/* Depth cross-bands */}
        {[[80, 760], [200, 680], [340, 600], [470, 520]].map(([l, r], i) => (
          <line key={i} x1={l} y1={580 + i * 58} x2={r} y2={580 + i * 58} />
        ))}
        {[[200, 1240], [340, 1100], [470, 960]].map(([l, r], i) => (
          <line key={i} x1={l} y1={140 + i * 75} x2={r} y2={140 + i * 75} />
        ))}
      </g>

      {/* Server racks — left */}
      <RackUnit x={0}   y={50}  w={62} h={710} />
      <RackUnit x={64}  y={100} w={52} h={610} />
      <RackUnit x={118} y={150} w={44} h={510} />
      <RackUnit x={164} y={200} w={36} h={410} />

      {/* Server racks — right */}
      <RackUnit x={1378} y={50}  w={62} h={710} />
      <RackUnit x={1324} y={100} w={52} h={610} />
      <RackUnit x={1278} y={150} w={44} h={510} />
      <RackUnit x={1240} y={200} w={36} h={410} />

      {/* Circuit lines + static nodes */}
      {CIRCUITS.map(c => (
        <g key={c.id}>
          <line x1={PX} y1={PY + 30} x2={c.x2} y2={c.y2}
            stroke="#0099cc" strokeWidth={0.9} opacity={0.22} />
          <circle cx={c.mx} cy={c.my} r={3} fill="#00aaff" opacity={0.45} filter="url(#glow-sm)" />
          <circle cx={c.x2} cy={c.y2} r={4} fill="#00aaff" opacity={0.35} filter="url(#glow-sm)" />
        </g>
      ))}

      {/* Animated data-flow dots */}
      {!reducedMotion && CIRCUITS.map((c, i) => (
        <motion.circle key={c.id} r={2.5} fill="#00d4ff" filter="url(#glow-sm)"
          animate={{
            cx: [PX, c.mx, c.x2],
            cy: [PY + 30, c.my, c.y2],
            opacity: [0, 1, 1, 0],
          }}
          transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.4, ease: 'linear' }}
        />
      ))}

      {/* Padlock glow layer */}
      <motion.g
        filter="url(#glow-lg)"
        animate={reducedMotion ? {} : { opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      >
        <path
          d={`M ${PX-28} ${PY+22} L ${PX-28} ${PY-18} A 28 32 0 0 1 ${PX+28} ${PY-18} L ${PX+28} ${PY+22}`}
          stroke="#0099dd" strokeWidth={10} fill="none" strokeLinecap="round"
        />
        <rect x={PX-52} y={PY+20} width={104} height={74} rx={11}
          fill="#003a65" stroke="#0099dd" strokeWidth={2.5} />
        <circle cx={PX} cy={PY+48} r={12} fill="#0099dd" />
        <rect x={PX-5} y={PY+57} width={10} height={17} rx={3} fill="#0099dd" />
      </motion.g>

      {/* Padlock crisp layer */}
      <g>
        <path
          d={`M ${PX-28} ${PY+22} L ${PX-28} ${PY-18} A 28 32 0 0 1 ${PX+28} ${PY-18} L ${PX+28} ${PY+22}`}
          stroke="#55ccff" strokeWidth={4} fill="none" strokeLinecap="round"
        />
        <rect x={PX-52} y={PY+20} width={104} height={74} rx={11}
          fill="#002d50" stroke="#55ccff" strokeWidth={1.5} />
        <circle cx={PX} cy={PY+48} r={12} fill="#007ab8" />
        <rect x={PX-5} y={PY+57} width={10} height={17} rx={3} fill="#00111e" />
      </g>

      {/* Floating particles */}
      {!reducedMotion && PARTICLES.map((p, i) => (
        <motion.circle key={i} cx={p.x} cy={p.y} r={1.5} fill="#0099cc"
          animate={{ cy: [p.y - 9, p.y + 9], opacity: [0.12, 0.45, 0.12] }}
          transition={{
            duration: 3.5 + p.d * 0.7,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: p.d,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  )
}
