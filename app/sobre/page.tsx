import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  Target, 
  Eye, 
  Heart, 
  Shield, 
  Award, 
  Users, 
  Clock, 
  CheckCircle,
  Phone,
  Linkedin,
  Mail
} from "lucide-react"

export const metadata = {
  title: "Sobre Nós | Contábil Pro",
  description: "Conheça a história da Contábil Pro, nossa missão, visão e valores. Mais de 18 anos simplificando a contabilidade para empresas de todos os portes.",
}

const values = [
  {
    icon: Shield,
    title: "Ética e Transparência",
    description: "Atuamos com integridade em todas as relações, mantendo total transparência com nossos clientes.",
  },
  {
    icon: Target,
    title: "Excelência",
    description: "Buscamos constantemente a melhor solução para cada cliente, com foco em qualidade e resultados.",
  },
  {
    icon: Heart,
    title: "Compromisso",
    description: "Dedicação total ao sucesso dos nossos clientes, tratando cada empresa como se fosse nossa.",
  },
  {
    icon: Users,
    title: "Relacionamento",
    description: "Construímos parcerias duradouras baseadas na confiança e no atendimento humanizado.",
  },
]

const timeline = [
  {
    year: "2005",
    title: "Fundação",
    description: "A Contábil Pro foi fundada com a missão de simplificar a contabilidade para pequenas empresas.",
  },
  {
    year: "2010",
    title: "Expansão",
    description: "Ampliamos nossa equipe e começamos a atender empresas de médio porte em todo o estado.",
  },
  {
    year: "2015",
    title: "Digitalização",
    description: "Implementamos sistemas digitais para oferecer mais agilidade e segurança aos nossos clientes.",
  },
  {
    year: "2020",
    title: "Atendimento Online",
    description: "Lançamos nossa área do cliente e atendimento 100% digital, sem perder a proximidade.",
  },
  {
    year: "2024",
    title: "500+ Clientes",
    description: "Alcançamos a marca de 500 empresas atendidas, consolidando nossa posição no mercado.",
  },
]

const team = [
  {
    name: "Dr. Carlos Alberto",
    role: "Diretor e Contador",
    bio: "Formado em Ciências Contábeis pela USP, com MBA em Gestão Tributária. CRC/SP ativo há mais de 20 anos.",
    credentials: "CRC/SP 1SP123456/O-0",
  },
  {
    name: "Dra. Maria Fernanda",
    role: "Gerente Contábil",
    bio: "Especialista em contabilidade empresarial e planejamento tributário. 15 anos de experiência.",
    credentials: "CRC/SP 1SP234567/O-0",
  },
  {
    name: "Dr. Roberto Lima",
    role: "Coordenador de DP",
    bio: "Especialista em legislação trabalhista e departamento pessoal. Atua na área há 12 anos.",
    credentials: "CRC/SP 1SP345678/O-0",
  },
  {
    name: "Dra. Ana Paula",
    role: "Consultora Tributária",
    bio: "Pós-graduada em Direito Tributário. Especialista em planejamento fiscal e redução de impostos.",
    credentials: "CRC/SP 1SP456789/O-0",
  },
]

export default function SobrePage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Nossa História
            </span>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Simplificando a contabilidade há mais de 18 anos
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Nascemos com o propósito de oferecer serviços contábeis de alta qualidade, 
              com atendimento humanizado e linguagem acessível para empresas de todos os portes.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Uma história de dedicação e crescimento
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                A Contábil Pro foi fundada em 2005 pelo Dr. Carlos Alberto, contador com vasta 
                experiência no mercado, que percebeu a necessidade de um escritório de contabilidade 
                que falasse a língua do empresário brasileiro.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Ao longo dos anos, construímos uma equipe de profissionais dedicados e apaixonados 
                pelo que fazem. Investimos constantemente em tecnologia e capacitação para oferecer 
                o melhor serviço aos nossos clientes.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Hoje, atendemos mais de 500 empresas em todo o Brasil, desde MEIs até empresas de 
                grande porte, sempre com o mesmo cuidado e atenção que nos trouxeram até aqui.
              </p>
              
              <div className="mt-8 flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">CRC Ativo</p>
                    <p className="text-sm text-muted-foreground">Registro válido</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">18+ Anos</p>
                    <p className="text-sm text-muted-foreground">De experiência</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative pl-12">
                    <div className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                      {item.year.slice(2)}
                    </div>
                    <div className="rounded-lg bg-card p-4 border border-border shadow-sm">
                      <p className="text-sm font-medium text-primary">{item.year}</p>
                      <h4 className="mt-1 font-semibold text-foreground">{item.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-card p-8 shadow-lg border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground">Missão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Oferecer soluções contábeis inovadoras e personalizadas, contribuindo para o crescimento 
                sustentável dos nossos clientes, com ética, transparência e excelência em todos os serviços. 
                Queremos ser o parceiro de confiança que toda empresa precisa para prosperar.
              </p>
            </div>

            <div className="rounded-2xl bg-card p-8 shadow-lg border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground">Visão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Ser referência em assessoria contábil no Brasil, reconhecida pela qualidade dos serviços, 
                inovação tecnológica e pelo relacionamento de confiança com nossos clientes. Buscamos 
                transformar a percepção de que contabilidade é complicada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">Nossos Valores</h2>
            <p className="mt-4 text-muted-foreground">
              Os princípios que guiam todas as nossas ações e decisões.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/50" id="equipe">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Nossa Equipe
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Profissionais especializados
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Nossa equipe é formada por contadores e especialistas com vasta experiência, 
              todos devidamente registrados no CRC.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="rounded-2xl bg-card p-6 border border-border shadow-sm text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary font-serif font-bold text-2xl">
                  {member.name.split(" ").slice(1).map((n) => n[0]).join("")}
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary font-medium">{member.role}</p>
                <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
                <p className="mt-3 text-xs text-muted-foreground/70">{member.credentials}</p>
                <div className="mt-4 flex justify-center gap-3">
                  <button className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </button>
                  <button className="text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground">
            Quer fazer parte da nossa história?
          </h2>
          <p className="mt-4 text-primary-foreground/90">
            Entre em contato e descubra como podemos ajudar sua empresa a crescer.
          </p>
          <div className="mt-8">
            <Link href="https://wa.me/5511999999999" target="_blank">
              <Button size="lg" variant="secondary" className="gap-2">
                <Phone className="h-5 w-5" />
                Fale Conosco
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
