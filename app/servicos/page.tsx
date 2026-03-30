import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  Building2, 
  FileText, 
  Calculator, 
  Users, 
  TrendingUp,
  CheckCircle,
  Phone,
  ArrowRight
} from "lucide-react"

export const metadata = {
  title: "Serviços | Contábil Pro",
  description: "Conheça nossos serviços de contabilidade empresarial, abertura de empresas, imposto de renda, departamento pessoal e consultoria tributária.",
}

const services = [
  {
    id: "empresarial",
    icon: Building2,
    name: "Contabilidade Empresarial",
    subtitle: "Gestão contábil completa para sua empresa",
    description: "Cuidamos de toda a parte contábil da sua empresa para que você possa focar no crescimento do seu negócio. Nossa equipe acompanha de perto todas as movimentações financeiras.",
    features: [
      "Escrituração contábil completa",
      "Balanços e demonstrativos financeiros",
      "Relatórios gerenciais personalizados",
      "Análise de custos e despesas",
      "Conciliação bancária",
      "Controle de estoque contábil",
      "Atendimento a auditorias",
      "Obrigações acessórias (SPED, ECD, ECF)",
    ],
    benefits: [
      "Tomada de decisão baseada em dados reais",
      "Conformidade com a legislação",
      "Redução de riscos fiscais",
      "Visão clara da saúde financeira",
    ],
  },
  {
    id: "abertura",
    icon: FileText,
    name: "Abertura de Empresas",
    subtitle: "Do CNPJ ao alvará, cuidamos de tudo",
    description: "Abrir uma empresa pode parecer complicado, mas com a gente é simples! Cuidamos de toda a documentação e burocracia para você começar a empreender o mais rápido possível.",
    features: [
      "Escolha do tipo societário ideal",
      "Registro na Junta Comercial",
      "Obtenção do CNPJ",
      "Inscrição Estadual e Municipal",
      "Alvará de funcionamento",
      "Registro em órgãos de classe",
      "Escolha do regime tributário",
      "Orientação para início das atividades",
    ],
    benefits: [
      "Processo ágil e descomplicado",
      "Escolha do melhor enquadramento",
      "Economia desde o início",
      "Suporte completo pós-abertura",
    ],
  },
  {
    id: "irpf",
    icon: Calculator,
    name: "Imposto de Renda",
    subtitle: "Declaração completa para PF e PJ",
    description: "Deixe sua declaração de Imposto de Renda com quem entende. Analisamos sua situação para garantir a maior restituição possível, sempre dentro da lei.",
    features: [
      "Declaração de IR Pessoa Física",
      "Declaração de IR Pessoa Jurídica",
      "Análise de rendimentos e deduções",
      "Carnê-Leão para autônomos",
      "Ganho de capital",
      "Investimentos e aplicações",
      "Retificação de declarações",
      "Acompanhamento junto à Receita Federal",
    ],
    benefits: [
      "Maior restituição possível",
      "Sem dor de cabeça com a Receita",
      "Documentação organizada",
      "Orientação fiscal para o próximo ano",
    ],
  },
  {
    id: "dp",
    icon: Users,
    name: "Departamento Pessoal",
    subtitle: "Folha de pagamento e rotinas trabalhistas",
    description: "Cuide bem dos seus colaboradores com uma gestão de pessoal eficiente. Processamos toda a folha de pagamento e cuidamos das obrigações trabalhistas da sua empresa.",
    features: [
      "Folha de pagamento mensal",
      "Admissões e rescisões",
      "Férias e 13º salário",
      "Encargos trabalhistas (FGTS, INSS)",
      "Obrigações acessórias (eSocial, CAGED)",
      "Gestão de benefícios",
      "Homologações",
      "Consultoria trabalhista",
    ],
    benefits: [
      "Funcionários satisfeitos",
      "Conformidade com a CLT",
      "Redução de riscos trabalhistas",
      "Processos sempre em dia",
    ],
  },
  {
    id: "tributaria",
    icon: TrendingUp,
    name: "Consultoria Tributária",
    subtitle: "Pague menos impostos de forma legal",
    description: "Nossos especialistas analisam sua empresa e identificam oportunidades para reduzir a carga tributária de forma legal e segura. Planejamento estratégico para você economizar.",
    features: [
      "Planejamento tributário estratégico",
      "Análise de regime tributário",
      "Recuperação de créditos fiscais",
      "Revisão de tributos pagos",
      "Consultoria em operações especiais",
      "Defesas em autos de infração",
      "Parcelamentos fiscais",
      "Acompanhamento de fiscalizações",
    ],
    benefits: [
      "Economia real de impostos",
      "Segurança jurídica",
      "Aproveitamento de incentivos",
      "Competitividade no mercado",
    ],
  },
]

export default function ServicosPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Nossos Serviços
            </span>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Soluções completas em contabilidade
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Oferecemos uma gama completa de serviços contábeis, com linguagem clara 
              e atendimento humanizado. Encontre a solução ideal para o seu negócio.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                id={service.id}
                className="scroll-mt-24"
              >
                <div className={`grid gap-12 lg:grid-cols-2 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-foreground">
                          {service.name}
                        </h2>
                        <p className="text-primary font-medium">{service.subtitle}</p>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {service.description}
                    </p>

                    <div className="mt-8">
                      <h4 className="font-semibold text-foreground mb-4">Benefícios:</h4>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {service.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                            <span className="text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <Link href="https://wa.me/5511999999999" target="_blank">
                        <Button className="gap-2">
                          <Phone className="h-4 w-4" />
                          Solicitar orçamento
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* Features Card */}
                  <div className={`rounded-2xl bg-card p-8 border border-border shadow-lg ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <h4 className="font-semibold text-foreground mb-6">O que está incluso:</h4>
                    <ul className="space-y-4">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {index < services.length - 1 && (
                  <div className="mt-24 border-b border-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-20 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary p-8 md:p-12 text-center">
            <h2 className="font-serif text-3xl font-bold text-primary-foreground">
              Precisa de um orçamento?
            </h2>
            <p className="mt-4 text-primary-foreground/90 max-w-2xl mx-auto">
              Cada empresa é única e merece uma solução personalizada. Entre em contato 
              para receber uma proposta adequada às suas necessidades.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="https://wa.me/5511999999999" target="_blank">
                <Button size="lg" variant="secondary" className="gap-2">
                  <Phone className="h-5 w-5" />
                  Falar pelo WhatsApp
                </Button>
              </Link>
              <Link href="/contato">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="gap-2 bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  Enviar mensagem
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
