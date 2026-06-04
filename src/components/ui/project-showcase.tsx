import { useState, useRef, useEffect } from "react"
import type React from "react"
import { ArrowUpRight } from "lucide-react"

interface ShowcaseItem {
  no?: string
  image: string
  artist: string
  title: string
  description?: string
  medium?: string
  dimensions?: string
  location?: string
}

interface ProjectShowcaseProps {
  items: ShowcaseItem[]
  onItemClick: (item: ShowcaseItem) => void
}

export default function ProjectShowcase({ items, onItemClick }: ProjectShowcaseProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor
    }

    const animate = () => {
      setSmoothPosition((prev) => ({
        x: lerp(prev.x, mousePosition.x, 0.15),
        y: lerp(prev.y, mousePosition.y, 0.15),
      }))
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [mousePosition])

  const handleMouseMove = (e: React.MouseEvent) => {
    // Viewport-relative coordinates for fixed positioning
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    })
  }

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index)
    setIsVisible(true)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
    setIsVisible(false)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full max-w-4xl mx-auto px-margin-mobile md:px-0 py-8"
    >
      {/* Floating Preview Window (Strict sharp corners matching design system) */}
      <div
        className="pointer-events-none fixed z-50 overflow-hidden rounded-none border border-outline/25 shadow-2xl bg-surface-container transition-transform duration-75"
        style={{
          left: 0,
          top: 0,
          transform: `translate3d(${smoothPosition.x + 24}px, ${smoothPosition.y - 160}px, 0)`,
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.85,
          transition: "opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1), scale 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="relative w-[210px] h-[280px] overflow-hidden bg-surface-container-low">
          {items.map((item, index) => (
            <img
              key={item.no || item.title}
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out"
              style={{
                opacity: hoveredIndex === index ? 1 : 0,
                scale: hoveredIndex === index ? 1 : 1.08,
                filter: hoveredIndex === index ? "none" : "blur(4px)",
              }}
            />
          ))}
          {/* Subtle curator tint overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent mix-blend-multiply" />
        </div>
      </div>

      <div className="space-y-0 select-none">
        {items.map((item, index) => (
          <div
            key={item.no || item.title}
            onClick={() => onItemClick(item)}
            className="group block cursor-pointer"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="relative py-7 border-t border-outline/10 transition-all duration-300 ease-out">
              {/* Background highlight on hover (Strict 90-degree sharp corners) */}
              <div
                className={`
                  absolute inset-0 -mx-4 px-4 bg-surface-container/50 rounded-none
                  transition-all duration-300 ease-out
                  ${hoveredIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"}
                `}
              />

              <div className="relative flex items-center justify-between gap-6">
                <div className="flex-1 min-w-0">
                  {/* Title & Arrow */}
                  <div className="inline-flex items-center gap-3">
                    <h4 className="text-primary font-display text-2xl md:text-3xl font-semibold tracking-wide transition-colors group-hover:text-tertiary">
                      <span className="relative">
                        {item.title}
                        {/* Animated gold underline */}
                        <span
                          className={`
                            absolute left-0 -bottom-1 h-[1.5px] bg-tertiary
                            transition-all duration-300 ease-out
                            ${hoveredIndex === index ? "w-full" : "w-0"}
                          `}
                        />
                      </span>
                    </h4>

                    {/* Arrow that slides in */}
                    <ArrowUpRight
                      className={`
                        w-5 h-5 text-tertiary
                        transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                        ${
                          hoveredIndex === index
                            ? "opacity-100 translate-x-0 translate-y-0"
                            : "opacity-0 -translate-x-3 translate-y-3"
                        }
                      `}
                    />
                  </div>

                  {/* Curatorial description / ID */}
                  <p className="font-body text-xs md:text-sm text-on-surface-variant mt-2 max-w-xl leading-relaxed">
                    <span className="text-tertiary font-medium">{item.artist}</span>
                    <span className="mx-2 text-outline/40">•</span>
                    <span>{item.no}</span>
                  </p>
                </div>

                {/* Status / Year marker */}
                <span
                  className={`
                    font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-on-surface-variant/80
                    transition-colors duration-300
                    ${hoveredIndex === index ? "text-tertiary font-semibold" : ""}
                  `}
                >
                  Acquired Archive
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Bottom border for final list boundary */}
        <div className="border-t border-outline/10" />
      </div>
    </div>
  )
}
