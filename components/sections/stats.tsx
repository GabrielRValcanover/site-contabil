"use client"

import { Building2, Users, Award, Clock } from "lucide-react"
import { motion } from "framer-motion"
import { useCountUp } from "@/hooks/use-animation"
import { staggerContainer, fadeInUp } from "@/components/animated/motion-wrapper"

const stats = [
  {
    id: 1,
    name: "Empresas atendidas",
    value: 500,
    suffix: "+",
    icon: Building2,
    description: "Clientes confiam em nossos serviços",
  },
  {
    id: 2,
    name: "Anos de experiência",
    value: 18,
    suffix: "+",
    icon: Clock,
    description: "No mercado contábil",
  },
  {
    id: 3,
    name: "Profissionais",
    value: 25,
    suffix: "+",
    icon: Users,
    description: "Especializados em contabilidade",
  },
  {
    id: 4,
    name: "Índice de satisfação",
    value: 98,
    suffix: "%",
    icon: Award,
    description: "Dos nossos clientes",
  },
]

function AnimatedStat({ stat, index }: { stat: typeof stats[0], index: number }) {
  const { count, ref } = useCountUp(stat.value, 2000)
  
  return (
    <motion.div 
      ref={ref as React.RefObject<HTMLDivElement>}
      className="text-center group"
      variants={fadeInUp}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div 
        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/10 group-hover:bg-primary-foreground/20 transition-colors"
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 0.6, 
          delay: 0.2 + index * 0.1,
          type: "spring",
          stiffness: 150
        }}
        whileHover={{ rotate: 360 }}
      >
        <stat.icon className="h-7 w-7 text-primary-foreground" />
      </motion.div>
      <motion.p 
        className="text-4xl font-bold text-primary-foreground md:text-5xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + index * 0.1 }}
      >
        {count}{stat.suffix}
      </motion.p>
      <motion.p 
        className="mt-2 text-sm font-medium text-primary-foreground/90"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 + index * 0.1 }}
      >
        {stat.name}
      </motion.p>
      <motion.p 
        className="text-xs text-primary-foreground/70"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 + index * 0.1 }}
      >
        {stat.description}
      </motion.p>
    </motion.div>
  )
}

export function StatsSection() {
  return (
    <section className="bg-primary py-20 overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <motion.div 
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat, index) => (
            <AnimatedStat key={stat.id} stat={stat} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
