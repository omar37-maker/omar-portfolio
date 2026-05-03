'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
  {
    period: 'Jan 2026 — Mar 2026',
    role: 'Full-Stack Developer',
    company: 'Whispyr Real Estate',
    type: 'Professional',
    bullets: [
      'Developed and maintained a full-stack CRM for real estate operations — clients, properties & sales',
      'Built RESTful APIs and handled database architecture using MongoDB & Express.js',
      'Delivered a scalable system managing client and property data for 100+ records',
      'Implemented authentication & authorization for multi-role user access',
    ],
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Express.js', 'React.js'],
  },
  {
    period: '2024 — 2025',
    role: 'Front-End Developer',
    company: 'Route Academy',
    type: 'Training',
    bullets: [
      'Optimized API response time by 30-40% through query optimization and caching strategies',
      'Automated data processing pipelines, reducing manual handling by 50%',
      'Integrated RESTful APIs with Axios, improving response time by 35%',
      'Restructured API endpoints using Node.js/Express for handling 100+ records',
    ],
    tags: ['React.js', 'TypeScript', 'Axios', 'Node.js', 'Express.js'],
  },
  {
    period: '2024 — 2025',
    role: 'Back-End Developer',
    company: 'Route Academy',
    type: 'Training',
    bullets: [
      'Developed and maintained scalable backend services using Node.js and Express.js',
      'Designed RESTful APIs supporting front-end applications with efficient data flow',
      'Built and managed databases using MongoDB & MySQL with schema design and query optimization',
      'Implemented JWT / Session-based authentication to secure application endpoints',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JWT'],
  },
]

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" ref={ref} className="relative py-32 px-8">
      <div className="gold-line mb-16" />
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-number mb-4">03 — EXPERIENCE</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 300, lineHeight: 1.1 }}>
            Where I've{' '}
            <span style={{ background: 'linear-gradient(135deg, #E8C96A, #C9A84C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>built.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: '0', top: 0, bottom: 0, width: '1px', background: 'linear-gradient(180deg, #C9A84C, rgba(201,168,76,0.1))' }} />

          <div className="space-y-0">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="relative pl-12 pb-16"
              >
                {/* Timeline dot */}
                <div style={{ position: 'absolute', left: '-5px', top: '8px', width: '11px', height: '11px', border: '1px solid #C9A84C', background: '#0A0A0A', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', left: '0', top: '12px', height: '1px', width: '30px', background: 'rgba(201,168,76,0.3)' }} />

                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: 'rgba(201,168,76,0.6)', textTransform: 'uppercase', marginBottom: '6px' }}>{exp.period}</p>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>{exp.role}</h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.45)' }}>{exp.company}</p>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.12em', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.25)', padding: '4px 10px', textTransform: 'uppercase' }}>{exp.type}</span>
                </div>

                <ul style={{ marginBottom: '1rem', paddingLeft: '1rem' }} className="space-y-2">
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, position: 'relative' }}>
                      <span style={{ position: 'absolute', left: '-1rem', color: '#C9A84C', opacity: 0.5 }}>—</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {exp.tags.map(tag => (
                    <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', padding: '3px 10px', background: 'rgba(201,168,76,0.07)', border: '1px solid rgba(201,168,76,0.15)', color: 'rgba(201,168,76,0.7)', letterSpacing: '0.05em' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
