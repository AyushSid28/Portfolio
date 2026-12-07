"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Download } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Determine active section based on scroll position
      const sections = document.querySelectorAll("section[id]")
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop
        const sectionHeight = (section as HTMLElement).offsetHeight
        const sectionId = section.getAttribute("id") || ""

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    // { name: "Timeline", href: "#timeline" },
    { name: "Projects", href: "#projects" },
    // { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-violet-500/20 py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="group">
          <div className="relative">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-fuchsia-500 font-mono tracking-tight">
              AyushSid.dev
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 group-hover:w-full transition-all duration-300"></div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === link.href.substring(1) ? "text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}
              {activeSection === link.href.substring(1) && (
                <motion.span
                  layoutId="activeSection"
                  className="absolute inset-0 rounded-md bg-violet-500/10 -z-10"
                  transition={{ type: "spring", duration: 0.6 }}
                />
              )}
            </Link>
          ))}

          <a
            href="/resume.pdf"
            download
            className="ml-3 inline-flex items-center rounded-md bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-2 text-sm text-white"
          >
            <Download className="mr-1.5 h-4 w-4" />
            CV
          </a>
          <a
            href="/resume-ai.pdf"
            download
            className="ml-2 inline-flex items-center rounded-md border border-fuchsia-500/60 px-3 py-2 text-sm text-fuchsia-200 hover:bg-fuchsia-500/10"
          >
            AI CV
          </a>

        </nav>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex items-center">
          <a href="/resume-ai.pdf" download className="mr-3 text-xs text-fuchsia-300">
            AI CV
          </a>

          <button
            className="text-gray-300 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/95 backdrop-blur-lg border-b border-violet-500/20"
          >
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-2">
                <a href="/resume.pdf" download className="py-2 px-4 text-violet-300" onClick={() => setIsOpen(false)}>
                  Backend CV
                </a>
                <a href="/resume-ai.pdf" download className="py-2 px-4 text-fuchsia-300" onClick={() => setIsOpen(false)}>
                  AI CV
                </a>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`py-2 px-4 rounded-md transition-colors ${
                      activeSection === link.href.substring(1)
                        ? "bg-violet-500/10 text-white"
                        : "text-gray-400 hover:text-white hover:bg-violet-500/5"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
