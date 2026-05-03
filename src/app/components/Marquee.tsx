'use client'
import { motion } from 'framer-motion'

const items = ['Next.js', '·', 'TypeScript', '·', 'React.js', '·', 'Node.js', '·', 'MongoDB', '·', 'Tailwind CSS', '·', 'Express.js', '·', 'Framer Motion', '·', 'REST APIs', '·', 'JWT Auth', '·', 'CCNA', '·']

export default function Marquee() {
  return (
    <div style={{ overflow: 'hidden', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)', padding: '14px 0', background: 'rgba(201,168,76,0.02)' }}>
      <motion.div
        style={{ display: 'flex', gap: '2rem', width: 'max-content' }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', color: item === '·' ? 'rgba(201,168,76,0.3)' : 'rgba(255,255,255,0.3)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
