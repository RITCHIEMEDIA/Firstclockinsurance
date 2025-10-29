"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronRight } from "lucide-react"
import { FirstClockLogo } from "./logo"
import gsap from "gsap"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      gsap.to(".mobile-nav", {
        duration: 0.3,
        opacity: 1,
        y: 0,
        ease: "power2.out",
      })
    }
  }, [isOpen])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={`bg-primary text-primary-foreground sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg" : "shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-300 group">
            <div className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300">
              <FirstClockLogo />
            </div>
            <span className="font-bold text-xl hidden sm:inline text-white">FirstClock</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-1 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 relative group ${
                    isActive ? "text-accent font-semibold" : "text-primary-foreground hover:text-accent"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1 left-4 right-4 h-0.5 bg-accent transition-all duration-300 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA Button */}
          <Link
            href="/contact"
            className="hidden md:flex items-center gap-2 bg-accent text-primary px-6 py-2 rounded-lg hover:bg-accent/90 transition-all duration-300 font-semibold hover:gap-3"
          >
            Get Started
            <ChevronRight size={18} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} className="text-accent" /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="mobile-nav md:hidden pb-6 flex flex-col gap-2 opacity-0 -translate-y-2">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? "bg-accent/20 text-accent font-semibold border-l-4 border-accent"
                      : "hover:bg-primary-foreground/10 text-primary-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                  style={{
                    animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <span>{link.label}</span>
                  {isActive && <ChevronRight size={18} className="text-accent" />}
                </Link>
              )
            })}
            <Link
              href="/contact"
              className="mt-4 px-4 py-3 bg-accent text-primary rounded-lg hover:bg-accent/90 transition-all duration-300 font-semibold text-center"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </nav>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </header>
  )
}
