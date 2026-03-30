"use client"

import { motion, useScroll, useTransform, useSpring, useInView, type Variants, type HTMLMotionProps } from "framer-motion"
import { useRef, type ReactNode, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

// Premium easing curves
export const easing = {
  smooth: [0.6, 0.01, -0.05, 0.95] as const,
  elastic: [0.68, -0.55, 0.265, 1.55] as const,
  professional: [0.22, 1, 0.36, 1] as const,
  snappy: [0.33, 1, 0.68, 1] as const,
}

// Professional animation variants
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60, filter: "blur(10px)" },
  visible: { 
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.8, ease: easing.professional }
  }
}

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -40, filter: "blur(8px)" },
  visible: { 
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.7, ease: easing.professional }
  }
}

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60, filter: "blur(8px)" },
  visible: { 
    opacity: 1, x: 0, filter: "blur(0px)",
    transition: { duration: 0.7, ease: easing.professional }
  }
}

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60, filter: "blur(8px)" },
  visible: { 
    opacity: 1, x: 0, filter: "blur(0px)",
    transition: { duration: 0.7, ease: easing.professional }
  }
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85, filter: "blur(10px)" },
  visible: { 
    opacity: 1, scale: 1, filter: "blur(0px)",
    transition: { duration: 0.6, ease: easing.snappy }
  }
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

// Reveal component with intersection observer
interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "scale"
  once?: boolean
  duration?: number
}

export function Reveal({ 
  children, className = "", delay = 0, direction = "up", once = true, duration = 0.8 
}: RevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: "-80px" })

  const directions = {
    up: { hidden: { opacity: 0, y: 80 }, visible: { opacity: 1, y: 0 } },
    down: { hidden: { opacity: 0, y: -60 }, visible: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 80 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={directions[direction]}
      transition={{ duration, delay, ease: easing.professional }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Animated text - word by word
interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  as?: "h1" | "h2" | "h3" | "p" | "span"
}

export function AnimatedText({ text, className = "", delay = 0, as: Component = "span" }: AnimatedTextProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const words = text.split(" ")

  const MotionComponent = motion[Component] as typeof motion.span

  return (
    <MotionComponent
      ref={ref}
      className={cn("inline-block", className)}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em] overflow-hidden"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.03, delayChildren: delay + i * 0.04 } }
          }}
        >
          {word.split("").map((char, j) => (
            <motion.span
              key={j}
              className="inline-block"
              variants={{
                hidden: { y: "100%", opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: easing.professional } }
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </MotionComponent>
  )
}

// Parallax effect
interface ParallaxProps {
  children: ReactNode
  className?: string
  speed?: number
  direction?: "up" | "down"
}

export function Parallax({ children, className = "", speed = 0.3, direction = "up" }: ParallaxProps) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const multiplier = direction === "up" ? -1 : 1
  const y = useTransform(scrollYProgress, [0, 1], [100 * speed * multiplier, -100 * speed * multiplier])
  const smoothY = useSpring(y, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={className}>
      {children}
    </motion.div>
  )
}

// Magnetic hover effect
interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

export function Magnetic({ children, className = "", strength = 0.4 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * strength
    const y = (e.clientY - rect.top - rect.height / 2) * strength
    setPosition({ x, y })
  }

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 })

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15, mass: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Animated counter
interface CounterProps {
  value: number
  className?: string
  suffix?: string
  prefix?: string
  duration?: number
}

export function Counter({ value, className = "", suffix = "", prefix = "", duration = 2 }: CounterProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const end = value
    const incrementTime = (duration * 1000) / end
    const timer = setInterval(() => {
      start += Math.ceil(end / (duration * 60))
      if (start >= end) {
        setDisplayValue(end)
        clearInterval(timer)
      } else {
        setDisplayValue(start)
      }
    }, incrementTime)
    return () => clearInterval(timer)
  }, [isInView, value, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  )
}

// 3D Card tilt effect
interface Card3DProps {
  children: ReactNode
  className?: string
  intensity?: number
}

export function Card3D({ children, className = "", intensity = 10 }: Card3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setRotateX(-y * intensity)
    setRotateY(x * intensity)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Scroll progress indicator
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-accent to-primary origin-left z-[100]"
      style={{ scaleX }}
    />
  )
}

// Floating decorative elements
export function FloatingElement({ 
  children, className = "", duration = 6, y = 20 
}: { children: ReactNode; className?: string; duration?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [-y / 2, y / 2, -y / 2] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  )
}

// Stagger children wrapper
export function StaggerWrapper({ 
  children, className = "", staggerDelay = 0.1 
}: { children: ReactNode; className?: string; staggerDelay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: staggerDelay, delayChildren: 0.1 } }
      }}
    >
      {children}
    </motion.div>
  )
}

// Motion div/section helpers
interface MotionDivProps extends HTMLMotionProps<"div"> {
  className?: string
}

export function MotionDiv({ children, className, ...props }: MotionDivProps) {
  return <motion.div className={cn(className)} {...props}>{children}</motion.div>
}

export function MotionSection({ children, className, ...props }: MotionDivProps) {
  return <motion.section className={cn(className)} {...props}>{children}</motion.section>
}

// Animated line
export function AnimatedLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      className={cn("h-px bg-gradient-to-r from-transparent via-border to-transparent", className)}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
      transition={{ duration: 1.2, delay, ease: easing.professional }}
    />
  )
}

// Glow cursor follower (background effect)
export function GlowEffect() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-accent/[0.03] blur-[100px]"
        animate={{ x: ["-20%", "120%", "-20%"], y: ["0%", "50%", "0%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ top: "10%" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-primary/[0.03] blur-[100px]"
        animate={{ x: ["120%", "-20%", "120%"], y: ["80%", "20%", "80%"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        style={{ bottom: "10%" }}
      />
    </div>
  )
}
