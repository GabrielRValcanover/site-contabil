"use client"

import { Star, Quote } from "lucide-react"
import { motion } from "framer-motion"
import { staggerContainer, fadeInUp } from "@/components/animated/motion-wrapper"

const testimonials = [
  {
    id: 1,
    content: "A Contábil Pro transformou a gestão financeira da minha empresa. Atendimento excepcional e sempre disponíveis para esclarecer dúvidas. Recomendo a todos!",
    author: "Maria Santos",
    role: "Proprietária",
    company: "MS Confecções",
    rating: 5,
  },
  {
    id: 2,
    content: "Depois que contratei a Contábil Pro, não tive mais preocupações com a parte contábil. Eles cuidam de tudo e ainda me orientam sobre as melhores práticas fiscais.",
    author: "João Oliveira",
    role: "Diretor",
    company: "Tech Solutions",
    rating: 5,
  },
  {
    id: 3,
    content: "Profissionais extremamente competentes e atenciosos. A abertura da minha empresa foi muito mais rápida e tranquila do que eu imaginava. Obrigado, Contábil Pro!",
    author: "Ana Paula",
    role: "Fundadora",
    company: "Studio Design",
    rating: 5,
  },
  {
    id: 4,
    content: "Excelente suporte no planejamento tributário. Conseguimos reduzir significativamente nossa carga de impostos de forma legal e segura. Parceria que faz diferença!",
    author: "Carlos Mendes",
    role: "CEO",
    company: "Mendes Importação",
    rating: 5,
  },
  {
    id: 5,
    content: "O departamento pessoal funciona perfeitamente. Folha de pagamento sempre em dia, admissões e rescisões sem complicações. Muito satisfeito com o serviço!",
    author: "Fernanda Lima",
    role: "Gerente de RH",
    company: "Grupo Alimentar",
    rating: 5,
  },
  {
    id: 6,
    content: "Minha declaração de IR estava sempre me dando dor de cabeça. Com a Contábil Pro, recebi a maior restituição que já tive e não me preocupo mais com nada.",
    author: "Roberto Alves",
    role: "Empresário",
    company: "RA Consultoria",
    rating: 5,
  },
]

const clients = [
  "Tech Solutions",
  "MS Confecções",
  "Grupo Alimentar",
  "Studio Design",
  "Mendes Importação",
  "RA Consultoria",
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden">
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
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
          >
            Depoimentos
          </motion.span>
          <motion.h2 
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            O que nossos clientes dizem
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A satisfação dos nossos clientes é nossa maior conquista. Veja o que eles têm a dizer sobre nossos serviços.
          </motion.p>
        </motion.div>

        <motion.div 
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="relative flex flex-col rounded-2xl bg-card p-8 shadow-sm border border-border group"
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.1)"
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 0.1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              >
                <Quote className="absolute top-6 right-6 h-12 w-12 text-primary" />
              </motion.div>
              
              <motion.div 
                className="flex gap-1 mb-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: 0.4 + index * 0.1 + i * 0.05,
                      type: "spring",
                      stiffness: 200
                    }}
                  >
                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.p 
                className="flex-1 text-muted-foreground leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                {`"${testimonial.content}"`}
              </motion.p>
              
              <motion.div 
                className="mt-6 flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <motion.div 
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.4 }}
                >
                  {testimonial.author.split(" ").map((n) => n[0]).join("")}
                </motion.div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Clients marquee */}
        <motion.div 
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
            Empresas que confiam em nós
          </p>
          <div className="relative overflow-hidden">
            <motion.div 
              className="flex gap-12"
              animate={{ x: [0, -1000] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear"
              }}
            >
              {[...clients, ...clients, ...clients].map((client, index) => (
                <motion.div
                  key={`${client}-${index}`}
                  className="text-lg font-semibold text-muted-foreground/50 whitespace-nowrap"
                  whileHover={{ 
                    color: "hsl(var(--primary))",
                    scale: 1.1
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {client}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
