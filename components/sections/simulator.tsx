"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Calculator, Building2, Users, FileText, ArrowRight, Check, RefreshCcw } from "lucide-react"
import { staggerContainer, fadeInUp, scaleIn } from "@/components/animated/motion-wrapper"

const businessTypes = [
  { id: "mei", name: "MEI", description: "Faturamento até R$ 81 mil/ano", price: "R$ 99" },
  { id: "me", name: "ME - Simples", description: "Faturamento até R$ 360 mil/ano", price: "R$ 299" },
  { id: "me-presumido", name: "ME - Lucro Presumido", description: "Regime tributário simplificado", price: "R$ 499" },
  { id: "epp", name: "EPP", description: "Faturamento até R$ 4,8 milhões/ano", price: "R$ 799" },
]

const services = [
  { id: "contabil", name: "Contabilidade mensal", included: true },
  { id: "fiscal", name: "Obrigações fiscais", included: true },
  { id: "folha", name: "Folha de pagamento", included: false, extra: "R$ 15/funcionário" },
  { id: "certidoes", name: "Emissão de certidões", included: true },
  { id: "consultoria", name: "Consultoria tributária", included: true },
  { id: "suporte", name: "Suporte via WhatsApp", included: true },
]

export function SimulatorSection() {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [employees, setEmployees] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const selectedBusiness = businessTypes.find(t => t.id === selectedType)
  const basePrice = selectedBusiness ? parseInt(selectedBusiness.price.replace(/\D/g, "")) : 0
  const employeesCost = employees * 15
  const totalPrice = basePrice + employeesCost

  const handleSimulate = () => {
    if (selectedType) {
      setShowResult(true)
    }
  }

  const handleReset = () => {
    setSelectedType(null)
    setEmployees(0)
    setShowResult(false)
  }

  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="mx-auto max-w-2xl text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span 
            className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4"
            variants={scaleIn}
          >
            <Calculator className="h-4 w-4 mr-2" />
            Simulador
          </motion.span>
          <motion.h2 
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            variants={fadeInUp}
          >
            Simule o custo para sua empresa
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            variants={fadeInUp}
          >
            Descubra quanto custaria nossos serviços contábeis para o seu negócio.
          </motion.p>
        </motion.div>

        <motion.div 
          className="mt-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl bg-card border border-border p-8 shadow-lg"
              >
                {/* Business Type Selection */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    Tipo de empresa
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {businessTypes.map((type, index) => (
                      <motion.button
                        key={type.id}
                        className={`relative p-4 rounded-xl border-2 text-left transition-all ${
                          selectedType === type.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedType(type.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {selectedType === type.id && (
                          <motion.div
                            className="absolute top-2 right-2 h-6 w-6 rounded-full bg-primary flex items-center justify-center"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring" }}
                          >
                            <Check className="h-4 w-4 text-primary-foreground" />
                          </motion.div>
                        )}
                        <p className="font-semibold text-foreground">{type.name}</p>
                        <p className="text-sm text-muted-foreground">{type.description}</p>
                        <p className="mt-2 text-lg font-bold text-primary">{type.price}/mês</p>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Employees */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Quantidade de funcionários
                  </h3>
                  <div className="flex items-center gap-4">
                    <motion.button
                      className="h-10 w-10 rounded-lg border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                      onClick={() => setEmployees(Math.max(0, employees - 1))}
                      whileTap={{ scale: 0.9 }}
                    >
                      -
                    </motion.button>
                    <div className="flex-1 max-w-[120px]">
                      <input
                        type="number"
                        min="0"
                        value={employees}
                        onChange={(e) => setEmployees(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full text-center text-xl font-semibold rounded-lg border border-border py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <motion.button
                      className="h-10 w-10 rounded-lg border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                      onClick={() => setEmployees(employees + 1)}
                      whileTap={{ scale: 0.9 }}
                    >
                      +
                    </motion.button>
                    <span className="text-sm text-muted-foreground">
                      {employees > 0 && `+R$ ${employeesCost}/mês`}
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    size="lg" 
                    className="w-full gap-2"
                    onClick={handleSimulate}
                    disabled={!selectedType}
                  >
                    Calcular valor
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="rounded-2xl bg-card border border-border p-8 shadow-lg"
              >
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4"
                  >
                    <Calculator className="h-8 w-8 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Resultado da simulação
                  </h3>
                  <p className="text-muted-foreground mt-1">
                    {selectedBusiness?.name} com {employees} funcionário{employees !== 1 ? "s" : ""}
                  </p>
                </div>

                <div className="bg-primary/5 rounded-xl p-6 mb-6">
                  <div className="flex items-end justify-center gap-2">
                    <span className="text-muted-foreground">A partir de</span>
                    <motion.span 
                      className="text-4xl font-bold text-primary"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      R$ {totalPrice}
                    </motion.span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <h4 className="font-medium text-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    O que está incluso:
                  </h4>
                  {services.map((service, index) => (
                    <motion.div
                      key={service.id}
                      className="flex items-center justify-between text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                    >
                      <span className="flex items-center gap-2">
                        <Check className={`h-4 w-4 ${service.included ? "text-primary" : "text-muted-foreground"}`} />
                        <span className={service.included ? "text-foreground" : "text-muted-foreground"}>
                          {service.name}
                        </span>
                      </span>
                      {service.extra && (
                        <span className="text-muted-foreground text-xs">{service.extra}</span>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1 gap-2"
                    onClick={handleReset}
                  >
                    <RefreshCcw className="h-4 w-4" />
                    Nova simulação
                  </Button>
                  <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button className="w-full gap-2" asChild>
                      <a href="https://wa.me/5511999999999?text=Olá! Fiz uma simulação no site e gostaria de mais informações." target="_blank">
                        Falar com consultor
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </motion.div>
                </div>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  * Valores sujeitos a análise. O valor final pode variar de acordo com a complexidade das operações.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
