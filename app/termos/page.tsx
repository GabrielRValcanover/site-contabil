"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FileText } from "lucide-react"
import { staggerContainer, fadeInUp, scaleIn } from "@/components/animated/motion-wrapper"

export default function TermosPage() {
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
              <FileText className="h-4 w-4 mr-2" />
              Legal
            </motion.span>
            
            <motion.h1 
              className="font-serif text-4xl font-bold tracking-tight text-foreground"
              variants={fadeInUp}
            >
              Termos de Uso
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
                <h2 className="text-xl font-semibold text-foreground mb-4">1. Aceitação dos Termos</h2>
                <p className="leading-relaxed">
                  Ao acessar e utilizar o site e os serviços da Contábil Pro, você concorda com estes 
                  Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve 
                  utilizar nossos serviços.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">2. Descrição dos Serviços</h2>
                <p className="leading-relaxed">
                  A Contábil Pro oferece serviços de contabilidade, assessoria fiscal, departamento pessoal, 
                  consultoria tributária e serviços correlatos. Os detalhes específicos de cada serviço 
                  são definidos em contrato individual com cada cliente.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">3. Obrigações do Cliente</h2>
                <p className="leading-relaxed">O cliente se compromete a:</p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Fornecer informações verdadeiras e completas</li>
                  <li>Entregar documentos nos prazos estabelecidos</li>
                  <li>Manter seus dados cadastrais atualizados</li>
                  <li>Comunicar imediatamente qualquer alteração na empresa</li>
                  <li>Efetuar o pagamento dos serviços nas datas acordadas</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">4. Obrigações da Contábil Pro</h2>
                <p className="leading-relaxed">A Contábil Pro se compromete a:</p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Prestar os serviços com diligência e competência profissional</li>
                  <li>Manter sigilo sobre as informações do cliente</li>
                  <li>Cumprir os prazos legais das obrigações acessórias</li>
                  <li>Manter equipe qualificada e atualizada</li>
                  <li>Comunicar ao cliente sobre alterações na legislação que o afetem</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">5. Limitação de Responsabilidade</h2>
                <p className="leading-relaxed">
                  A Contábil Pro não se responsabiliza por:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Informações incorretas ou incompletas fornecidas pelo cliente</li>
                  <li>Documentos entregues fora do prazo</li>
                  <li>Decisões tomadas pelo cliente contrárias às recomendações da contabilidade</li>
                  <li>Problemas decorrentes de instabilidade nos sistemas governamentais</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">6. Propriedade Intelectual</h2>
                <p className="leading-relaxed">
                  Todo o conteúdo deste site, incluindo textos, imagens, logotipos e materiais, 
                  é de propriedade da Contábil Pro e está protegido por leis de direitos autorais. 
                  É proibida a reprodução sem autorização prévia.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">7. Área do Cliente</h2>
                <p className="leading-relaxed">
                  O acesso à Área do Cliente é pessoal e intransferível. O cliente é responsável por 
                  manter suas credenciais em sigilo e deve comunicar imediatamente qualquer uso não 
                  autorizado de sua conta.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">8. Pagamentos e Cancelamento</h2>
                <p className="leading-relaxed">
                  Os valores e condições de pagamento são definidos em contrato. O cancelamento deve 
                  ser solicitado com antecedência mínima de 30 dias. Serviços já executados não são 
                  passíveis de reembolso.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">9. Alterações nos Termos</h2>
                <p className="leading-relaxed">
                  A Contábil Pro pode alterar estes Termos de Uso a qualquer momento. As alterações 
                  entram em vigor após publicação no site. O uso continuado dos serviços após as 
                  alterações constitui aceitação dos novos termos.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">10. Foro</h2>
                <p className="leading-relaxed">
                  Fica eleito o foro da comarca de São Paulo/SP para dirimir quaisquer questões 
                  oriundas destes Termos de Uso, com renúncia a qualquer outro, por mais privilegiado que seja.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">11. Contato</h2>
                <p className="leading-relaxed">
                  Para dúvidas sobre estes Termos de Uso, entre em contato:
                </p>
                <ul className="list-none mt-2 space-y-1">
                  <li><strong className="text-foreground">E-mail:</strong> contato@contabilpro.com.br</li>
                  <li><strong className="text-foreground">Telefone:</strong> (11) 99999-9999</li>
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
