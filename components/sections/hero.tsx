"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, CheckCircle } from "lucide-react"
import { 
  FloatingElement, 
  fadeInUp, 
  fadeInLeft, 
  fadeInRight,
  staggerContainer
} from "@/components/animated/motion-wrapper"

const benefits = [
  "Atendimento personalizado",
  "Mais de 18 anos de experiência",
  "Equipe especializada",
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/50" />
      <motion.div 
        className="absolute inset-0 opacity-[0.03]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.03 }}
        transition={{ duration: 1.5 }}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <motion.div 
            className="max-w-2xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6"
              variants={fadeInUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mr-2 h-2 w-2 rounded-full bg-primary"
              />
              Escritório de Contabilidade
            </motion.div>
            
            <motion.h1 
              className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              variants={fadeInUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <span className="text-balance">Simplificando sua</span>{" "}
              <motion.span 
                className="text-primary inline-block"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                contabilidade
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="mt-6 text-lg leading-relaxed text-muted-foreground"
              variants={fadeInUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              Assessoria contábil completa para sua empresa crescer com segurança e tranquilidade. 
              Cuidamos da burocracia para você focar no que realmente importa: seu negócio.
            </motion.p>

            <motion.ul 
              className="mt-8 space-y-3"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              transition={{ delayChildren: 0.3 }}
            >
              {benefits.map((benefit, index) => (
                <motion.li 
                  key={benefit} 
                  className="flex items-center gap-3 text-foreground"
                  variants={fadeInLeft}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.4 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  </motion.div>
                  <span>{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div 
              className="mt-10 flex flex-col sm:flex-row gap-4"
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link href="https://wa.me/5511999999999" target="_blank">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="w-full sm:w-auto gap-2 relative overflow-hidden group">
                    <motion.span
                      className="absolute inset-0 bg-primary-foreground/10"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                    <Phone className="h-5 w-5" />
                    Fale com um Especialista
                  </Button>
                </motion.div>
              </Link>
              <Link href="/servicos">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 group">
                    Conhecer Serviços
                    <motion.span
                      className="inline-block"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </motion.span>
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div 
            className="relative lg:ml-auto"
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Decorative elements with floating animation */}
              <FloatingElement duration={8} y={30} className="absolute -top-4 -left-4">
                <div className="w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
              </FloatingElement>
              <FloatingElement duration={10} y={25} className="absolute -bottom-4 -right-4">
                <div className="w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
              </FloatingElement>
              
              {/* Main card */}
              <motion.div 
                className="relative bg-card rounded-2xl shadow-2xl p-8 border border-border"
                initial={{ opacity: 0, y: 40, rotateX: 10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ 
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  y: -5
                }}
              >
                <div className="space-y-6">
                  <motion.div 
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <motion.div 
                      className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="text-primary font-serif font-bold text-3xl">C</span>
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-foreground">Contábil Pro</h3>
                      <p className="text-sm text-muted-foreground">Escritório de Contabilidade</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="grid grid-cols-2 gap-4"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    transition={{ delayChildren: 0.8, staggerChildren: 0.1 }}
                  >
                    {[
                      { value: "500+", label: "Clientes ativos" },
                      { value: "18+", label: "Anos de mercado" },
                      { value: "98%", label: "Satisfação" },
                      { value: "24h", label: "Suporte" },
                    ].map((stat, index) => (
                      <motion.div 
                        key={stat.label}
                        className="bg-muted rounded-lg p-4"
                        variants={fadeInUp}
                        whileHover={{ 
                          scale: 1.05,
                          backgroundColor: "hsl(var(--primary) / 0.1)"
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.p 
                          className="text-2xl font-bold text-foreground"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1 + index * 0.1 }}
                        >
                          {stat.value}
                        </motion.p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div 
                    className="flex items-center gap-3 bg-primary/5 rounded-lg p-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          className="h-8 w-8 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs font-medium text-primary"
                          initial={{ scale: 0, x: -20 }}
                          animate={{ scale: 1, x: 0 }}
                          transition={{ 
                            delay: 1.3 + i * 0.1,
                            type: "spring",
                            stiffness: 200
                          }}
                          whileHover={{ scale: 1.2, zIndex: 10 }}
                        >
                          {String.fromCharCode(64 + i)}
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">+50 empresas</span> nos escolheram este mês
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-3 bg-primary rounded-full"
            animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
