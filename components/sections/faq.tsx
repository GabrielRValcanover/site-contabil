"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { staggerContainer, fadeInUp, scaleIn } from "@/components/animated/motion-wrapper"

const faqs = [
  {
    question: "Qual o custo mensal para contratar os serviços de contabilidade?",
    answer: "O valor dos nossos serviços varia de acordo com o porte da empresa, regime tributário e serviços contratados. Oferecemos planos a partir de R$ 299/mês para MEI e microempresas. Entre em contato para um orçamento personalizado.",
  },
  {
    question: "Quanto tempo leva para abrir uma empresa?",
    answer: "O prazo médio para abertura de empresa é de 7 a 15 dias úteis, dependendo do tipo societário e município. Nossa equipe cuida de toda a documentação e registros necessários, tornando o processo mais ágil.",
  },
  {
    question: "Vocês atendem empresas de qualquer porte?",
    answer: "Sim! Atendemos desde MEI e profissionais autônomos até empresas de grande porte. Cada cliente recebe um atendimento personalizado de acordo com suas necessidades específicas.",
  },
  {
    question: "Como funciona o envio de documentos?",
    answer: "Disponibilizamos uma área do cliente exclusiva onde você pode enviar documentos de forma segura, além de poder acompanhar o status dos serviços. Também aceitamos documentos via e-mail e WhatsApp.",
  },
  {
    question: "Preciso ir até o escritório presencialmente?",
    answer: "Não necessariamente. Oferecemos atendimento 100% online para maior comodidade. Se preferir, também temos estrutura para recebê-lo presencialmente em nosso escritório.",
  },
  {
    question: "Vocês fazem declaração de Imposto de Renda para pessoa física?",
    answer: "Sim! Realizamos declaração de IR tanto para pessoa física quanto jurídica. Nossa equipe analisa sua situação para garantir a melhor restituição possível dentro da legislação.",
  },
  {
    question: "Como é feito o atendimento em caso de dúvidas?",
    answer: "Você conta com atendimento personalizado via WhatsApp, telefone e e-mail. Nosso time está disponível de segunda a sexta, das 8h às 18h, para resolver suas dúvidas rapidamente.",
  },
  {
    question: "Qual a diferença entre MEI, ME e EPP?",
    answer: "MEI é para faturamento até R$ 81 mil/ano, ME para até R$ 360 mil/ano e EPP para até R$ 4,8 milhões/ano. Cada categoria tem regras e tributações específicas. Podemos ajudar a escolher a melhor opção para seu negócio.",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50 overflow-hidden">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center"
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
            Dúvidas Frequentes
          </motion.span>
          <motion.h2 
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            Perguntas frequentes
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Encontre respostas para as dúvidas mais comuns sobre nossos serviços.
          </motion.p>
        </motion.div>

        <motion.div 
          className="mt-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="rounded-xl border border-border bg-card px-6 shadow-sm overflow-hidden data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-5 [&[data-state=open]>svg]:rotate-180">
                    <motion.span
                      initial={{ opacity: 0.8 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {faq.question}
                    </motion.span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {faq.answer}
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
