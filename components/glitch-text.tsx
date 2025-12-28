"use client"

import { useState, useEffect } from "react"

export function GlitchText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text)
  const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?/"

  useEffect(() => {
    let iteration = 0
    let interval: NodeJS.Timeout

    const startGlitch = () => {
      interval = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split("")
            .map((char, index) => {
              if (index < iteration) return text[index]
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join(""),
        )

        if (iteration >= text.length) {
          clearInterval(interval)
        }
        iteration += 1 / 3
      }, 30)
    }

    const timer = setTimeout(startGlitch, 500)
    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [text])

  return <span className="font-mono">{displayText}</span>
}
