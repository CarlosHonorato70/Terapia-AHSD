import { Button } from "@/components/ui/button";
import { blogArticles } from "@/data/blogArticles";
import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import React from "react";

export default function BlogArticle() {
  const params = useParams();
  const article = blogArticles.find(a => a.id === params.id);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/">
              <a className="flex items-center gap-2 hover:opacity-80 transition">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-lg">
                  ✨
                </div>
                <span className="font-bold text-slate-900 text-lg">AHSD Terapia</span>
              </a>
            </Link>
          </div>
        </nav>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Artigo não encontrado</h1>
            <Link href="/blog">
              <a className="text-teal-600 hover:text-teal-700 font-medium">Voltar ao blog</a>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-lg">
                ✨
              </div>
              <span className="font-bold text-slate-900 text-lg">AHSD Terapia</span>
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#sobre">
              <a className="text-slate-600 hover:text-teal-600 transition">Sobre</a>
            </Link>
            <Link href="/#abordagem">
              <a className="text-slate-600 hover:text-teal-600 transition">Abordagem</a>
            </Link>
            <Link href="/blog">
              <a className="text-slate-600 hover:text-teal-600 transition">Blog</a>
            </Link>
            <Button className="bg-teal-600 hover:bg-teal-700">Agendar Consulta</Button>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Link href="/blog">
              <a className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium mb-6">
                <ArrowLeft className="w-4 h-4" />
                Voltar ao Blog
              </a>
            </Link>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
                {article.category}
              </span>
            </div>
            
            <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-slate-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(article.date).toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{article.readTime} de leitura</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              {article.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('##')) {
                  return (
                    <h2 key={idx} className="text-3xl font-bold text-slate-900 mt-10 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                return (
                  <p key={idx} className="mb-6 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-12">Artigos Relacionados</h2>
            
            <div className="grid gap-6">
              {blogArticles
                .filter(a => a.id !== article.id && a.category === article.category)
                .slice(0, 3)
                .map(relatedArticle => (
                  <Link key={relatedArticle.id} href={`/blog/${relatedArticle.id}`}>
                    <a className="block p-6 border border-slate-200 rounded-lg hover:shadow-lg transition">
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {relatedArticle.title}
                      </h3>
                      <p className="text-slate-600 text-sm">
                        {relatedArticle.excerpt}
                      </p>
                    </a>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-teal-600 to-teal-700">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-6">Pronto para Começar Sua Jornada?</h2>
            <p className="text-xl mb-8 opacity-90">
              Agende uma consulta para discutir como podemos ajudá-lo a viver plenamente sua superdotação.
            </p>
            <Button size="lg" className="bg-white text-teal-600 hover:bg-slate-100">
              Agendar Consulta
            </Button>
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
                  <li><Link href="/#sobre"><a className="hover:text-white transition">Sobre</a></Link></li>
                  <li><Link href="/#abordagem"><a className="hover:text-white transition">Abordagem</a></Link></li>
                  <li><Link href="/blog"><a className="hover:text-white transition">Blog</a></Link></li>
                  <li><Link href="/privacy-policy"><a className="hover:text-white transition">Política de Privacidade</a></Link></li>
                  <li><Link href="/terms-of-service"><a className="hover:text-white transition">Termos de Serviço</a></Link></li>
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
