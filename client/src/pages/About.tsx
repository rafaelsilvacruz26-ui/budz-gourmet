import { useAuth } from "@/_core/hooks/useAuth";

export default function About() {
  const { user } = useAuth();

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
            <div className="space-y-6">
              <p className="text-xs font-light text-accent tracking-widest uppercase">Nossa História</p>
              <h1 className="text-6xl md:text-7xl font-light text-white tracking-tight">
                Budz & Co.
              </h1>
              <p className="text-xl text-white/80 font-light leading-relaxed">
                Onde a arte urbana encontra a cultura gourmet
              </p>
            </div>

            <div className="prose prose-invert max-w-none space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white tracking-tight">Nossa Missão</h2>
                <p className="text-white/70 font-light leading-relaxed">
                  A Budz & Co. nasceu da paixão por criar camisetas que vão além de simples peças de roupa. Cada design é uma expressão de arte urbana combinada com a sofisticação da cultura gourmet. Acreditamos que a moda deve contar histórias, expressar identidades e celebrar a individualidade.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white tracking-tight">Filosofia de Design</h2>
                <p className="text-white/70 font-light leading-relaxed">
                  Nossos designs são criados por artistas independentes que entendem a interseção entre o urbano e o refinado. Cada estampa é pensada para quem aprecia tanto a autenticidade das ruas quanto a elegância dos bons gostos. Combinamos técnicas tradicionais de impressão com conceitos visuais contemporâneos.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white tracking-tight">Qualidade Premium</h2>
                <p className="text-white/70 font-light leading-relaxed">
                  Utilizamos apenas 100% algodão premium, selecionado rigorosamente para garantir conforto e durabilidade. Nossas impressões utilizam tecnologia de alta durabilidade que mantém a qualidade mesmo após múltiplas lavagens. Cada peça é um investimento em estilo que dura.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white tracking-tight">Comunidade</h2>
                <p className="text-white/70 font-light leading-relaxed">
                  Budz & Co. é mais que uma marca - é uma comunidade de pessoas que celebram a expressão individual e o estilo autêntico. Nossos clientes são criadores, artistas, pensadores e apreciadores de bom gosto que entendem que a moda é uma forma de comunicação.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white tracking-tight">Sustentabilidade</h2>
                <p className="text-white/70 font-light leading-relaxed">
                  Comprometemo-nos com práticas sustentáveis em toda nossa cadeia de produção. Desde a seleção de fornecedores até o empacotamento, buscamos minimizar nosso impacto ambiental. Acreditamos que moda responsável é o futuro.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-primary">
        <div className="container px-8 text-center space-y-12">
          <h2 className="text-6xl md:text-7xl font-light text-white tracking-tight">
            Pronto para Fazer Parte?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
            Explore nossa coleção exclusiva e encontre a camiseta perfeita que expressa sua personalidade
          </p>
          <a href="/" className="inline-block px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase">
            Ver Coleção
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
