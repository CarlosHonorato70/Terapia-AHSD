import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function TermsOfService() {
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
            <h1 className="text-5xl font-bold text-slate-900 mb-4">Termos de Serviço</h1>
            <p className="text-slate-600 mb-12">Última atualização: Novembro de 2025</p>

            <div className="prose prose-slate max-w-none space-y-8">
              {/* Introdução */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">1. Introdução e Aceitação dos Termos</h2>
                <p className="text-slate-700 leading-relaxed">
                  Bem-vindo aos serviços de terapia especializada oferecidos por <strong>Carlos Honorato</strong>, psicólogo clínico registrado no Conselho Regional de Psicologia (CRP 01/27548), doravante referido como "Terapeuta". Ao acessar nosso site, agendar uma consulta ou utilizar nossos serviços terapêuticos, você concorda em estar vinculado por estes Termos de Serviço. Se você não concorda com qualquer parte destes termos, por favor, não utilize nossos serviços.
                </p>
              </section>

              {/* Natureza dos Serviços */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">2. Natureza dos Serviços Terapêuticos</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Os serviços oferecidos pela AHSD Terapia consistem em:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Consultas terapêuticas individuais para adultos superdotados (AHSD)</li>
                  <li>Abordagem baseada em Validação, Integração e Potencialização (VIP) integrada com Teoria da Emoção Construída (TEC)</li>
                  <li>Orientação profissional e apoio emocional</li>
                  <li>Acompanhamento terapêutico contínuo</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  <strong>Importante:</strong> Os serviços terapêuticos não substituem atendimento médico emergencial ou tratamento psiquiátrico. Em caso de crise ou risco de autolesão, procure imediatamente um serviço de emergência (SAMU 192 ou pronto-socorro).
                </p>
              </section>

              {/* Elegibilidade */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">3. Elegibilidade e Requisitos</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Para utilizar nossos serviços, você deve:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Ser maior de 18 anos de idade</li>
                  <li>Ter capacidade legal para celebrar contratos</li>
                  <li>Fornecer informações precisas e completas durante o agendamento</li>
                  <li>Aceitar a abordagem terapêutica baseada em VIP e TEC</li>
                  <li>Estar disposto a participar ativamente do processo terapêutico</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  O Terapeuta se reserva o direito de recusar atendimento se julgar que não pode oferecer o melhor cuidado possível ou se houver conflito de interesse.
                </p>
              </section>

              {/* Agendamento */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">4. Agendamento de Consultas</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  As consultas podem ser agendadas através de:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Plataforma Calendly (agendamento online)</li>
                  <li>WhatsApp: (61) 98178-9911</li>
                  <li>Email: psicarloshonorato@gmail.com</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Ao agendar uma consulta, você concorda em:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700 mt-2">
                  <li>Fornecer informações de contato precisas</li>
                  <li>Confirmar sua presença com antecedência</li>
                  <li>Cumprir os horários agendados</li>
                  <li>Informar sobre cancelamentos com a devida antecedência</li>
                </ul>
              </section>

              {/* Cancelamento e Reembolso */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">5. Política de Cancelamento e Reembolso</h2>
                
                <div className="bg-teal-50 p-6 rounded-lg border border-teal-200 mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Cancelamento por Parte do Cliente</h3>
                  <ul className="list-disc list-inside space-y-2 text-slate-700">
                    <li><strong>Cancelamento com 48 horas de antecedência:</strong> Reembolso integral (100%) da consulta</li>
                    <li><strong>Cancelamento com 24-48 horas de antecedência:</strong> Reembolso de 50% do valor da consulta</li>
                    <li><strong>Cancelamento com menos de 24 horas ou não comparecimento:</strong> Sem reembolso. A consulta será considerada como utilizada.</li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200 mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Cancelamento por Parte do Terapeuta</h3>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Em caso de cancelamento por parte do Terapeuta (por motivos de saúde, emergência ou indisponibilidade), você terá direito a:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700">
                    <li>Reembolso integral da consulta, OU</li>
                    <li>Reagendamento para outra data sem custo adicional</li>
                  </ul>
                </div>

                <p className="text-slate-700 leading-relaxed">
                  <strong>Processamento de Reembolsos:</strong> Reembolsos serão processados dentro de 5-10 dias úteis através do mesmo método de pagamento utilizado na compra. Você receberá confirmação por email.
                </p>
              </section>

              {/* Faltas */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">6. Política de Faltas (No-Show)</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Entendemos que às vezes situações inesperadas surgem. No entanto, para manter a qualidade do serviço e respeitar o tempo de outros clientes:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li><strong>Primeira falta:</strong> Aviso educativo e possibilidade de reagendamento</li>
                  <li><strong>Segunda falta:</strong> Cobrança de 50% do valor da consulta</li>
                  <li><strong>Terceira falta:</strong> Cobrança integral da consulta e possível encerramento do relacionamento terapêutico</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Se você não conseguir comparecer, por favor, cancele com antecedência para evitar cobranças.
                </p>
              </section>

              {/* Pagamento */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">7. Pagamento e Preços</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Os preços das consultas serão informados no momento do agendamento. Você concorda em:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Pagar o valor integral da consulta no momento do agendamento ou conforme acordado</li>
                  <li>Fornecer informações de pagamento precisas e válidas</li>
                  <li>Ser responsável por qualquer taxa bancária ou de processamento</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  <strong>Métodos de Pagamento:</strong> PIX, transferência bancária, cartão de crédito (quando aplicável) ou outras formas acordadas previamente.
                </p>
              </section>

              {/* Sigilo Profissional */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">8. Sigilo Profissional e Confidencialidade</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  O Terapeuta está vinculado pelo sigilo profissional conforme código de ética do Conselho Federal de Psicologia (CFP). Isso significa:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Todas as informações compartilhadas em sessão são confidenciais</li>
                  <li>Nenhuma informação será divulgada a terceiros sem seu consentimento escrito, exceto por exigência legal</li>
                  <li>Registros de sessão são mantidos em segurança e acessíveis apenas ao Terapeuta</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  <strong>Exceções ao Sigilo:</strong> O Terapeuta pode quebrar o sigilo em situações de risco iminente de morte ou lesão grave, suspeita de abuso infantil, ou por ordem judicial.
                </p>
              </section>

              {/* Responsabilidades do Cliente */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">9. Responsabilidades do Cliente</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Como cliente, você concorda em:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Participar ativamente do processo terapêutico</li>
                  <li>Ser honesto e transparente sobre sua situação e sentimentos</li>
                  <li>Respeitar os limites profissionais do Terapeuta</li>
                  <li>Não fazer contato fora dos horários de consulta, exceto em emergências</li>
                  <li>Não solicitar relacionamento pessoal ou amizade com o Terapeuta</li>
                  <li>Cumprir as políticas de cancelamento e pagamento</li>
                  <li>Informar sobre qualquer mudança em sua situação de saúde ou medicação</li>
                </ul>
              </section>

              {/* Limitações de Responsabilidade */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">10. Limitações de Responsabilidade</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  <strong>O Terapeuta não é responsável por:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>Resultados específicos ou cura garantida através da terapia</li>
                  <li>Decisões que você toma fora do contexto terapêutico</li>
                  <li>Eventos ou circunstâncias fora de seu controle</li>
                  <li>Danos resultantes de não seguir recomendações terapêuticas</li>
                  <li>Problemas técnicos ou falhas no site ou plataforma de agendamento</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  A terapia é um processo colaborativo que requer participação ativa e disposição para mudança.
                </p>
              </section>

              {/* Encerramento */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">11. Encerramento do Relacionamento Terapêutico</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  O relacionamento terapêutico pode ser encerrado por:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li><strong>Iniciativa do Cliente:</strong> Você pode encerrar a terapia a qualquer momento, informando o Terapeuta com antecedência</li>
                  <li><strong>Iniciativa do Terapeuta:</strong> Em caso de conflito de interesse, falta de progresso, ou se o Terapeuta julgar que não pode oferecer o melhor cuidado</li>
                  <li><strong>Consentimento Mútuo:</strong> Quando ambas as partes concordam que os objetivos terapêuticos foram alcançados</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  Em caso de encerramento, o Terapeuta oferecerá encaminhamento para outro profissional, se necessário.
                </p>
              </section>

              {/* Modificações */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">12. Modificações nos Termos</h2>
                <p className="text-slate-700 leading-relaxed">
                  O Terapeuta se reserva o direito de modificar estes Termos de Serviço a qualquer momento. Modificações significativas serão comunicadas por email. Seu uso continuado dos serviços após modificações constitui aceitação dos novos termos.
                </p>
              </section>

              {/* Lei Aplicável */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">13. Lei Aplicável e Jurisdição</h2>
                <p className="text-slate-700 leading-relaxed">
                  Estes Termos de Serviço são regidos pelas leis da República Federativa do Brasil, especificamente as leis do Distrito Federal. Qualquer disputa será resolvida através de mediação ou arbitragem conforme legislação aplicável.
                </p>
              </section>

              {/* Contato */}
              <section>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">14. Entre em Contato Conosco</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Se você tiver dúvidas sobre estes Termos de Serviço, entre em contato:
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
                <h2 className="text-3xl font-bold text-slate-900 mb-4">15. Conformidade com Legislação</h2>
                <p className="text-slate-700 leading-relaxed">
                  Estes Termos de Serviço estão em conformidade com:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700 mt-4">
                  <li>Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018)</li>
                  <li>Código de Ética Profissional de Psicólogos (CFP)</li>
                  <li>Lei do Sigilo Profissional (Lei nº 5.250/1967)</li>
                  <li>Código de Defesa do Consumidor (Lei nº 8.078/1990)</li>
                </ul>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 p-8 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg border border-teal-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Concordo com estes Termos</h3>
              <p className="text-slate-700 mb-6">
                Ao utilizar nossos serviços, você concorda com todos os termos e condições estabelecidos neste documento. Se tiver dúvidas, entre em contato antes de agendar uma consulta.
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
                  <li><a href="/terms-of-service" className="hover:text-teal-400 transition">Termos de Serviço</a></li>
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
              <p>&copy; 2025 AHSD Terapia. Todos os direitos reservados. | <a href="/privacy-policy" className="hover:text-teal-400 transition">Política de Privacidade</a> | <a href="/terms-of-service" className="hover:text-teal-400 transition">Termos de Serviço</a></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
