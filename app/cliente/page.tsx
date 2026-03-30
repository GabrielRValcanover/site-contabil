"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Shield, 
  FileText, 
  Upload,
  Clock,
  HelpCircle
} from "lucide-react"
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from "@/components/animated/motion-wrapper"

const features = [
  {
    icon: FileText,
    title: "Acesso a Documentos",
    description: "Visualize e baixe seus documentos fiscais, guias e relatórios a qualquer momento.",
  },
  {
    icon: Upload,
    title: "Envio de Arquivos",
    description: "Envie documentos de forma segura diretamente para nosso time contábil.",
  },
  {
    icon: Clock,
    title: "Acompanhe Prazos",
    description: "Fique por dentro de todos os prazos importantes e obrigações fiscais.",
  },
  {
    icon: Shield,
    title: "Segurança Total",
    description: "Seus dados protegidos com criptografia de ponta a ponta.",
  },
]

export default function ClientePage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate loading
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WhatsAppButton />
      
      <main className="pt-20">
        <section className="relative min-h-[calc(100vh-5rem)] flex items-center py-20 overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/50" />
          <motion.div
            className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 25, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl"
            animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
              {/* Left - Login Form */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={fadeInLeft}>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
                    <Lock className="h-4 w-4 mr-2" />
                    Acesso Restrito
                  </span>
                </motion.div>
                
                <motion.h1 
                  className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  variants={fadeInUp}
                >
                  Área do Cliente
                </motion.h1>
                
                <motion.p 
                  className="mt-4 text-lg text-muted-foreground"
                  variants={fadeInUp}
                >
                  Acesse seus documentos, envie arquivos e acompanhe seus processos de forma segura e prática.
                </motion.p>

                <motion.form 
                  className="mt-8 space-y-6"
                  variants={fadeInUp}
                  onSubmit={handleSubmit}
                >
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      E-mail ou CNPJ
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <input
                        id="email"
                        type="text"
                        placeholder="seu@email.com"
                        className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                      Senha
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Sua senha"
                        className="w-full rounded-lg border border-border bg-card pl-10 pr-12 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-muted-foreground">Lembrar de mim</span>
                    </label>
                    <Link 
                      href="/cliente/recuperar-senha"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Esqueci minha senha
                    </Link>
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full gap-2 relative overflow-hidden"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <motion.div
                          className="h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                      ) : (
                        <>
                          Entrar
                          <ArrowRight className="h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </motion.div>
                </motion.form>

                <motion.p 
                  className="mt-6 text-sm text-muted-foreground text-center"
                  variants={fadeInUp}
                >
                  Ainda não tem acesso?{" "}
                  <Link href="/contato" className="font-medium text-primary hover:underline">
                    Entre em contato
                  </Link>
                </motion.p>
              </motion.div>

              {/* Right - Features */}
              <motion.div
                className="lg:pl-8"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <motion.div 
                  className="rounded-2xl bg-card border border-border p-8 shadow-xl"
                  variants={fadeInRight}
                >
                  <h2 className="text-xl font-semibold text-foreground mb-6">
                    Benefícios do Portal
                  </h2>
                  
                  <div className="space-y-6">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        className="flex gap-4 group"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <motion.div 
                          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <feature.icon className="h-6 w-6" />
                        </motion.div>
                        <div>
                          <h3 className="font-medium text-foreground">{feature.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div 
                    className="mt-8 p-4 rounded-lg bg-muted/50 border border-border"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Precisa de ajuda?</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Entre em contato pelo WhatsApp{" "}
                          <Link href="https://wa.me/5511999999999" className="text-primary hover:underline">
                            (11) 99999-9999
                          </Link>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Trust badge */}
                <motion.div 
                  className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <Shield className="h-4 w-4 text-primary" />
                  <span>Conexão segura com certificado SSL</span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
