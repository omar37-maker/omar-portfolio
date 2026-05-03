'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillGroups = [
  {
    category: 'Front-End',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Framer Motion', level: 78 },
    ],
  },
  {
    category: 'Back-End',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 82 },
      { name: 'MongoDB', level: 78 },
      { name: 'MySQL', level: 72 },
      { name: 'REST APIs', level: 88 },
    ],
  },
  {
    category: 'Tools & Other',
    skills: [
      { name: 'Git / GitHub', level: 85 },
      { name: 'JWT / Auth', level: 80 },
      { name: 'Performance Opt.', level: 82 },
      { name: 'Responsive Design', level: 92 },
      { name: 'SCSS / CSS3', level: 88 },
    ],
  },
]

const certifications = [
  { name: 'Front-End Development', issuer: 'Engineers Syndicate', date: 'Sep 2025' },
  { name: 'Front-End Development', issuer: 'Route Academy', date: 'Sep 2025' },
  { name: 'IT Essentials', issuer: 'Cisco', date: 'Feb 2026' },
  { name: 'CCNA', issuer: 'Cisco', date: 'Feb 2026' },
  { name: 'Full-Stack Web Development', issuer: 'Whispyr AI', date: 'Apr 2026' },
]

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" ref={ref} className="relative py-32 px-8">
      <div className="gold-line mb-16" />
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-number mb-4">05 — SKILLS</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 300, lineHeight: 1.1 }}>
            My{' '}
            <span style={{ background: 'linear-gradient(135deg, #E8C96A, #C9A84C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>toolkit.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: gi * 0.15 }}
              style={{ border: '1px solid rgba(201,168,76,0.1)', padding: '2rem', background: 'rgba(201,168,76,0.02)' }}
            >
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.15em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: '1.5rem', opacity: 0.7 }}>{group.category}</p>
              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{skill.name}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(201,168,76,0.6)' }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: '2px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden', borderRadius: '1px' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.4 + gi * 0.1 + si * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
                        style={{ height: '100%', background: 'linear-gradient(90deg, #C9A84C, #E8C96A)', borderRadius: '1px' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.6)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Certifications</p>
          <div className="grid md:grid-cols-5 gap-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                style={{ padding: '1rem', border: '1px solid rgba(201,168,76,0.1)', background: 'rgba(201,168,76,0.03)' }}
              >
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px', lineHeight: 1.4 }}>{cert.name}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(201,168,76,0.55)', letterSpacing: '0.05em' }}>{cert.issuer}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.2)', marginTop: '4px' }}>{cert.date}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
