import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Qual é o tempo de entrega?",
    answer: "Produzimos e enviamos seus pedidos em até 24 horas. O tempo de entrega varia de 3-7 dias úteis dependendo da sua localização.",
  },
  {
    question: "Qual é a política de devolução?",
    answer: "Aceitamos devoluções em até 30 dias após a compra. O produto deve estar em perfeito estado, com etiqueta original. Frete de devolução é por conta do cliente.",
  },
  {
    question: "Os designs são exclusivos?",
    answer: "Sim! Todos os nossos designs são criados por artistas independentes e são exclusivos da Budz & Co. Cada coleção é limitada.",
  },
  {
    question: "Como é a qualidade do algodão?",
    answer: "Utilizamos 100% algodão premium de alta qualidade. Nossas camisetas são duráveis e confortáveis, mantendo a qualidade mesmo após múltiplas lavagens.",
  },
  {
    question: "Posso personalizar minha camiseta?",
    answer: "Sim! Temos uma seção de personalização onde você pode customizar cores, adicionar nomes ou criar designs únicos.",
  },
  {
    question: "Qual é a tabela de tamanhos?",
    answer: "Oferecemos tamanhos de XS a XXL. Confira nossa tabela de tamanhos detalhada na página de produto para encontrar o tamanho perfeito.",
  },
  {
    question: "Vocês fazem envios internacionais?",
    answer: "Atualmente enviamos apenas para o Brasil. Estamos expandindo para envios internacionais em breve!",
  },
  {
    question: "Como faço para rastrear meu pedido?",
    answer: "Você receberá um código de rastreamento por email assim que seu pedido for enviado. Pode acompanhar em tempo real.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        <div className="container max-w-4xl mx-auto">
          <div className="space-y-12">
            <div className="space-y-6 text-center">
              <p className="text-xs font-light text-accent tracking-widest uppercase">Dúvidas Frequentes</p>
              <h1 className="text-6xl md:text-7xl font-light text-white tracking-tight">
                FAQ
              </h1>
              <p className="text-xl text-white/80 font-light leading-relaxed">
                Encontre respostas para as perguntas mais comuns
              </p>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4 mt-16">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-white/10 hover:border-accent/30 transition-colors duration-300"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-8 py-6 flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
                  >
                    <h3 className="text-lg font-light text-white text-left">{faq.question}</h3>
                    <ChevronDown
                      className={`w-5 h-5 text-accent transition-transform duration-300 flex-shrink-0 ml-4 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openIndex === index && (
                    <div className="px-8 py-6 border-t border-white/10 bg-white/5">
                      <p className="text-white/70 font-light leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-primary">
        <div className="container px-8 text-center space-y-12">
          <h2 className="text-6xl md:text-7xl font-light text-white tracking-tight">
            Ainda tem dúvidas?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
            Entre em contato conosco e nossa equipe terá prazer em ajudar
          </p>
          <a href="/contato" className="inline-block px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase">
            Contato
          </a>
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
