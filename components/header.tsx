"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X, Phone, Mail, ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/animated/motion-wrapper"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Início", href: "/" },
  { name: "Sobre", href: "/sobre" },
  { name: "Serviços", href: "/servicos" },
  { name: "Blog", href: "/blog" },
  { name: "Contato", href: "/contato" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    if (latest > previous && latest > 150) setHidden(true)
    else setHidden(false)
    setScrolled(latest > 50)
  })

  useEffect(() => {
    if (mobileMenuOpen) document.body.style.overflow = "hidden"
    else document.body.style.overflow = "unset"
    return () => { document.body.style.overflow = "unset" }
  }, [mobileMenuOpen])

  return (
    <>
      {/* Top Bar */}
      <motion.div
        className="hidden lg:block bg-primary text-primary-foreground relative overflow-hidden"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.05)_50%,transparent_100%)]" />
        <div className="container mx-auto px-8 py-2.5 flex justify-between items-center text-sm relative">
          <div className="flex items-center gap-8">
            <motion.a
              href="tel:+5511999999999"
              className="flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
              whileHover={{ x: 2 }}
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="font-medium">(11) 99999-9999</span>
            </motion.a>
            <motion.a
              href="mailto:contato@nexuscontabil.com.br"
              className="flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
              whileHover={{ x: 2 }}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>contato@nexuscontabil.com.br</span>
            </motion.a>
            <div className="flex items-center gap-2 opacity-70">
              <MapPin className="w-3.5 h-3.5" />
              <span>São Paulo, SP</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="opacity-70 text-xs uppercase tracking-wider">Seg - Sex: 8h às 18h</span>
            <div className="w-px h-4 bg-primary-foreground/20" />
            <Link
              href="/cliente"
              className="font-medium hover:underline underline-offset-4 flex items-center gap-1 group"
            >
              Portal do Cliente
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div> */}
      </motion.div>

      {/* Main Header */}
      <motion.header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-background/80 backdrop-blur-2xl border-b border-border/40 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
            : "bg-background/50 backdrop-blur-sm"
        )}
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="container mx-auto flex items-center justify-between px-6 lg:px-8 py-4 lg:py-5">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/25">
                  <span className="text-primary-foreground font-serif text-xl font-medium">N</span>
                </div>
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-semibold text-xl tracking-tight text-foreground leading-none">
                  Nexus
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                  Contábil
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            className="hidden lg:flex lg:items-center lg:gap-1"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {navigation.map((item, index) => (
              <Magnetic key={item.name} strength={0.15}>
                <motion.div
                  initial={{ opacity: 0, y: -15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="relative px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <span className="relative z-10">{item.name}</span>
                    <motion.span
                      className="absolute inset-0 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"
                      layoutId="nav-hover"
                    />
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent scale-0 group-hover:scale-100 transition-transform duration-300" />
                  </Link>
                </motion.div>
              </Magnetic>
            ))}
          </motion.div>

          {/* Desktop CTA */}
          <motion.div
            className="hidden lg:flex lg:items-center lg:gap-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/cliente">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground font-medium">
                Entrar
              </Button>
            </Link>
            <Magnetic strength={0.1}>
              <Link href="/contato">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 font-medium px-6 group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Agende uma Consulta
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </Button>
                </motion.div>
              </Link>
            </Magnetic>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden relative z-50 p-2 -mr-2 rounded-xl hover:bg-secondary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.92 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="sr-only">Menu</span>
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                className="block h-0.5 w-6 bg-foreground rounded-full origin-center"
                animate={mobileMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block h-0.5 w-6 bg-foreground rounded-full"
                animate={mobileMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block h-0.5 w-6 bg-foreground rounded-full origin-center"
                animate={mobileMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 right-0 z-40 w-full max-w-md bg-background shadow-2xl lg:hidden overflow-hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="h-full flex flex-col pt-24 pb-8 px-8">
                {/* Navigation */}
                <nav className="flex-1">
                  <ul className="space-y-2">
                    {navigation.map((item, index) => (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ delay: index * 0.08 + 0.1 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-4 text-2xl font-medium text-foreground hover:text-accent transition-colors group"
                        >
                          <span>{item.name}</span>
                          <ArrowRight className="w-5 h-5 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </Link>
                        {index < navigation.length - 1 && (
                          <div className="h-px bg-border/50" />
                        )}
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* Footer */}
                <motion.div
                  className="pt-8 space-y-4 border-t border-border"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button asChild className="w-full h-12 text-base" size="lg">
                    <Link href="/contato" onClick={() => setMobileMenuOpen(false)}>
                      Agende uma Consulta
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full h-12 text-base" size="lg">
                    <Link href="/cliente" onClick={() => setMobileMenuOpen(false)}>
                      Portal do Cliente
                    </Link>
                  </Button>

                  <div className="pt-6 space-y-3 text-sm text-muted-foreground">
                    <a href="tel:+5511999999999" className="flex items-center gap-3 hover:text-foreground transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground/70">Telefone</div>
                        <div className="text-foreground font-medium">(11) 99999-9999</div>
                      </div>
                    </a>
                    <a href="mailto:contato@nexuscontabil.com.br" className="flex items-center gap-3 hover:text-foreground transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground/70">E-mail</div>
                        <div className="text-foreground font-medium">contato@nexuscontabil.com.br</div>
                      </div>
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
