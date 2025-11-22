import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { blogArticles } from "@/data/blogArticles";
import { Link } from "wouter";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export default function Blog() {
  const uniqueCategories = Array.from(new Set(blogArticles.map(a => a.category)));
  const categories = ["Todos", ...uniqueCategories];
  const [selectedCategory, setSelectedCategory] = React.useState("Todos");
  
  const filteredArticles = selectedCategory === "Todos" 
    ? blogArticles 
    : blogArticles.filter(a => a.category === selectedCategory);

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
              <a className="text-teal-600 font-semibold">Blog</a>
            </Link>
            <Button className="bg-teal-600 hover:bg-teal-700">Agendar Consulta</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-blue-500/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Blog: Desafios e Potencialidades da Superdotação
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Artigos profundos sobre os desafios únicos e as potencialidades extraordinárias de adultos superdotados. Explore tópicos que importam para você.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Filtrar por Categoria</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition ${
                    selectedCategory === category
                      ? "bg-teal-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-8">
              {filteredArticles.map((article) => (
                <Link key={article.id} href={`/blog/${article.id}`}>
                  <a className="block">
                    <Card className="p-8 border-slate-200 hover:shadow-lg transition cursor-pointer h-full">
                      <div className="flex items-start justify-between mb-4">
                        <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
                          {article.category}
                        </span>
                        <span className="text-slate-500 text-sm">{article.date}</span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-slate-900 mb-3 leading-tight">
                        {article.title}
                      </h3>
                      
                      <p className="text-slate-600 mb-6 leading-relaxed">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-slate-500 text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{article.readTime}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-teal-600 font-medium group">
                          Ler Artigo
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                        </div>
                      </div>
                    </Card>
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
            <h2 className="text-4xl font-bold mb-6">Pronto para Explorar Sua Superdotação?</h2>
            <p className="text-xl mb-8 opacity-90">
              Agende uma consulta para discutir como podemos ajudá-lo a compreender e potencializar sua superdotação.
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
              <p>&copy; 2025 AHSD Terapia. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React from "react";
