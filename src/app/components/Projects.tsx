'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const projects = [
  {
    number: '01',
    title: 'FreshCart',
    subtitle: 'E-Commerce Platform',
    description: 'Scalable e-commerce application with ~40% faster page loads. Reduced API response time from ~800ms to ~300ms through query optimization and caching. Increased checkout completion rate by ~25%.',
    tags: ['Next.js', 'TypeScript', 'REST APIs', 'Caching'],
    metrics: [{ label: 'Faster pages', value: '~40%' }, { label: 'API speed', value: '300ms' }, { label: 'More checkouts', value: '+25%' }],
    href: '#',
    featured: true,
  },
  {
    number: '02',
    title: 'Whispyr CRM',
    subtitle: 'Real Estate Management System',
    description: 'Full-stack CRM for a real estate company. Manages clients, properties, and sales operations with role-based authentication, interactive dashboards, and full CRUD pipeline.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Next.js', 'JWT'],
    metrics: [{ label: 'Manual work', value: '-50%' }, { label: 'API time', value: '-35%' }, { label: 'Users', value: '100+' }],
    href: 'https://crm-project-g1c6.vercel.app/',
    featured: true,
  },
  {
    number: '03',
    title: 'Portfolio',
    subtitle: 'Personal Website',
    description: 'Personal portfolio showcasing projects and technical skills. Features smooth animations, interactive elements, and full responsiveness with a focus on performance and aesthetics.',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    metrics: [],
    href: 'https://portfolio-l1li1fgii-omarsaeeds-projects-2e7405c6.vercel.app/',
    featured: false,
  },
  {
    number: '04',
    title: 'Recipe App',
    subtitle: 'Dynamic Food Application',
    description: 'Dynamic recipe app with search functionality, API integration, and dynamic rendering. Built with reusable React components and a clean responsive UI.',
    tags: ['React.js', 'Fetch API', 'Responsive Design'],
    metrics: [],
    href: 'https://omar37-maker.github.io/Recipe/',
    featured: false,
  },
  {
    number: '05',
    title: 'SmartHome',
    subtitle: 'Graduation Project',
    description: 'Smart Home automation system — Graduation Project graded Excellent. Developed using Arduino / C for hardware-software integration and IoT communication.',
    tags: ['Arduino', 'C Language', 'IoT', 'Hardware'],
    metrics: [{ label: 'Grade', value: 'Excellent' }],
    href: '#',
    featured: false,
  },
]

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="projects" ref={ref} className="relative py-32 px-8">
      <div className="gold-line mb-16" />
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-number mb-4">04 — PROJECTS</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 300, lineHeight: 1.1 }}>
            Things I've{' '}
            <span style={{ background: 'linear-gradient(135deg, #E8C96A, #C9A84C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>shipped.</span>
          </h2>
        </motion.div>

        {/* Featured projects */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {projects.filter(p => p.featured).map((project, i) => (
            <motion.a
              key={project.number}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'block', textDecoration: 'none', padding: '2rem',
                border: '1px solid',
                borderColor: hovered === i ? 'rgba(201,168,76,0.4)' : 'rgba(201,168,76,0.12)',
                background: hovered === i ? 'rgba(201,168,76,0.04)' : 'rgba(201,168,76,0.02)',
                transition: 'all 0.35s ease', position: 'relative', overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: hovered === i ? 'linear-gradient(90deg, #C9A84C, #E8C96A, #C9A84C)' : 'transparent', transition: 'all 0.4s' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(201,168,76,0.5)', letterSpacing: '0.1em' }}>{project.number}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Featured</span>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" style={{ opacity: hovered === i ? 0.8 : 0.2, transform: hovered === i ? 'translate(2px,-2px)' : 'translate(0,0)', transition: 'all 0.3s' }}>
                    <path d="M1 12L12 1M12 1H5M12 1V8" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>{project.title}</h3>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(201,168,76,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>{project.subtitle}</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{project.description}</p>
              {project.metrics.length > 0 && (
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(201,168,76,0.1)' }}>
                  {project.metrics.map(m => (
                    <div key={m.label}>
                      <p style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: '#C9A84C', fontWeight: 300 }}>{m.value}</p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{m.label}</p>
                    </div>
                  ))}
                </div>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '2px 8px', background: 'rgba(201,168,76,0.07)', border: '1px solid rgba(201,168,76,0.15)', color: 'rgba(201,168,76,0.7)' }}>{tag}</span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Other projects */}
        <div className="grid md:grid-cols-3 gap-4">
          {projects.filter(p => !p.featured).map((project, i) => (
            <motion.a
              key={project.number}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              onMouseEnter={() => setHovered(10 + i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'block', textDecoration: 'none', padding: '1.5rem',
                border: '1px solid',
                borderColor: hovered === 10 + i ? 'rgba(201,168,76,0.35)' : 'rgba(201,168,76,0.1)',
                background: hovered === 10 + i ? 'rgba(201,168,76,0.04)' : 'transparent',
                transition: 'all 0.3s ease',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(201,168,76,0.4)', letterSpacing: '0.1em', display: 'block', marginBottom: '0.75rem' }}>{project.number}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>{project.title}</h3>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(201,168,76,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{project.subtitle}</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, marginBottom: '1rem' }}>{project.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '2px 7px', background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.12)', color: 'rgba(201,168,76,0.6)' }}>{tag}</span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
