import Link from "next/link"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from "lucide-react"

const navigation = {
  servicos: [
    { name: "Contabilidade Empresarial", href: "/servicos#empresarial" },
    { name: "Abertura de Empresas", href: "/servicos#abertura" },
    { name: "Imposto de Renda", href: "/servicos#irpf" },
    { name: "Departamento Pessoal", href: "/servicos#dp" },
    { name: "Consultoria Tributária", href: "/servicos#tributaria" },
  ],
  empresa: [
    { name: "Sobre Nós", href: "/sobre" },
    { name: "Nossa Equipe", href: "/sobre#equipe" },
    { name: "Blog", href: "/blog" },
    { name: "Contato", href: "/contato" },
  ],
  legal: [
    { name: "Política de Privacidade", href: "/privacidade" },
    { name: "Termos de Uso", href: "/termos" },
  ],
  social: [
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "LinkedIn", href: "#", icon: Linkedin },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-xl">C</span>
              </div>
              <span className="font-serif text-xl font-semibold">
                Contábil Pro
              </span>
            </Link>
            <p className="mt-4 text-sm text-background/70 leading-relaxed">
              Simplificando sua contabilidade desde 2005. Assessoria completa para sua empresa crescer com segurança.
            </p>
            <div className="mt-6 space-y-3 text-sm text-background/70">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>contato@contabilpro.com.br</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>Rua das Empresas, 123<br />Centro - São Paulo/SP</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Seg-Sex: 8h às 18h</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">
              Serviços
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.servicos.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">
              Empresa
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.empresa.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <h3 className="mt-8 text-sm font-semibold tracking-wider uppercase">
              Redes Sociais
            </h3>
            <div className="mt-4 flex gap-4">
              {navigation.social.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-background/70 hover:text-primary transition-colors"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-background/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-background/50">
              &copy; {new Date().getFullYear()} Contábil Pro. Todos os direitos reservados.
            </p>
            <div className="text-xs text-background/50 text-center md:text-right">
              <p>CNPJ: 00.000.000/0001-00</p>
              <p>CRC/SP: 2SP000000/O-0</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
