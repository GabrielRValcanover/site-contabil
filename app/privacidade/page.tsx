"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Shield } from "lucide-react"
import { staggerContainer, fadeInUp, scaleIn } from "@/components/animated/motion-wrapper"

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WhatsAppButton />
      
      <main className="pt-32 pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span 
              className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4"
              variants={scaleIn}
            >
              <Shield className="h-4 w-4 mr-2" />
              Legal
            </motion.span>
            
            <motion.h1 
              className="font-serif text-4xl font-bold tracking-tight text-foreground"
              variants={fadeInUp}
            >
              Política de Privacidade
            </motion.h1>
            
            <motion.p 
              className="mt-4 text-muted-foreground"
              variants={fadeInUp}
            >
              Última atualização: Janeiro de 2024
            </motion.p>
          </motion.div>

          <motion.div 
            className="mt-12 prose prose-gray max-w-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="space-y-8 text-muted-foreground">
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">1. Informações que Coletamos</h2>
                <p className="leading-relaxed">
                  A Contábil Pro coleta informações que você nos fornece diretamente, como nome, e-mail, telefone, 
                  CNPJ/CPF e outras informações necessárias para a prestação dos nossos serviços contábeis. 
                  Também coletamos dados automaticamente quando você acessa nosso site, como endereço IP, 
                  tipo de navegador e páginas visitadas.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">2. Uso das Informações</h2>
                <p className="leading-relaxed">Utilizamos suas informações para:</p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Prestar os serviços contábeis contratados</li>
                  <li>Enviar comunicações relevantes sobre sua conta</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                  <li>Melhorar nossos serviços e experiência do usuário</li>
                  <li>Enviar informações sobre novidades e atualizações fiscais (com seu consentimento)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">3. Compartilhamento de Dados</h2>
                <p className="leading-relaxed">
                  Não vendemos suas informações pessoais. Podemos compartilhar dados apenas com:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Órgãos governamentais quando exigido por lei (Receita Federal, prefeituras, etc.)</li>
                  <li>Parceiros de tecnologia que nos auxiliam na prestação dos serviços</li>
                  <li>Profissionais autorizados da nossa equipe</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">4. Segurança dos Dados</h2>
                <p className="leading-relaxed">
                  Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações, 
                  incluindo criptografia de dados, controle de acesso e backups regulares. No entanto, nenhum 
                  sistema é 100% seguro, e não podemos garantir segurança absoluta.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">5. Seus Direitos</h2>
                <p className="leading-relaxed">
                  De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Acessar seus dados pessoais</li>
                  <li>Corrigir dados incompletos ou incorretos</li>
                  <li>Solicitar a exclusão de dados (quando aplicável)</li>
                  <li>Revogar consentimento para tratamento de dados</li>
                  <li>Solicitar portabilidade dos dados</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">6. Retenção de Dados</h2>
                <p className="leading-relaxed">
                  Mantemos suas informações pelo tempo necessário para prestar os serviços e cumprir 
                  obrigações legais. Documentos contábeis e fiscais são mantidos pelos prazos estabelecidos 
                  na legislação brasileira (geralmente 5 anos após o término do contrato).
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">7. Cookies</h2>
                <p className="leading-relaxed">
                  Utilizamos cookies para melhorar sua experiência em nosso site. Você pode configurar 
                  seu navegador para recusar cookies, mas isso pode afetar algumas funcionalidades.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">8. Contato</h2>
                <p className="leading-relaxed">
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
                </p>
                <ul className="list-none mt-2 space-y-1">
                  <li><strong className="text-foreground">E-mail:</strong> privacidade@contabilpro.com.br</li>
                  <li><strong className="text-foreground">Telefone:</strong> (11) 99999-9999</li>
                  <li><strong className="text-foreground">Endereço:</strong> Av. Paulista, 1000 - São Paulo/SP</li>
                </ul>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
