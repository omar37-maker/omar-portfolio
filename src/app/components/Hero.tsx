'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const roles = ['Front-End Developer', 'Full-Stack Engineer', 'Next.js Specialist', 'React Developer']

function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <span style={{ color: '#C9A84C', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const y = useTransform(scrollYProgress, [0, 1], [0, -150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
  }
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } }
  }

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Geometric background */}
      <div className="absolute inset-0 z-0">
        {/* Large decorative circle */}
        <motion.div
          className="absolute rounded-full border"
          style={{ width: 600, height: 600, top: '50%', left: '50%', x: '-50%', y: '-50%', borderColor: 'rgba(201,168,76,0.06)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute rounded-full border"
          style={{ width: 900, height: 900, top: '50%', left: '50%', x: '-50%', y: '-50%', borderColor: 'rgba(201,168,76,0.04)' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        />
        {/* Grid dots */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#C9A84C" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        {/* Glow blobs */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto px-8 text-center">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Cairo badge */}
          <motion.div variants={item} className="flex items-center justify-center gap-2 mb-8">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.7)', border: '1px solid rgba(201,168,76,0.2)', padding: '6px 14px', borderRadius: '2px' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#C9A84C', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              CAIRO, EGYPT · OPEN TO REMOTE
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 8vw, 110px)', fontWeight: 300, lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}
          >
            <span style={{ display: 'block', color: 'rgba(255,255,255,0.15)', fontSize: '0.55em', fontFamily: 'var(--font-mono)', letterSpacing: '0.3em', fontWeight: 400, marginBottom: '0.5rem' }}>01 — PORTFOLIO</span>
            Omar
            <br />
            <span style={{ background: 'linear-gradient(135deg, #E8C96A 0%, #C9A84C 50%, #8B6914 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Mohamed.
            </span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            variants={item}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 36px)', fontWeight: 300, marginBottom: '2rem', minHeight: '50px' }}
          >
            <TypewriterRole />
          </motion.div>

          {/* Summary */}
          <motion.p
            variants={item}
            style={{ maxWidth: '600px', margin: '0 auto 3rem', fontSize: '15px', lineHeight: '1.8', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)' }}
          >
            Building scalable, high-performance web applications with Next.js & TypeScript.
            Passionate about clean code, optimized APIs, and exceptional user experiences.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={item} className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="#projects"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: '#C9A84C', color: '#0A0A0A', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500, transition: 'all 0.3s', textDecoration: 'none' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.background = '#E8C96A' }}
              onMouseLeave={e => { (e.target as HTMLElement).style.background = '#C9A84C' }}
            >
              View work ↓
            </a>
            <a
              href="mailto:omarsaeed524@gmail.com"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'all 0.3s', textDecoration: 'none' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = '#C9A84C' }}
              onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'rgba(201,168,76,0.3)' }}
            >
              Get in touch →
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={item}
            className="flex flex-col items-center gap-2 mt-16"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.2)' }}>SCROLL</span>
            <div style={{ width: 1, height: 40, background: 'linear-gradient(180deg, rgba(201,168,76,0.4), transparent)' }} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
