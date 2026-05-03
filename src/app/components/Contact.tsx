'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const links = [
  { label: 'GitHub', handle: 'omar37-maker', href: 'https://github.com/omar37-maker' },
  { label: 'LinkedIn', handle: 'omar-saeed-025827227', href: 'https://linkedin.com/in/omar-saeed-025827227' },
  { label: 'Email', handle: 'omarsaeed524@gmail.com', href: 'mailto:omarsaeed524@gmail.com' },
  { label: 'Phone', handle: '+201019073758', href: 'tel:+201019073758' },
]

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <>
      <section id="contact" ref={ref} className="relative py-32 px-8 overflow-hidden">
        <div className="gold-line mb-16" />

        {/* Big background text */}
        <div style={{ position: 'absolute', bottom: '10%', right: '-5%', fontFamily: 'var(--font-display)', fontSize: 'clamp(100px, 20vw, 240px)', fontWeight: 300, color: 'rgba(201,168,76,0.03)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none', letterSpacing: '-0.04em' }}>
          HELLO
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="section-number mb-6">06 — CONTACT</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 300, lineHeight: 1.0, marginBottom: '2rem' }}>
              Let's work
              <br />
              <span style={{ background: 'linear-gradient(135deg, #E8C96A, #C9A84C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>together.</span>
            </h2>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(255,255,255,0.45)', maxWidth: '500px', margin: '0 auto 3rem', lineHeight: 1.8 }}>
              Open to full-time roles, freelance projects, and remote opportunities. 
              Based in Cairo — available worldwide.
            </p>

            <motion.a
              href="mailto:omarsaeed524@gmail.com"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '18px 48px', background: '#C9A84C', color: '#0A0A0A', fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500, textDecoration: 'none', marginBottom: '4rem', transition: 'all 0.3s' }}
              whileHover={{ scale: 1.02, backgroundColor: '#E8C96A' }}
              whileTap={{ scale: 0.98 }}
            >
              Say hello →
            </motion.a>

            {/* Social links */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  style={{ textDecoration: 'none', textAlign: 'center' }}
                  whileHover={{ y: -4 }}
                >
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.5)', textTransform: 'uppercase', marginBottom: '4px' }}>{link.label}</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.6)', transition: 'color 0.3s' }}
                    onMouseEnter={e => { (e.target as HTMLElement).style.color = '#C9A84C' }}
                    onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.6)' }}
                  >{link.handle}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(201,168,76,0.1)', padding: '2rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em' }}>
          © 2026 Omar Mohamed Saeed Ahmed
        </p>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.1em' }}>
          Built with Next.js · TypeScript · Framer Motion
        </p>
      </footer>
    </>
  )
}
