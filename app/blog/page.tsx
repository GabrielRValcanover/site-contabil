"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, Search, Tag } from "lucide-react"
import { staggerContainer, fadeInUp, scaleIn } from "@/components/animated/motion-wrapper"

const posts = [
  {
    id: 1,
    title: "Imposto de Renda 2024: Principais Mudanças e Prazos",
    excerpt: "Confira as principais alterações na declaração do IR deste ano e fique por dentro dos prazos para não cair na malha fina.",
    category: "Imposto de Renda",
    date: "15 Mar 2024",
    readTime: "5 min",
    slug: "imposto-renda-2024-mudancas",
    featured: true,
  },
  {
    id: 2,
    title: "MEI 2024: Novo Limite de Faturamento e Obrigações",
    excerpt: "Entenda as novas regras para Microempreendedores Individuais, incluindo o novo teto de faturamento e obrigações acessórias.",
    category: "MEI",
    date: "10 Mar 2024",
    readTime: "4 min",
    slug: "mei-2024-novo-limite",
    featured: true,
  },
  {
    id: 3,
    title: "Como Escolher o Melhor Regime Tributário para sua Empresa",
    excerpt: "Simples Nacional, Lucro Presumido ou Lucro Real? Descubra qual regime tributário é mais vantajoso para o seu negócio.",
    category: "Tributário",
    date: "05 Mar 2024",
    readTime: "7 min",
    slug: "escolher-regime-tributario",
    featured: false,
  },
  {
    id: 4,
    title: "eSocial: Guia Completo para Empresas",
    excerpt: "Tudo o que você precisa saber sobre o eSocial, desde a implementação até o envio correto das informações trabalhistas.",
    category: "Departamento Pessoal",
    date: "28 Fev 2024",
    readTime: "8 min",
    slug: "esocial-guia-completo",
    featured: false,
  },
  {
    id: 5,
    title: "Dedução de Despesas Médicas no IR: O que Pode e o que Não Pode",
    excerpt: "Saiba quais despesas médicas podem ser deduzidas no Imposto de Renda e evite problemas com a Receita Federal.",
    category: "Imposto de Renda",
    date: "20 Fev 2024",
    readTime: "6 min",
    slug: "deducao-despesas-medicas-ir",
    featured: false,
  },
  {
    id: 6,
    title: "Planejamento Tributário: Economize de Forma Legal",
    excerpt: "Conheça estratégias legais para reduzir a carga tributária da sua empresa e otimizar seus resultados financeiros.",
    category: "Tributário",
    date: "15 Fev 2024",
    readTime: "6 min",
    slug: "planejamento-tributario-economize",
    featured: false,
  },
]

const categories = [
  "Todos",
  "Imposto de Renda",
  "MEI",
  "Tributário",
  "Departamento Pessoal",
  "Abertura de Empresa",
]

export default function BlogPage() {
  const featuredPosts = posts.filter(post => post.featured)
  const regularPosts = posts.filter(post => !post.featured)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WhatsAppButton />
      
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/50" />
          <motion.div
            className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="max-w-2xl"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.span 
                className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4"
                variants={scaleIn}
              >
                Blog
              </motion.span>
              <motion.h1 
                className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
                variants={fadeInUp}
              >
                Conteúdos para facilitar sua vida contábil
              </motion.h1>
              <motion.p 
                className="mt-6 text-lg text-muted-foreground"
                variants={fadeInUp}
              >
                Dicas, novidades e informações sobre contabilidade, impostos e gestão empresarial escritas de forma simples e acessível.
              </motion.p>
            </motion.div>

            {/* Search and Categories */}
            <motion.div 
              className="mt-10 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar artigos..."
                  className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </motion.div>

            {/* Category tags */}
            <motion.div 
              className="mt-6 flex flex-wrap gap-2"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    index === 0 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary"
                  }`}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Tag className="h-3.5 w-3.5" />
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.h2 
              className="text-2xl font-semibold text-foreground mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Destaques
            </motion.h2>
            
            <motion.div 
              className="grid gap-8 md:grid-cols-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  className="group relative rounded-2xl bg-card border border-border overflow-hidden"
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                >
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-card to-transparent"
                      initial={{ opacity: 0.5 }}
                      whileHover={{ opacity: 0.7 }}
                    />
                    <div className="absolute bottom-4 left-4">
                      <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground line-clamp-2">
                      {post.excerpt}
                    </p>
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
                    >
                      Ler mais
                      <motion.span whileHover={{ x: 5 }}>
                        <ArrowRight className="h-4 w-4" />
                      </motion.span>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* All Posts */}
        <section className="py-12 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.h2 
              className="text-2xl font-semibold text-foreground mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Todos os artigos
            </motion.h2>
            
            <motion.div 
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {regularPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  className="group rounded-xl bg-card border border-border p-6 hover:shadow-lg transition-shadow"
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                >
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-4">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Ler
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <motion.div 
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="lg" className="gap-2">
                  Carregar mais artigos
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="rounded-2xl bg-primary p-8 md:p-12 text-center relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="absolute top-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl"
                animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
              />
              
              <div className="relative z-10">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground">
                  Receba novidades no seu e-mail
                </h2>
                <p className="mt-4 text-primary-foreground/90 max-w-xl mx-auto">
                  Cadastre-se para receber dicas, atualizações fiscais e conteúdos exclusivos diretamente na sua caixa de entrada.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Seu melhor e-mail"
                    className="flex-1 rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary-foreground"
                  />
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="secondary" size="lg">
                      Cadastrar
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
