"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Building2, 
  FileText, 
  Calculator, 
  Users, 
  TrendingUp,
  ArrowRight 
} from "lucide-react"
import { 
  staggerContainer, 
  fadeInUp,
  scaleIn
} from "@/components/animated/motion-wrapper"

const services = [
  {
    id: "empresarial",
    name: "Contabilidade Empresarial",
    description: "Gestão contábil completa para sua empresa, incluindo balanços, demonstrativos e relatórios gerenciais para tomada de decisões.",
    icon: Building2,
    href: "/servicos#empresarial",
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "abertura",
    name: "Abertura de Empresas",
    description: "Assessoria completa para abrir sua empresa. Cuidamos de toda a documentação, registro e legalização do seu negócio.",
    icon: FileText,
    href: "/servicos#abertura",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "irpf",
    name: "Imposto de Renda",
    description: "Declaração de imposto de renda para pessoa física e jurídica, com análise completa para garantir a melhor restituição.",
    icon: Calculator,
    href: "/servicos#irpf",
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: "dp",
    name: "Departamento Pessoal",
    description: "Gestão completa de folha de pagamento, admissões, rescisões, férias e todas as obrigações trabalhistas da sua empresa.",
    icon: Users,
    href: "/servicos#dp",
    color: "from-rose-500/20 to-pink-500/20",
  },
  {
    id: "tributaria",
    name: "Consultoria Tributária",
    description: "Planejamento tributário estratégico para reduzir legalmente a carga de impostos e otimizar os recursos da sua empresa.",
    icon: TrendingUp,
    href: "/servicos#tributaria",
    color: "from-violet-500/20 to-purple-500/20",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden" id="servicos">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.span 
            className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4"
            variants={scaleIn}
            transition={{ duration: 0.5 }}
          >
            Nossos Serviços
          </motion.span>
          <motion.h2 
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Soluções completas para seu negócio
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Oferecemos uma gama completa de serviços contábeis, com linguagem clara e atendimento humanizado.
          </motion.p>
        </motion.div>

        <motion.div 
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm overflow-hidden"
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -8,
                boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.1)"
              }}
            >
              {/* Animated gradient background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              
              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.1), transparent)",
                  backgroundSize: "200% 100%",
                }}
                animate={{
                  backgroundPosition: ["200% 0", "-200% 0"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <div className="relative z-10">
                <motion.div 
                  className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="h-7 w-7" />
                </motion.div>
                
                <h3 className="text-xl font-semibold text-foreground">
                  {service.name}
                </h3>
                
                <p className="mt-3 flex-1 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <Link 
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  <span>Saiba mais</span>
                  <motion.span
                    className="inline-block"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Link href="/servicos">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" variant="outline" className="gap-2 group">
                Ver todos os serviços
                <motion.span
                  initial={{ x: 0 }}
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="h-5 w-5" />
                </motion.span>
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
