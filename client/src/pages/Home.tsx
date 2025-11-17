import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronDown, Heart, Brain, Lightbulb, Users, MessageCircle, ArrowRight } from "lucide-react";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useState } from "react";

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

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
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-slate-600 hover:text-teal-600 transition">Sobre</a>
            <a href="#abordagem" className="text-slate-600 hover:text-teal-600 transition">Abordagem</a>
            <a href="/blog" className="text-slate-600 hover:text-teal-600 transition">Blog</a>
            <a href="#faq" className="text-slate-600 hover:text-teal-600 transition">FAQ</a>
            <Button className="bg-teal-600 hover:bg-teal-700">Agendar Consulta</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-blue-500/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Terapia Especializada para Adultos Superdotados (AHSD)
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Você sente demais, pensa demais e nunca se encaixou? Você não está sozinho. Oferecemos terapia especializada para adultos superdotados, baseada em uma abordagem integrativa que compreende a intensidade e a complexidade da sua mente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
                  Agendar Consulta Inicial
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
              <a href="https://wa.me/5561981789911?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-slate-300">
                  Conversar no WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre AHSD */}
      <section id="sobre" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">O que é Superdotação em Adultos?</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-8 border-slate-200 hover:shadow-lg transition">
                <Brain className="w-12 h-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Processamento Cognitivo Intenso</h3>
                <p className="text-slate-600">
                  Capacidade excepcional de processar informações, fazer conexões complexas e pensar em múltiplos níveis simultaneamente.
                </p>
              </Card>
              
              <Card className="p-8 border-slate-200 hover:shadow-lg transition">
                <Heart className="w-12 h-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Intensidade Emocional</h3>
                <p className="text-slate-600">
                  Sentimentos profundos e complexos, sensibilidade aguçada ao ambiente e às emoções alheias, e uma vida emocional rica e intensa.
                </p>
              </Card>
              
              <Card className="p-8 border-slate-200 hover:shadow-lg transition">
                <Lightbulb className="w-12 h-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Criatividade e Inovação</h3>
                <p className="text-slate-600">
                  Pensamento criativo, capacidade de gerar ideias originais e visão de possibilidades que outros não veem.
                </p>
              </Card>
              
              <Card className="p-8 border-slate-200 hover:shadow-lg transition">
                <Users className="w-12 h-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Desafios Sociais</h3>
                <p className="text-slate-600">
                  Dificuldade em encontrar pessoas que compartilhem seus interesses, sensação de isolamento e incompreensão social.
                </p>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-8 border border-teal-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Desafios Comuns em Adultos Superdotados</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold mt-1">•</span>
                  <span>Sobrecarga emocional e sensorial frequente</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold mt-1">•</span>
                  <span>Dificuldade em aceitar limitações (próprias e alheias)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold mt-1">•</span>
                  <span>Perfeccionismo e autocrítica intensa</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold mt-1">•</span>
                  <span>Ansiedade e depressão relacionadas à incompreensão social</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-600 font-bold mt-1">•</span>
                  <span>Procrastinação e dificuldade de foco apesar da inteligência</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Abordagem Terapêutica */}
      <section id="abordagem" className="py-20 md:py-32 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Nossa Abordagem Terapêutica</h2>
            
            {/* VIP */}
            <div className="bg-white rounded-xl border border-slate-200 p-10 mb-8 shadow-sm">
              <h3 className="text-2xl font-bold text-teal-600 mb-6">VIP: Vínculo, Imagem e Palavra</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">
                A abordagem VIP é o pilar central de nosso trabalho com adultos superdotados. Ela se baseia em três elementos fundamentais que trabalham juntos para promover transformação e bem-estar.
              </p>
              <div className="space-y-4 text-slate-700">
                <div>
                  <h4 className="font-bold text-teal-600 mb-2">Vínculo</h4>
                  <p>Estabelecemos uma relação terapêutica sólida e segura. O vínculo é a base para que você se sinta compreendido, validado e apoiado em sua jornada. Através de um relacionamento autêntico e empatético, criamos o espaço necessário para exploração profunda e mudança significativa.</p>
                </div>
                <div>
                  <h4 className="font-bold text-teal-600 mb-2">Imagem</h4>
                  <p>Trabalhamos com as imagens mentais e emocionais que você carrega sobre si mesmo. Frequentemente, adultos superdotados carregam imagens negativas ou conflituosas de si mesmos. Através da terapia, ajudamos a reconstruir uma imagem mais integrada, compassiva e realista de quem você é.</p>
                </div>
                <div>
                  <h4 className="font-bold text-teal-600 mb-2">Palavra</h4>
                  <p>A palavra é o instrumento principal de transformação. Através da fala, da narração e do diálogo, você consegue dar sentido à sua experiência, integrar traumas e ressignificar sua história. A palavra nos permite nomear o inefável e transformar o sofrimento em compreensão.</p>
                </div>
              </div>
            </div>

            {/* TEC */}
            <div className="bg-white rounded-xl border border-slate-200 p-10 mb-12 shadow-sm">
              <h3 className="text-2xl font-bold text-teal-600 mb-6">TEC: Teoria da Emoção Construída</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Nossa abordagem é fundamentada na Teoria da Emoção Construída (TEC), uma perspectiva neurocientífica que compreende as emoções não como reações automáticas, mas como construções do cérebro baseadas em experiência, contexto e conceitos.
              </p>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Para adultos superdotados, isso significa que a intensidade emocional que você experimenta não é um defeito a ser "corrigido", mas uma característica que pode ser melhor compreendida e regulada através da expansão da granularidade emocional.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Trabalhamos com você para desenvolver uma relação mais clara e consciente com suas emoções, permitindo que você navegue a vida com maior clareza, controle e bem-estar. A TEC nos permite trabalhar com a raiz das suas emoções, não apenas com seus sintomas.
              </p>
            </div>

            {/* Como VIP e TEC se complementam */}
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-8 border border-teal-200 mb-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Como VIP e TEC Trabalham Juntas</h3>
              <p className="text-slate-700 leading-relaxed">
                A VIP fornece o framework relacional (vínculo, imagem, palavra), enquanto a TEC fornece os mecanismos neurocientíficos para compreender e regular as emoções. Juntas, elas criam uma abordagem poderosa e completa que honra tanto a sua experiência emocional quanto a realidade biológica do seu cérebro.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center mb-4">
                  <span className="text-2xl">🧠</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-3">Compreensão Neurobiológica</h4>
                <p className="text-slate-600 text-sm">Entendemos como seu cérebro processa informações e emoções de forma diferente através da TEC.</p>
              </Card>
              
              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center mb-4">
                  <span className="text-2xl">💭</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-3">Granularidade Emocional</h4>
                <p className="text-slate-600 text-sm">Desenvolvemos sua capacidade de identificar, nomear e regular emoções com precisão através da TEC.</p>
              </Card>
              
              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center mb-4">
                  <span className="text-2xl">💬</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-3">Palavra e Narrativa</h4>
                <p className="text-slate-600 text-sm">Transformamos sua história através da palavra, ressignificando experiências e criando novos sentidos.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* O que é Superdotação */}
      <section id="sobre" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">O que é Superdotação em Adultos?</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: "Autocompreensão Profunda", desc: "Entender por que você é como é e validar sua experiência." },
                { title: "Regulação Emocional", desc: "Desenvolver habilidades para lidar com a intensidade emocional." },
                { title: "Redução da Ansiedade", desc: "Diminuir ansiedade e preocupações excessivas." },
                { title: "Relacionamentos Mais Saudáveis", desc: "Melhorar comunicação e conexões interpessoais." },
                { title: "Maior Produtividade", desc: "Canalizar sua energia mental de forma mais eficiente." },
                { title: "Bem-estar Integral", desc: "Alcançar equilíbrio entre mente, corpo e emoções." },
              ].map((benefit, idx) => (
                <Card key={idx} className="p-6 border-slate-200 hover:shadow-lg transition">
                  <h3 className="font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-slate-600">{benefit.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section id="beneficios" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Histórias de Transformação</h2>
            <p className="text-center text-slate-600 mb-12 text-lg">Veja como a terapia VIP+TEC transformou a vida de adultos superdotados</p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "Passei anos me sentindo quebrado e inadequado. Ao compreender minha superdotação através da abordagem VIP+TEC, tudo mudou. Agora vejo minha intensidade emocional como um presente, não uma maldição. A terapia me deu ferramentas reais para viver plenamente."
                </p>
                <div className="text-sm text-slate-600">
                  <p className="font-semibold">Paciente A</p>
                  <p>Profissional criativo, 34 anos</p>
                </div>
              </Card>

              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "Meus relacionamentos melhoraram drasticamente. Aprendi a comunicar minha profundidade sem alienar as pessoas. A TEC me ajudou a compreender por que sentia tudo tão intensamente. Finalmente me sinto compreendido e validado."
                </p>
                <div className="text-sm text-slate-600">
                  <p className="font-semibold">Paciente B</p>
                  <p>Educadora, 41 anos</p>
                </div>
              </Card>

              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "A ansiedade que carregava há anos diminuiu significativamente. Através do vínculo terapêutico e da compreensão de como minhas emoções são construídas, encontrei paz. Recomendo para qualquer superdotado que se sinta perdido."
                </p>
                <div className="text-sm text-slate-600">
                  <p className="font-semibold">Paciente C</p>
                  <p>Pesquisador, 38 anos</p>
                </div>
              </Card>

              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "Finalmente encontrei alguém que compreende minha forma de pensar e sentir. A abordagem VIP+TEC não apenas resolveu meus problemas, mas me ajudou a abraçar quem realmente sou. Sinto-me mais autêntico e confiante."
                </p>
                <div className="text-sm text-slate-600">
                  <p className="font-semibold">Paciente D</p>
                  <p>Analista de sistemas, 36 anos</p>
                </div>
              </Card>

              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "Minha produtividade aumentou porque aprendi a trabalhar com minha mente, não contra ela. A TEC me mostrou que minha intensidade é um recurso quando bem compreendida. Estou criando mais do que nunca."
                </p>
                <div className="text-sm text-slate-600">
                  <p className="font-semibold">Paciente E</p>
                  <p>Artista e designer, 43 anos</p>
                </div>
              </Card>

              <Card className="p-8 border-slate-200 bg-white hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "Após anos de sentir-me isolado e incompreendido, a terapia me conectou a uma compreensão profunda de mim mesmo. O vínculo com o terapeuta foi transformador. Agora vejo minha superdotação como meu maior ativo."
                </p>
                <div className="text-sm text-slate-600">
                  <p className="font-semibold">Paciente F</p>
                  <p>Consultor estratégico, 39 anos</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-32 bg-gradient-to-br from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Perguntas Frequentes</h2>
            
            <div className="space-y-4">
              {[
                {
                  q: "Como sei se sou superdotado?",
                  a: "A superdotação em adultos vai além do QI alto. Se você sempre sentiu que pensa diferente, tem interesses profundos e específicos, sente emoções intensamente e nunca se encaixou completamente, pode ser superdotado. Uma avaliação profissional pode confirmar."
                },
                {
                  q: "A terapia pode realmente ajudar?",
                  a: "Sim. Muitos adultos superdotados relatam alívio significativo ao compreender sua natureza e aprender estratégias específicas. A terapia não muda quem você é, mas ajuda você a viver melhor com quem é."
                },
                {
                  q: "Quanto tempo leva para ver resultados?",
                  a: "Cada pessoa é única. Alguns notam mudanças em poucas semanas, outros precisam de mais tempo. O importante é começar o processo de autocompreensão e desenvolvimento de ferramentas."
                },
                {
                  q: "O que é a abordagem VIP?",
                  a: "VIP significa Vínculo, Imagem e Palavra. É uma abordagem que estabelece relação terapêutica sólida, trabalha com as imagens mentais sobre si mesmo, e utiliza a fala para transformar sua experiência."
                },
                {
                  q: "Como a TEC funciona na terapia?",
                  a: "A TEC (Teoria da Emoção Construída) nos ajuda a compreender que as emoções não são automáticas, mas construções do cérebro. Para superdotados, a intensidade emocional pode ser compreendida e regulada."
                },
                {
                  q: "Como VIP e TEC trabalham juntas?",
                  a: "A VIP fornece o framework relacional enquanto a TEC fornece os mecanismos neurocientíficos. Juntas, criam uma abordagem completa que honra sua experiência emocional e a realidade biológica do seu cérebro."
                },
                {
                  q: "Como funciona a intensidade emocional?",
                  a: "Adultos superdotados experimentam emoções em uma escala expandida. Isso não é um defeito, mas uma característica. Você aprende a compreender e trabalhar com essa intensidade de forma construtiva."
                },
                {
                  q: "Qual é o formato das sessões?",
                  a: "Oferecemos sessões individuais, presenciais ou online, com duração de 50 minutos. O número de sessões depende de suas necessidades e objetivos."
                },
                {
                  q: "Preciso de diagnóstico formal para iniciar?",
                  a: "Não é obrigatório. Muitos começam a terapia reconhecendo-se nas características da superdotação. Se desejar um diagnóstico formal, podemos orientá-lo no processo."
                },
              ].map((faq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                    className="w-full p-6 flex items-center justify-between bg-white hover:bg-slate-50 transition"
                  >
                    <span className="font-bold text-slate-900 text-left">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-teal-600 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedFaq === idx && (
                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                      <p className="text-slate-700">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-teal-600 to-teal-700">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-6">Pronto para Começar Sua Jornada?</h2>
            <p className="text-xl mb-8 opacity-90">
              Agende uma consulta inicial para discutir como podemos ajudá-lo a viver plenamente sua superdotação.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-teal-600 hover:bg-slate-100">
                  Agendar Consulta
                </Button>
              </a>
              <a href="https://wa.me/5561981789911?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <MessageCircle className="mr-2 w-4 h-4" />
                  Enviar Mensagem
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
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
                  <li><a href="#sobre" className="hover:text-teal-400 transition">Sobre</a></li>
                  <li><a href="#abordagem" className="hover:text-teal-400 transition">Abordagem</a></li>
                  <li><a href="/blog" className="hover:text-teal-400 transition">Blog</a></li>
                  <li><a href="/privacy-policy" className="hover:text-teal-400 transition">Política de Privacidade</a></li>
                  <li><a href="/terms-of-service" className="hover:text-teal-400 transition">Termos de Serviço</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Contato</h4>
                <p className="text-sm">Email: <a href="mailto:psicarloshonorato@gmail.com" className="hover:text-white transition">psicarloshonorato@gmail.com</a></p>
                <p className="text-sm">Telefone: <a href="https://wa.me/5561981789911" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">(61) 98178-9911</a></p>
                <p className="text-sm">CRP: 01/27548</p>
              </div>
            </div>
            <div className="border-t border-slate-700 pt-8 text-center text-sm">
              <p>&copy; 2024 AHSD Terapia. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
