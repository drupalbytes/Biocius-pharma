import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ChevronRight,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import { client, urlFor } from '../sanity'

const HEADER_QUERY = `*[_type == "header"][0]{
  topBar {
    showTopBar,
    badgeText,
    phone,
    ctaLabel,
    ctaLink
  },
  bottomBar {
    logo,
    navItems[] {
      _key,
      label,
      href
    },
    ctaButton {
      label,
      href
    }
  }
}`

export default function Header({ onNavigate }) {
  const location = useLocation()
  const [headerData, setHeaderData] = useState(null)
  const [isOpen, setIsOpen] = useState(false)

  const currentPath = location.pathname.replace(/\/+$/, '') || '/'

  const checkIsActive = (href = '/') => {
    const cleanHref = href.split('?')[0].replace(/\/+$/, '') || '/'
    if (cleanHref === '/') return false
    return currentPath === cleanHref || currentPath.startsWith(`${cleanHref}/`)
  }

  // Fetch header data from Sanity
  useEffect(() => {
    client
      .fetch(HEADER_QUERY)
      .then((res) => setHeaderData(res))
      .catch((err) => console.error('Header fetch error:', err))
  }, [])

  // Jab mobile drawer open ho to background page scroll lock kar dein
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!headerData) return null

  const { topBar, bottomBar } = headerData

  const handleLinkClick = (e, href) => {
    setIsOpen(false)
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href || '/')
    }
  }

  const renderLogo = () =>
    bottomBar?.logo ? (
      <img
        src={urlFor(bottomBar.logo).width(240).url()}
        alt={bottomBar.logo.alt || 'Biocius Pharma Logo'}
        className="h-9 w-auto object-contain sm:h-10 transition-transform duration-300 group-hover:scale-105"
      />
    ) : (
      <div className="flex items-center gap-2.5">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#0B2244] bg-white text-lg font-bold text-[#0B2244] sm:h-10 sm:w-10 sm:text-xl">
          B
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-600" />
        </div>
        <div className="leading-none">
          <span className="block text-base font-extrabold tracking-tight text-[#0B2244] sm:text-lg">
            BIOCIUS<sup className="text-[10px] text-rose-600">®</sup>
          </span>
          <span className="block text-[8px] font-semibold tracking-[0.14em] text-[#007F78] sm:text-[9px]">
            TO MAKE A HEALTHY LIFE
          </span>
        </div>
      </div>
    )

  return (
    <>
      {/* 1. TOP UTILITY BAR */}
      {topBar?.showTopBar !== false && (
        <div className="bg-gradient-to-r from-[#062044] via-[#0B3C6D] to-[#007F78] text-white text-xs sm:text-sm">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
            <div className="flex flex-wrap items-center gap-3 sm:gap-6">
              {topBar?.badgeText && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-medium backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                  {topBar.badgeText}
                </span>
              )}

              {topBar?.phone && (
                <a
                  href={`tel:${topBar.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-medium text-white/95 transition hover:text-cyan-200 whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5 text-cyan-200 shrink-0" />
                  {topBar.phone}
                </a>
              )}
            </div>

            {topBar?.ctaLabel && (
              <a
                href={topBar.ctaLink || '/pcd-distribution'}
                onClick={(e) => handleLinkClick(e, topBar.ctaLink || '/pcd-distribution')}
                className="hidden md:inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-cyan-200 whitespace-nowrap"
              >
                {topBar.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* 2. MAIN STICKY NAVBAR */}
      {bottomBar && (
        <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-sm">
          <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6 sm:py-3.5">
            <div className="flex items-center justify-between gap-4">
              {/* Logo */}
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="flex shrink-0 items-center group"
              >
                {renderLogo()}
              </a>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-8">
                {bottomBar.navItems?.map((link, index) => {
                  const isActive = checkIsActive(link.href)
                  return (
                    <a
                      key={link._key || index}
                      href={link.href || '/'}
                      onClick={(e) => handleLinkClick(e, link.href || '/')}
                      className={`group relative whitespace-nowrap py-2 text-[14.5px] font-semibold tracking-tight transition-colors duration-200 ${
                        isActive
                          ? 'text-[#007F78]'
                          : 'text-[#0B2244] hover:text-[#007F78]'
                      }`}
                    >
                      {link.label}
                      {/* Smooth animated underline */}
                      <span
                        className={`absolute bottom-0 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#0B3C6D] to-[#007F78] transition-transform duration-300 ease-out origin-center ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  )
                })}
              </nav>

              {/* Desktop CTA Button */}
              {bottomBar.ctaButton?.label && (
                <a
                  href={bottomBar.ctaButton.href || '/contact'}
                  onClick={(e) =>
                    handleLinkClick(e, bottomBar.ctaButton.href || '/contact')
                  }
                  className="hidden lg:inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#0B2244] via-[#0B4A6E] to-[#007F78] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-[0.98]"
                >
                  {bottomBar.ctaButton.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100/80 text-[#0B2244] hover:bg-sky-50 hover:text-[#007F78] active:scale-95 transition-all"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Mobile Backdrop Overlay */}
          <div
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            className={`fixed inset-0 z-50 bg-[#062044]/60 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
              isOpen
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
            }`}
          />

          {/* Left-Side Slide-In Drawer */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className={`fixed top-0 left-0 z-50 flex h-full w-[82%] max-w-xs flex-col justify-between bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
              isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-r from-[#062044] to-[#0B3C6D] p-4 text-white">
              <div className="flex items-center gap-3 min-w-0">
                {bottomBar?.logo ? (
                  <div className="rounded-xl bg-white p-1.5 shrink-0">
                    <img
                      src={urlFor(bottomBar.logo).width(160).url()}
                      alt={bottomBar.logo.alt || 'Biocius Pharma Logo'}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                ) : (
                  <span className="text-base font-extrabold tracking-tight">
                    BIOCIUS<sup className="text-[10px] text-rose-400">®</sup>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="shrink-0 rounded-lg bg-white/10 p-2 text-white hover:bg-white/20 active:scale-90 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Links with Staggered Animation */}
            <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-3 py-4">
              {bottomBar.navItems?.map((link, index) => {
                const isActive = checkIsActive(link.href)
                return (
                  <a
                    key={link._key || index}
                    href={link.href || '/'}
                    onClick={(e) => handleLinkClick(e, link.href || '/')}
                    style={{
                      transitionDelay: isOpen ? `${index * 45}ms` : '0ms',
                    }}
                    className={`group flex items-center justify-between rounded-xl px-4 py-3 font-semibold transition-all duration-300 ${
                      isOpen
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-4'
                    } ${
                      isActive
                        ? 'border-l-4 border-[#007F78] bg-sky-50 text-[#0B3C6D]'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-[#0B3C6D]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-[#007F78]" />
                  </a>
                )
              })}
            </nav>

            {/* Drawer Footer (Phone + CTA) */}
            {(topBar?.phone || bottomBar.ctaButton?.label) && (
              <div className="border-t border-slate-100 bg-slate-50/80 p-4">
                {topBar?.phone && (
                  <a
                    href={`tel:${topBar.phone.replace(/\s+/g, '')}`}
                    className="mb-3 flex items-center gap-2 px-1 text-xs font-medium text-slate-600 hover:text-[#0B2244]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#007F78]" />
                    {topBar.phone}
                  </a>
                )}

                {bottomBar.ctaButton?.label && (
                  <a
                    href={bottomBar.ctaButton.href || '/contact'}
                    onClick={(e) =>
                      handleLinkClick(e, bottomBar.ctaButton.href || '/contact')
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B2244] via-[#0B4A6E] to-[#007F78] px-4 py-3 text-sm font-semibold text-white shadow-md active:scale-[0.98] transition-all"
                  >
                    {bottomBar.ctaButton.label}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </aside>
        </header>
      )}
    </>
  )
}