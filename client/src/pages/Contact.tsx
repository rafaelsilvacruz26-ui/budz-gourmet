import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/50 to-transparent backdrop-blur-md">
        <div className="container flex items-center justify-between h-24 px-8">
          <a href="/" className="text-2xl font-light tracking-widest text-accent">BUDZ & CO.</a>
          <div className="hidden md:flex items-center gap-16">
            <a href="/" className="text-sm font-light text-white/70 hover:text-accent transition-colors tracking-wide">SHOP</a>
            <a href="/personalizar" className="text-sm font-light text-white/70 hover:text-accent transition-colors tracking-wide">PERSONALIZAÇÃO</a>
            <a href="/sobre" className="text-sm font-light text-white/70 hover:text-accent transition-colors tracking-wide">SOBRE</a>
            <a href="/faq" className="text-sm font-light text-white/70 hover:text-accent transition-colors tracking-wide">FAQ</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-8">
        <div className="container max-w-2xl mx-auto">
          <div className="space-y-12">
            <div className="space-y-6 text-center">
              <p className="text-xs font-light text-accent tracking-widest uppercase">Entre em Contato</p>
              <h1 className="text-6xl md:text-7xl font-light text-white tracking-tight">
                Fale Conosco
              </h1>
              <p className="text-xl text-white/80 font-light leading-relaxed">
                Estamos aqui para responder suas perguntas e ouvir suas sugestões
              </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-8 mt-16">
              <div className="space-y-4">
                <label className="block text-sm font-light text-white/70 uppercase tracking-wide">Nome</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none transition-colors duration-300 font-light"
                  placeholder="Seu nome completo"
                />
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-light text-white/70 uppercase tracking-wide">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none transition-colors duration-300 font-light"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-light text-white/70 uppercase tracking-wide">Assunto</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none transition-colors duration-300 font-light"
                >
                  <option value="">Selecione um assunto</option>
                  <option value="duvida">Dúvida sobre produto</option>
                  <option value="pedido">Informação sobre pedido</option>
                  <option value="devolucao">Devolução ou troca</option>
                  <option value="parceria">Parceria ou colaboração</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-light text-white/70 uppercase tracking-wide">Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-6 py-3 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none transition-colors duration-300 font-light resize-none"
                  placeholder="Sua mensagem aqui..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase"
              >
                {submitted ? "✓ Mensagem Enviada" : "Enviar Mensagem"}
              </button>

              {submitted && (
                <p className="text-accent font-light text-sm text-center">
                  Obrigado! Responderemos em breve.
                </p>
              )}
            </form>

            {/* Contact Info */}
            <div className="mt-20 pt-20 border-t border-white/10 space-y-8">
              <h2 className="text-3xl font-light text-white tracking-tight">Outras Formas de Contato</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h3 className="text-lg font-light text-accent tracking-wide">Email</h3>
                  <p className="text-white/70 font-light">contato@budz.com.br</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-light text-accent tracking-wide">WhatsApp</h3>
                  <p className="text-white/70 font-light">+55 11 9xxxx-xxxx</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-light text-accent tracking-wide">Instagram</h3>
                  <p className="text-white/70 font-light">@budz.co</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-light text-accent tracking-wide">Horário de Atendimento</h3>
                  <p className="text-white/70 font-light">Seg-Sex: 9h às 18h (Horário de Brasília)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-secondary/5 py-20">
        <div className="container px-8">
          <div className="text-center">
            <p className="text-sm text-white/40 font-light">© 2026 Budz & Co. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
