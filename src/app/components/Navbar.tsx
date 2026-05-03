'use client'
import { motion, useScroll, useTransform } from 'framer-motion'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1])
  const backdropBlur = useTransform(scrollYProgress, [0, 0.05], ['blur(0px)', 'blur(12px)'])

  return (
    <>
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-50 origin-left"
        style={{ scaleX: scrollYProgress, background: 'linear-gradient(90deg, #C9A84C, #E8C96A)' }}
      />

      <motion.nav
        style={{ opacity, backdropFilter: backdropBlur }}
        className="fixed top-0 left-0 right-0 z-40 px-8 py-4 flex items-center justify-between"
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 1.5 }}
      >
        <motion.div
          style={{ backgroundColor: 'rgba(10,10,10,0.7)', borderBottom: '1px solid rgba(201,168,76,0.1)' }}
          className="absolute inset-0 -z-10 rounded-b-sm"
        />

        <a href="#" className="font-display text-xl font-semibold text-gold-gradient" style={{ fontFamily: 'var(--font-display)', fontSize: '20px', background: 'linear-gradient(135deg, #E8C96A, #C9A84C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          OS.
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link">{link.label}</a>
            </li>
          ))}
        </ul>

        <a
          href="mailto:omarsaeed524@gmail.com"
          className="hidden md:flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase border"
          style={{ fontFamily: 'var(--font-mono)', borderColor: 'rgba(201,168,76,0.3)', color: '#C9A84C', transition: 'all 0.3s' }}
          onMouseEnter={e => { (e.target as HTMLElement).style.background = 'rgba(201,168,76,0.1)' }}
          onMouseLeave={e => { (e.target as HTMLElement).style.background = 'transparent' }}
        >
          Hire me
        </a>
      </motion.nav>
    </>
  )
}
