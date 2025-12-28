"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Terminal, Shield, User, MessageSquare, Target } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "INIT", href: "#top", icon: Terminal },
    { name: "ARSENAL", href: "#arsenal", icon: Shield },
    { name: "INTEL", href: "#intel", icon: User },
    { name: "MISSIONS", href: "#missions", icon: MessageSquare },
    { name: "SURVEILLANCE", href: "#surveillance", icon: Target },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled ? "bg-black/80 backdrop-blur-md border-b border-primary/30 py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
              <span className="font-bold">M</span>
            </div>
            <span className="font-mono text-sm tracking-tighter text-glow hidden sm:block">MANSUR_NISHONBOYEV</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="font-mono text-[10px] tracking-[0.2em] text-primary/60 hover:text-primary transition-colors flex items-center gap-2"
              >
                <link.icon size={12} />
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-1.5 border border-primary text-primary text-[10px] tracking-widest hover:bg-primary hover:text-black transition-all border-glow"
            >
              ESTABLISH_CONNECTION
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-primary p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-center gap-8 p-6 pt-20"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-mono text-primary flex items-center gap-4"
              >
                <link.icon size={24} />
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 px-8 py-3 border border-primary text-primary font-mono tracking-widest hover:bg-primary hover:text-black transition-all"
            >
              ESTABLISH_CONNECTION
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
