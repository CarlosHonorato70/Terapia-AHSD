import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function PrivacyPolicy() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-lg">
              ✨
            </div>
            <span className="font-bold text-slate-900 text-lg">AHSD Terapia</span>
          </div>
          <button onClick={() => navigate("/")} className="flex items-center gap-2 text-teal-600 hover:text-teal-700">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-slate-900 mb-4">Política de Privacidade</h1>
            <p className="text-slate-600 mb-12">Última atualização: Novembro de 2025</p>

            <div className="prose prose-slate max-w-none space-y-8">
              {/* Introdução */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">1. Introdução</h2>
                <p className="text-slate-700 leading-relaxed">
                  A <strong>AHSD Terapia</strong>, doravante referida como "nós", "nosso" ou "empresa", está comprometida em proteger sua privacidade e garantir que você tenha uma experiência positiva em nosso site e ao utilizar nossos serviços terapêuticos. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações pessoais, em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018).
                </p>
              </section>

              {/* Dados Coletados */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">2. Informações que Coletamos</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Coletamos informações de várias formas, incluindo:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li><strong>Informações de Contato:</strong> Nome, email, telefone e endereço fornecidos voluntariamente através de formulários de contato ou agendamento.</li>
                  <li><strong>Informações de Saúde:</strong> Histórico médico e psicológico relevante compartilhado durante consultas terapêuticas (protegido por sigilo profissional).</li>
                  <li><strong>Informações de Navegação:</strong> Dados sobre como você interage com nosso site, incluindo páginas visitadas, tempo gasto e cliques (através de cookies e analytics).</li>
                  <li><strong>Informações de Pagamento:</strong> Dados de transações financeiras processados através de plataformas de pagamento seguras (nunca armazenamos números de cartão).</li>
                  <li><strong>Informações de Dispositivo:</strong> Tipo de dispositivo, navegador, endereço IP e sistema operacional.</li>
                </ul>
              </section>

              {/* Base Legal */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">3. Base Legal para Tratamento de Dados (LGPD)</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Conforme a LGPD, tratamos seus dados pessoais com base nas seguintes fundamentações legais:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li><strong>Consentimento:</strong> Você consentiu explicitamente no tratamento de seus dados (pode ser revogado a qualquer momento).</li>
                  <li><strong>Contrato:</strong> O tratamento é necessário para executar um contrato do qual você é parte (agendamento e prestação de serviços terapêuticos).</li>
                  <li><strong>Obrigação Legal:</strong> Cumprimento de obrigações legais e regulatórias aplicáveis.</li>
                  <li><strong>Interesse Legítimo:</strong> Proteção de direitos, segurança e interesses legítimos da empresa e dos usuários.</li>
                  <li><strong>Proteção à Saúde:</strong> Proteção da saúde em contexto de serviços de saúde mental (Art. 7º, II da LGPD).</li>
                </ul>
              </section>

              {/* Uso de Dados */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">4. Como Usamos Suas Informações</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Utilizamos as informações coletadas para:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Fornecer e melhorar nossos serviços terapêuticos.</li>
                  <li>Processar agendamentos e consultas.</li>
                  <li>Enviar confirmações, lembretes e comunicações relacionadas aos serviços.</li>
                  <li>Responder a suas dúvidas e solicitações.</li>
                  <li>Melhorar a experiência do usuário em nosso site.</li>
                  <li>Cumprir obrigações legais e regulatórias.</li>
                  <li>Prevenir fraude e atividades ilícitas.</li>
                  <li>Análise de dados para melhorar nossos serviços (dados anonimizados).</li>
                </ul>
              </section>

              {/* Compartilhamento */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">5. Compartilhamento de Dados</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Seus dados pessoais <strong>não são compartilhados com terceiros</strong>, exceto:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li><strong>Prestadores de Serviço:</strong> Empresas que nos auxiliam na operação do site e prestação de serviços (hospedagem, email, analytics), sob acordo de confidencialidade.</li>
                  <li><strong>Requisição Legal:</strong> Quando exigido por lei, ordem judicial ou autoridades competentes.</li>
                  <li><strong>Proteção de Direitos:</strong> Para proteger direitos, privacidade, segurança ou propriedade da empresa e usuários.</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Informações de saúde e histórico terapêutico são protegidas pelo sigilo profissional e nunca são compartilhadas sem consentimento explícito, exceto por exigência legal.
                </p>
              </section>

              {/* Segurança */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">6. Segurança de Dados</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Implementamos medidas técnicas e organizacionais robustas para proteger seus dados pessoais contra acesso não autorizado, alteração, divulgação ou destruição:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Criptografia SSL/TLS para transmissão de dados.</li>
                  <li>Firewalls e sistemas de detecção de intrusão.</li>
                  <li>Controle de acesso baseado em função (RBAC).</li>
                  <li>Backup regular de dados.</li>
                  <li>Treinamento de segurança para equipe.</li>
                  <li>Auditorias de segurança periódicas.</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Embora implementemos medidas de segurança robustas, nenhum sistema é completamente seguro. Você é responsável por manter a confidencialidade de suas credenciais de acesso.
                </p>
              </section>

              {/* Retenção */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">7. Retenção de Dados</h2>
                <p className="text-slate-700 leading-relaxed">
                  Retemos seus dados pessoais pelo tempo necessário para fornecer nossos serviços e cumprir obrigações legais. Especificamente:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700 mt-4">
                  <li><strong>Dados de Contato:</strong> Mantidos enquanto você for cliente e por 2 anos após o término do relacionamento.</li>
                  <li><strong>Registros Terapêuticos:</strong> Mantidos por 7 anos conforme exigência legal para profissionais de saúde.</li>
                  <li><strong>Dados de Navegação:</strong> Mantidos por até 12 meses para análise e segurança.</li>
                  <li><strong>Dados de Pagamento:</strong> Mantidos conforme exigência legal (mínimo 5 anos).</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Após o período de retenção, os dados são deletados ou anonimizados de forma segura.
                </p>
              </section>

              {/* Direitos LGPD */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">8. Seus Direitos sob a LGPD</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Você possui os seguintes direitos em relação aos seus dados pessoais:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li><strong>Acesso:</strong> Direito de acessar quais dados pessoais possuímos sobre você.</li>
                  <li><strong>Correção:</strong> Direito de corrigir dados imprecisos ou incompletos.</li>
                  <li><strong>Exclusão:</strong> Direito de solicitar a exclusão de seus dados (direito ao esquecimento).</li>
                  <li><strong>Portabilidade:</strong> Direito de receber seus dados em formato estruturado e portável.</li>
                  <li><strong>Oposição:</strong> Direito de se opor ao tratamento de seus dados.</li>
                  <li><strong>Revogação de Consentimento:</strong> Direito de revogar consentimento previamente dado.</li>
                  <li><strong>Informação:</strong> Direito de ser informado sobre como seus dados são tratados.</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Para exercer qualquer desses direitos, entre em contato conosco através do email <strong>psicarloshonorato@gmail.com</strong> ou telefone <strong>(61) 98178-9911</strong>. Responderemos em até 15 dias úteis.
                </p>
              </section>

              {/* Cookies */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">9. Cookies e Tecnologias de Rastreamento</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Nosso site utiliza cookies e tecnologias similares para:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Melhorar a experiência do usuário.</li>
                  <li>Analisar padrões de uso do site.</li>
                  <li>Lembrar preferências do usuário.</li>
                  <li>Rastrear conversões e efetividade de marketing.</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Você pode controlar cookies através das configurações do seu navegador. Desabilitar cookies pode afetar a funcionalidade do site.
                </p>
              </section>

              {/* Menores */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">10. Proteção de Menores</h2>
                <p className="text-slate-700 leading-relaxed">
                  Nossos serviços são destinados a adultos. Não coletamos intencionalmente dados de menores de 18 anos. Se descobrirmos que coletamos dados de menores sem consentimento dos pais/responsáveis, deletaremos imediatamente. Se você é menor de 18 anos, não use nosso site.
                </p>
              </section>

              {/* Terceiros */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">11. Links para Terceiros</h2>
                <p className="text-slate-700 leading-relaxed">
                  Nosso site pode conter links para sites de terceiros. Não somos responsáveis pelas práticas de privacidade desses sites. Recomendamos ler as políticas de privacidade de qualquer site de terceiro antes de fornecer informações pessoais.
                </p>
              </section>

              {/* Encarregado */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">12. Encarregado de Proteção de Dados (DPO)</h2>
                <p className="text-slate-700 leading-relaxed">
                  Para questões relacionadas à proteção de dados e LGPD, você pode entrar em contato com nosso Encarregado de Proteção de Dados:
                </p>
                <div className="bg-teal-50 p-6 rounded-lg mt-4 border border-teal-200">
                  <p className="text-slate-700"><strong>Email:</strong> psicarloshonorato@gmail.com</p>
                  <p className="text-slate-700"><strong>Telefone:</strong> (61) 98178-9911</p>
                </div>
              </section>

              {/* Alterações */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">13. Alterações a Esta Política</h2>
                <p className="text-slate-700 leading-relaxed">
                  Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas práticas, tecnologia ou legislação. Notificaremos você sobre alterações significativas através de email ou aviso destacado em nosso site. Seu uso continuado do site após alterações constitui aceitação da Política atualizada.
                </p>
              </section>

              {/* Contato */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">14. Entre em Contato Conosco</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados pessoais, entre em contato conosco:
                </p>
                <div className="bg-teal-50 p-6 rounded-lg border border-teal-200">
                  <p className="text-slate-700 mb-2"><strong>AHSD Terapia - Terapia Especializada para Adultos Superdotados</strong></p>
                  <p className="text-slate-700 mb-2"><strong>Profissional:</strong> Carlos Honorato</p>
                  <p className="text-slate-700 mb-2"><strong>CRP:</strong> 01/27548</p>
                  <p className="text-slate-700 mb-2"><strong>Email:</strong> psicarloshonorato@gmail.com</p>
                  <p className="text-slate-700 mb-2"><strong>Telefone:</strong> (61) 98178-9911</p>
                  <p className="text-slate-700"><strong>Localização:</strong> Brasília, DF</p>
                </div>
              </section>

              {/* Conformidade */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">15. Conformidade com Legislação Aplicável</h2>
                <p className="text-slate-700 leading-relaxed">
                  Esta Política de Privacidade está em conformidade com:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700 mt-4">
                  <li>Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018)</li>
                  <li>Código de Ética Profissional de Psicólogos (CFP)</li>
                  <li>Lei do Sigilo Profissional (Lei nº 5.250/1967)</li>
                  <li>Regulamentações de Proteção de Dados Internacionais (GDPR, onde aplicável)</li>
                </ul>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 p-8 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg border border-teal-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Concordo com esta Política</h3>
              <p className="text-slate-700 mb-6">
                Ao usar nosso site e serviços, você concorda com os termos desta Política de Privacidade. Se não concordar com alguma parte, por favor, não use nossos serviços.
              </p>
              <button onClick={() => navigate("/")} className="inline-block">
                <Button className="bg-teal-600 hover:bg-teal-700">
                  Voltar para Home
                </Button>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h4 className="font-bold text-white mb-4">AHSD Terapia</h4>
                <p className="text-sm">Terapia especializada para adultos superdotados baseada em evidências científicas.</p>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Links Rápidos</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/" className="hover:text-teal-400 transition">Home</a></li>
                  <li><a href="/blog" className="hover:text-teal-400 transition">Blog</a></li>
                  <li><a href="/privacy-policy" className="hover:text-teal-400 transition">Política de Privacidade</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Contato</h4>
                <p className="text-sm mb-2">Email: psicarloshonorato@gmail.com</p>
                <p className="text-sm mb-2">Telefone: (61) 98178-9911</p>
                <p className="text-sm">CRP: 01/27548</p>
              </div>
            </div>
            <div className="border-t border-slate-700 pt-8 text-center text-sm">
              <p>&copy; 2025 AHSD Terapia. Todos os direitos reservados. | <a href="/privacy-policy" className="hover:text-teal-400 transition">Política de Privacidade</a></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
