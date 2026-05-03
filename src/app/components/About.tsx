'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { value: '5+', label: 'Projects Shipped' },
  { value: '40%', label: 'Avg Performance Gain' },
  { value: '100+', label: 'Users Served' },
  { value: '2+', label: 'Years Building' },
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="relative py-32 px-8">
      <div className="gold-line mb-16" />
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="section-number mb-4">02 — ABOUT</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 300, lineHeight: 1.1, marginBottom: '2rem' }}>
            Detail-obsessed<br />
            <span style={{ background: 'linear-gradient(135deg, #E8C96A, #C9A84C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>builder.</span>
          </h2>
          <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '15px', lineHeight: 1.9, fontFamily: 'var(--font-body)' }} className="space-y-4">
            <p>
              I'm a Full-Stack Developer based in Cairo, Egypt with a Bachelor's in Computer Science from Arab Open University. I specialize in building responsive, scalable web applications with a strong focus on performance and clean architecture.
            </p>
            <p>
              My journey spans front-end mastery with React & Next.js to backend systems with Node.js and MongoDB — most recently shipping a full CRM platform at Whispyr Real Estate that reduced manual operations by 50%.
            </p>
            <p>
              I hold certifications from the Engineers Syndicate, Cisco (CCNA), and Route Academy. Always learning, always building.
            </p>
          </div>

          <div className="flex gap-6 mt-8">
            <a href="https://github.com/omar37-maker" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textDecoration: 'none', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,0.2)', paddingBottom: '2px', transition: 'color 0.3s' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = '#C9A84C' }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(201,168,76,0.7)' }}
            >
              GitHub ↗
            </a>
            <a href="https://linkedin.com/in/omar-saeed-025827227" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(201,168,76,0.7)', textDecoration: 'none', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,0.2)', paddingBottom: '2px', transition: 'color 0.3s' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = '#C9A84C' }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(201,168,76,0.7)' }}
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* Right: Stats */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              style={{ border: '1px solid rgba(201,168,76,0.12)', padding: '2rem', background: 'rgba(201,168,76,0.03)', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, width: '40px', height: '1px', background: '#C9A84C' }} />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '52px', fontWeight: 300, color: '#C9A84C', lineHeight: 1 }}>{stat.value}</p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginTop: '8px' }}>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
