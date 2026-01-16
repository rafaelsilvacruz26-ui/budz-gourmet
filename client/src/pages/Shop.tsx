import { useState, useRef, useEffect } from "react";
import { ShoppingCart, Search, Filter, X } from "lucide-react";
import { products, categories, getProductsByCategory } from "@/data/products";

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = getProductsByCategory(selectedCategory).filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const productsRef = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/50 to-transparent backdrop-blur-md">
        <div className="container flex items-center justify-between h-24 px-8">
          <a href="/" className="text-2xl font-light tracking-widest text-accent">
            BUDZ & CO.
          </a>
          <div className="hidden md:flex items-center gap-16">
            <a href="/shop" className="text-sm font-light text-accent tracking-wide">
              SHOP
            </a>
            <a href="/colecoes" className="text-sm font-light text-white/70 hover:text-accent transition-colors">
              COLLECTIONS
            </a>
            <a href="/sobre" className="text-sm font-light text-white/70 hover:text-accent transition-colors">
              ABOUT
            </a>
            <a href="/contato" className="text-sm font-light text-white/70 hover:text-accent transition-colors">
              CONTACT
            </a>
          </div>
          <div className="flex items-center gap-6">
            <button className="p-2 hover:text-accent transition-colors text-white/60">
              <Search className="w-5 h-5" />
            </button>
            <a href="/carrinho" className="p-2 hover:text-accent transition-colors text-white/60">
              <ShoppingCart className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Shop */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black/80 to-background">
        <div className="container px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-light text-accent tracking-widest uppercase mb-4">
              Nossa Coleção
            </p>
            <h1 className="text-7xl md:text-8xl font-light text-white mb-8 tracking-tight">
              Craft Your Vibe
            </h1>
            <p className="text-lg text-white/70 font-light">
              Explore nossa coleção exclusiva de 18 camisetas únicas, cada uma com um design especial criado por artistas independentes.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-24 z-40 bg-background/95 backdrop-blur-sm border-b border-white/10 py-6">
        <div className="container px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Search */}
            <div className="w-full md:w-96 relative">
              <Search className="absolute left-4 top-3 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-2 bg-secondary/20 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-secondary/20 border border-white/10 text-white text-sm focus:outline-none focus:border-accent transition-colors"
              >
                <option value="featured">Destaque</option>
                <option value="price-low">Menor Preço</option>
                <option value="price-high">Maior Preço</option>
                <option value="name">Nome (A-Z)</option>
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-2 hover:text-accent transition-colors text-white/60 md:hidden"
              >
                {showFilters ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className={`mt-6 flex flex-wrap gap-3 ${showFilters ? "block" : "hidden md:flex"}`}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 text-sm font-light tracking-wide transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-accent text-foreground border border-accent"
                    : "border border-white/20 text-white/70 hover:border-accent hover:text-accent"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section
        ref={productsRef.ref}
        className={`py-24 transition-all duration-1000 ${
          productsRef.isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="container px-8">
          {sortedProducts.length > 0 ? (
            <>
              <p className="text-sm text-white/50 mb-12 font-light">
                Mostrando {sortedProducts.length} de {products.length} produtos
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedProducts.map((product, idx) => (
                  <div
                    key={product.id}
                    className={`group cursor-pointer transition-all duration-700 ${
                      productsRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                    onMouseEnter={() => setHoveredProduct(product.id)}
                    onMouseLeave={() => setHoveredProduct(null)}
                  >
                    {/* Product Image */}
                    <div className="relative h-96 overflow-hidden bg-secondary/5 border border-white/10 mb-6">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x400?text=" + product.name;
                        }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                      {hoveredProduct === product.id && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <button className="px-6 py-2 border border-white/70 text-white hover:border-accent hover:text-accent transition-all duration-300 text-xs font-light tracking-widest uppercase">
                            Ver Detalhes
                          </button>
                        </div>
                      )}

                      {product.featured && (
                        <div className="absolute top-4 right-4 px-3 py-1 bg-accent text-foreground text-xs font-light tracking-widest uppercase">
                          Destaque
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="space-y-3">
                      <h3 className="font-light text-lg tracking-tight text-white">
                        {product.name}
                      </h3>
                      <p className="text-sm text-white/50 font-light leading-relaxed">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="space-y-1">
                          <p className="text-xs text-accent font-light tracking-widest">
                            {product.color}
                          </p>
                          <p className="text-lg text-white font-light">
                            R$ {product.price.toFixed(2)}
                          </p>
                        </div>
                        <button className="p-3 border border-white/20 hover:border-accent hover:text-accent text-white/60 transition-all duration-300">
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-24">
              <p className="text-white/50 text-lg font-light">
                Nenhum produto encontrado com os filtros selecionados.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-secondary/5 py-16">
        <div className="container px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="text-sm font-light tracking-widest uppercase text-white mb-6">
                Budz & Co.
              </h4>
              <p className="text-sm text-white/50 font-light leading-relaxed">
                Premium streetwear inspired by nature. Elevated essentials for the contemporary urbanite.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-light tracking-widest uppercase text-white mb-6">
                Links
              </h4>
              <ul className="space-y-3">
                <li><a href="/shop" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Shop</a></li>
                <li><a href="/sobre" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Sobre</a></li>
                <li><a href="/contato" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-light tracking-widest uppercase text-white mb-6">
                Políticas
              </h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Privacidade</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Termos</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Devoluções</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-light tracking-widest uppercase text-white mb-6">
                Redes Sociais
              </h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Instagram</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light">TikTok</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-xs text-white/40 font-light tracking-widest">
              © 2026 BUDZ & CO. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
