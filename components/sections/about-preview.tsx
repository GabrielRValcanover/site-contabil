"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Eye, Heart, Shield, Award } from "lucide-react"
import { 
  staggerContainer, 
  fadeInUp, 
  fadeInLeft, 
  fadeInRight,
  scaleIn
} from "@/components/animated/motion-wrapper"

const values = [
  {
    icon: Shield,
    title: "Confiança",
    description: "Transparência e ética em todas as relações",
  },
  {
    icon: Target,
    title: "Excelência",
    description: "Busca constante pela melhor solução",
  },
  {
    icon: Heart,
    title: "Compromisso",
    description: "Dedicação total ao sucesso do cliente",
  },
]

export function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span 
              className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4"
              variants={scaleIn}
              transition={{ duration: 0.5 }}
            >
              Sobre Nós
            </motion.span>
            <motion.h2 
              className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              Mais de 18 anos simplificando a contabilidade
            </motion.h2>
            <motion.p 
              className="mt-6 text-lg text-muted-foreground leading-relaxed"
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              A Contábil Pro nasceu com um propósito claro: oferecer serviços contábeis de alta qualidade, 
              com atendimento humanizado e linguagem acessível. Acreditamos que a contabilidade 
              deve ser uma aliada do empresário, não uma preocupação.
            </motion.p>
            <motion.p 
              className="mt-4 text-muted-foreground leading-relaxed"
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Nossa equipe é formada por profissionais experientes e atualizados, prontos para 
              atender às necessidades específicas de cada cliente. Utilizamos tecnologia de ponta 
              para garantir agilidade e precisão em todos os processos.
            </motion.p>

            <motion.div 
              className="mt-8 grid gap-6 sm:grid-cols-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {values.map((value, index) => (
                <motion.div 
                  key={value.title} 
                  className="text-center sm:text-left"
                  variants={fadeInUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <motion.div 
                    className="mx-auto sm:mx-0 mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: 360,
                      backgroundColor: "hsl(var(--primary))"
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <value.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                  </motion.div>
                  <h4 className="font-semibold text-foreground">{value.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              className="mt-10"
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link href="/sobre">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="outline" size="lg" className="gap-2 group">
                    Conheça nossa história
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

          {/* Mission & Vision Cards */}
          <motion.div 
            className="space-y-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div 
              className="rounded-2xl bg-card p-8 shadow-lg border border-border"
              variants={fadeInRight}
              transition={{ duration: 0.6 }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div 
                  className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Target className="h-6 w-6 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground">Nossa Missão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Oferecer soluções contábeis inovadoras e personalizadas, contribuindo para o crescimento 
                sustentável dos nossos clientes, com ética, transparência e excelência em todos os serviços.
              </p>
            </motion.div>

            <motion.div 
              className="rounded-2xl bg-card p-8 shadow-lg border border-border"
              variants={fadeInRight}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div 
                  className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Eye className="h-6 w-6 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground">Nossa Visão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Ser referência em assessoria contábil no Brasil, reconhecida pela qualidade dos serviços, 
                inovação tecnológica e pelo relacionamento de confiança com nossos clientes.
              </p>
            </motion.div>

            <motion.div 
              className="rounded-2xl bg-primary p-8 text-primary-foreground overflow-hidden relative"
              variants={fadeInRight}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
            >
              {/* Animated shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent"
                animate={{
                  x: ["-200%", "200%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <motion.div 
                  className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Award className="h-6 w-6" />
                </motion.div>
                <h3 className="text-xl font-semibold">Reconhecimento</h3>
              </div>
              <p className="text-primary-foreground/90 leading-relaxed relative z-10">
                Registrados no CRC/SP, nossa equipe conta com contadores especializados e constantemente 
                atualizados com as mudanças na legislação fiscal e tributária brasileira.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
