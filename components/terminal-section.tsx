"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface TerminalSectionProps {
  title: string
  children: React.ReactNode
  delay?: number
}

export function TerminalSection({ title, children, delay = 0 }: TerminalSectionProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), delay * 1000)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="mb-8 border border-primary/30 bg-black/60 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-primary/30 bg-primary/10 px-4 py-1">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500/50" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
          <div className="h-3 w-3 rounded-full bg-green-500/50" />
          <span className="ml-2 text-xs font-mono uppercase tracking-widest text-primary/80">{title}.exe</span>
        </div>
        <div className="text-[10px] text-primary/40">v1.0.4-STABLE</div>
      </div>
      <div className="p-6 font-mono text-sm leading-relaxed">{children}</div>
    </motion.div>
  )
}
