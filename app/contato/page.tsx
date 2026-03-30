"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import Link from "next/link"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Send,
  CheckCircle
} from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Telefone",
    value: "(11) 99999-9999",
    href: "tel:+5511999999999",
    description: "Ligue para nós",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "(11) 99999-9999",
    href: "https://wa.me/5511999999999",
    description: "Resposta rápida",
  },
  {
    icon: Mail,
    title: "E-mail",
    value: "contato@contabilpro.com.br",
    href: "mailto:contato@contabilpro.com.br",
    description: "Envie uma mensagem",
  },
  {
    icon: Clock,
    title: "Horário",
    value: "Seg-Sex: 8h às 18h",
    href: null,
    description: "Atendimento comercial",
  },
]

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsLoading(false)
    setIsSubmitted(true)
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
    })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Contato
            </span>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Fale conosco
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Estamos prontos para ajudar você e sua empresa. Entre em contato 
              pelo canal de sua preferência ou preencha o formulário abaixo.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="rounded-xl bg-card p-6 border border-border shadow-sm text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <info.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{info.title}</h3>
                {info.href ? (
                  <Link
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    className="mt-1 block text-primary hover:underline"
                  >
                    {info.value}
                  </Link>
                ) : (
                  <p className="mt-1 text-foreground">{info.value}</p>
                )}
                <p className="mt-1 text-sm text-muted-foreground">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
                Envie uma mensagem
              </h2>
              <p className="text-muted-foreground mb-8">
                Preencha o formulário e retornaremos o mais breve possível.
              </p>

              {isSubmitted ? (
                <div className="rounded-xl bg-primary/5 p-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">
                    Mensagem enviada!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Recebemos sua mensagem e entraremos em contato em breve.
                  </p>
                  <Button
                    className="mt-6"
                    variant="outline"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Enviar outra mensagem
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Nome completo *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        E-mail *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Telefone *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                        Empresa
                      </label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Nome da sua empresa"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Assunto *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="contabilidade">Contabilidade Empresarial</option>
                      <option value="abertura">Abertura de Empresa</option>
                      <option value="ir">Imposto de Renda</option>
                      <option value="dp">Departamento Pessoal</option>
                      <option value="tributaria">Consultoria Tributária</option>
                      <option value="orcamento">Solicitar Orçamento</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Mensagem *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Como podemos ajudar você?"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full gap-2" disabled={isLoading}>
                    {isLoading ? (
                      <>Enviando...</>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Enviar mensagem
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Map & Address */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
                Nossa localização
              </h2>
              <p className="text-muted-foreground mb-8">
                Visite nosso escritório ou entre em contato online.
              </p>

              {/* Map */}
              <div className="rounded-xl overflow-hidden border border-border shadow-sm h-[300px] bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975577657247!2d-46.65390492375898!3d-23.563273661619596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1709830800000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da Contábil Pro"
                />
              </div>

              {/* Address Card */}
              <div className="mt-6 rounded-xl bg-card p-6 border border-border shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Endereço</h3>
                    <p className="mt-1 text-muted-foreground">
                      Rua das Empresas, 123 - Sala 501<br />
                      Centro - São Paulo/SP<br />
                      CEP: 01310-100
                    </p>
                    <Link
                      href="https://maps.google.com/?q=Av.+Paulista,+São+Paulo"
                      target="_blank"
                      className="mt-3 inline-flex items-center text-sm text-primary hover:underline"
                    >
                      Abrir no Google Maps
                    </Link>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="mt-6 rounded-xl bg-primary p-6 text-primary-foreground">
                <h3 className="font-semibold text-lg">Prefere falar agora?</h3>
                <p className="mt-2 text-primary-foreground/90">
                  Nosso time está disponível para atendê-lo pelo WhatsApp.
                </p>
                <Link href="https://wa.me/5511999999999" target="_blank">
                  <Button variant="secondary" className="mt-4 gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Chamar no WhatsApp
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
