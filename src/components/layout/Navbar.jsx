import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Brand from './Brand'
import NavItem from './NavItem'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { mainLinks, pageColumns } from '../../data/nav'
import { glide } from '../../motion'

function PageColumns() {
  return pageColumns.map((column, i) => (
    <div key={i} className="flex flex-col items-start justify-start gap-g7">
      {column.map((link, j) => (
        <NavItem key={j} {...link} />
      ))}
    </div>
  ))
}

function PagesDropdown() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const closing = useRef()
  const openedByHover = useRef(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const show = () => {
    clearTimeout(closing.current)
    openedByHover.current = !open
    setOpen(true)
  }
  // A short grace period, so slipping off the edge doesn't snap the menu shut.
  const hide = () => {
    closing.current = setTimeout(() => setOpen(false), 150)
  }
  // The hover that comes with a click has already opened the menu. That click shouldn't close it again.
  const toggle = () => {
    setOpen(openedByHover.current || !open)
    openedByHover.current = false
  }

  return (
    <div className="relative z-[900]" onMouseEnter={show} onMouseLeave={hide}>
      <div
        role="button"
        tabIndex={0}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
        className="flex cursor-pointer select-none items-center gap-[6px] whitespace-nowrap text-body-l text-dark"
      >
        <div>Pages</div>
        <motion.svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.4, ease: glide }}
        >
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="absolute left-[-300%] top-full min-w-full origin-top pt-10"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            // Solid almost at once, so the page's headline never shows through the links.
            transition={{ duration: 0.4, ease: glide, opacity: { duration: 0.12 } }}
          >
            <div className="grid grid-cols-[auto_auto_auto] gap-[50px] rounded-rc bg-lavender p-10">
              <PageColumns />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}

function MenuButton({ open, onClick }) {
  const line = 'h-[3px] bg-primary'
  const slide = { duration: 0.5, ease: glide }
  return (
    <div className="hidden tab:block">
      <button
        type="button"
        aria-label="menu"
        aria-expanded={open}
        onClick={onClick}
        className="flex cursor-pointer items-center justify-center bg-transparent p-0"
      >
        <div className="flex w-[22px] flex-col gap-1 overflow-hidden">
          <motion.div className="flex w-full justify-end" animate={{ x: open ? '100%' : '0%' }} transition={slide}>
            <div className={`${line} w-[68%]`} />
          </motion.div>
          <div className={`${line} w-full`} />
          <motion.div className="flex w-full justify-end" animate={{ x: open ? '-100%' : '0%' }} transition={slide}>
            <div className={`${line} w-[68%]`} />
          </motion.div>
        </div>
      </button>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <Reveal variant="drop" role="banner" className="absolute inset-x-0 top-0 z-[1000] pt-5 mob:pt-[14px]">
      <div className="container-l">
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-g12">
            <Brand />
            <nav className="relative tab:hidden">
              <div className="flex items-center justify-center gap-g9">
                {mainLinks.map((link) => (
                  <NavItem key={link.to} {...link} />
                ))}
                <PagesDropdown />
              </div>
            </nav>
          </div>
          <div>
            <Button to="/contact" wrapClassName="tab:hidden">
              Start Free Trial
            </Button>
            <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="absolute inset-x-0 top-full hidden overflow-hidden tab:block"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.5, ease: glide }}
          >
            <div className="mx-[15px] mt-5 flex justify-between gap-g12 rounded-rc bg-lavender p-10 mob:gap-g9 mob:px-[15px] mob:py-[30px] xs:grid xs:grid-cols-2 xs:gap-x-0 xs:gap-y-[30px] xs:p-5">
              <PageColumns />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </Reveal>
  )
}
