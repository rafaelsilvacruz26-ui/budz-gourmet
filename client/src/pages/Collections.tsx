import { useState, useEffect } from "react";
import { Search } from "lucide-react";

interface Product {
  id: string;
  name: string;
  color: string;
  description: string;
  price: number;
  image: string;
}

const products: Product[] = [
  {
    id: "budz-golden-character",
    name: "Budz Golden Character",
    color: "Preto",
    description: "Camiseta preta com personagem dourado Budz & Co. - Energia vibrante",
    price: 139.90,
    image: "https://via.placeholder.com/300x400?text=Budz+Golden",
  },
  {
    id: "gourmet-vibes-ice-dry-hash",
    name: "Gourmet Vibes Ice Dry Hash",
    color: "Bege",
    description: "Design frente e costas - Arte gourmet em bege premium",
    price: 149.90,
    image: "https://via.placeholder.com/300x400?text=Gourmet+Vibes",
  },
  {
    id: "geometric-leaf-coral",
    name: "Geometric Leaf - Coral",
    color: "Coral",
    description: "Design geométrico com folha nas costas - Tom coral exclusivo",
    price: 134.90,
    image: "https://via.placeholder.com/300x400?text=Geometric+Leaf",
  },
  {
    id: "sacred-mandala-coral",
    name: "Sacred Mandala - Coral",
    color: "Coral",
    description: "Mandala de folhas sagradas - Arte detalhada nas costas",
    price: 144.90,
    image: "https://via.placeholder.com/300x400?text=Sacred+Mandala",
  },
  {
    id: "vintage-logo-green",
    name: "Vintage Logo - Green",
    color: "Verde Oliva",
    description: "Logo vintage Budz & Co. em verde oliva clássico",
    price: 129.90,
    image: "https://via.placeholder.com/300x400?text=Vintage+Logo",
  },
  {
    id: "nao-me-prencione",
    name: "Não Me Pren' Cione",
    color: "Lilás",
    description: "Design divertido em lilás - Personagem relaxado",
    price: 134.90,
    image: "https://via.placeholder.com/300x400?text=Nao+Me+Prencione",
  },
  {
    id: "gourmet-vibes-day",
    name: "Gourmet Vibes Day",
    color: "Amarelo",
    description: "Ice Day Hash - Vibes gourmet em amarelo suave",
    price: 149.90,
    image: "https://via.placeholder.com/300x400?text=Gourmet+Day",
  },
  {
    id: "meditation-budz",
    name: "Meditation Budz",
    color: "Bege",
    description: "Personagem meditando - Paz e equilíbrio em bege",
    price: 139.90,
    image: "https://via.placeholder.com/300x400?text=Meditation",
  },
  {
    id: "ice-dry-hash-premium",
    name: "Ice Dry Hash Premium",
    color: "Verde Petróleo",
    description: "Arte detalhada Ice Dry Hash - Verde petróleo premium",
    price: 154.90,
    image: "https://via.placeholder.com/300x400?text=Ice+Premium",
  },
  {
    id: "golden-pattern-purple",
    name: "Golden Pattern - Purple",
    color: "Roxo",
    description: "Padrão dourado exclusivo nas costas - Roxo elegante",
    price: 144.90,
    image: "https://via.placeholder.com/300x400?text=Golden+Purple",
  },
  {
    id: "artistic-thinker",
    name: "Artistic Thinker",
    color: "Verde Oliva",
    description: "Pensador artístico nas costas - Verde oliva urbano",
    price: 149.90,
    image: "https://via.placeholder.com/300x400?text=Artistic",
  },
  {
    id: "mandala-burgundy",
    name: "Mandala Burgundy",
    color: "Burgundy",
    description: "Mandala dourada em burgundy sofisticado",
    price: 144.90,
    image: "https://via.placeholder.com/300x400?text=Mandala",
  },
  {
    id: "happy-vibes-teal",
    name: "Happy Vibes - Teal",
    color: "Verde Escuro",
    description: "Personagem feliz nas costas - Verde escuro vibrante",
    price: 134.90,
    image: "https://via.placeholder.com/300x400?text=Happy+Vibes",
  },
  {
    id: "cannabis-gourmet-extraction",
    name: "Cannabis Gourmet Extraction",
    color: "Verde Escuro",
    description: "Arte técnica Ice Dry Hash - Verde escuro premium",
    price: 154.90,
    image: "https://via.placeholder.com/300x400?text=Cannabis",
  },
  {
    id: "golden-leaf-minimal",
    name: "Golden Leaf Minimal",
    color: "Preto",
    description: "Folha dourada discreta - Preto clássico",
    price: 129.90,
    image: "https://via.placeholder.com/300x400?text=Golden+Leaf",
  },
  {
    id: "white-minimal-edition",
    name: "White Minimal Edition",
    color: "Branco",
    description: "Logo minimalista Budz & Co. - Branco clean",
    price: 119.90,
    image: "https://via.placeholder.com/300x400?text=White+Minimal",
  },
  {
    id: "navy-minimal",
    name: "Navy Minimal",
    color: "Azul Marinho",
    description: "Elegância minimalista - Azul marinho sofisticado",
    price: 124.90,
    image: "https://via.placeholder.com/300x400?text=Navy+Minimal",
  },
  {
    id: "charcoal-discrete-leaf",
    name: "Charcoal Discrete Leaf",
    color: "Cinza Carvão",
    description: "Folha discreta - Cinza carvão urbano",
    price: 119.90,
    image: "https://via.placeholder.com/300x400?text=Charcoal",
  },
];

const ITEMS_PER_PAGE = 8;

export default function Collections() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const colors = Array.from(new Set(products.map((p) => p.color))).sort();

  useEffect(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedColor) {
      filtered = filtered.filter((p) => p.color === selectedColor);
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedColor]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIdx, endIdx);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/50 to-transparent backdrop-blur-md">
        <div className="container flex items-center justify-between h-20 md:h-24 px-4 md:px-8">
          <div className="flex items-center">
            <span className="text-lg md:text-2xl font-light tracking-widest text-accent">BUDZ & CO.</span>
          </div>
          <div className="hidden md:flex items-center gap-12 md:gap-16">
            <a href="/" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              SHOP
            </a>
            <a href="/collections" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              COLLECTIONS
            </a>
            <a href="/about" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              ABOUT
            </a>
            <a href="/contact" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              CONTACT
            </a>
          </div>
          <div className="flex items-center gap-3 md:gap-6">
            <button className="p-2 hover:text-accent transition-colors text-white/60 hover:text-white/90">
              <Search className="w-4 md:w-5 h-4 md:h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-8">
        <div className="container">
          {/* Header */}
          <div className="mb-8 md:mb-16 text-center">
            <p className="text-xs font-light text-accent tracking-widest uppercase mb-3 md:mb-4">Nossa Coleção</p>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-light text-white mb-4 md:mb-6 tracking-tight">
              Craft Your Vibe
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/60 max-w-2xl mx-auto font-light leading-relaxed px-2">
              Explore nossa linha completa de camisetas com designs únicos e exclusivos
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8 md:mb-12 space-y-4 md:space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-white/40" />
              <input
                type="text"
                placeholder="Buscar camiseta..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 md:pl-12 pr-3 md:pr-4 py-2 md:py-3 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none transition-colors duration-300 font-light text-sm md:text-base"
              />
            </div>

            {/* Color Filter */}
            <div>
              <label className="block text-xs md:text-sm font-light text-white/70 mb-2 md:mb-3">Filtrar por cor:</label>
              <div className="flex flex-wrap gap-2 md:gap-3">
                <button
                  onClick={() => setSelectedColor(null)}
                  className={`px-3 md:px-4 py-2 border text-xs md:text-sm font-light transition-all ${
                    selectedColor === null
                      ? "border-accent text-accent bg-accent/10"
                      : "border-white/20 text-white/70 hover:border-white/40"
                  }`}
                >
                  Todas
                </button>
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 md:px-4 py-2 border text-xs md:text-sm font-light transition-all ${
                      selectedColor === color
                        ? "border-accent text-accent bg-accent/10"
                        : "border-white/20 text-white/70 hover:border-white/40"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <p className="text-xs md:text-sm text-white/50 font-light">
              Mostrando {currentProducts.length} de {filteredProducts.length} produtos
            </p>
          </div>

          {/* Products Grid - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 mb-10 md:mb-12">
            {currentProducts.length > 0 ? (
              currentProducts.map((product) => (
                <div
                  key={product.id}
                  className="group cursor-pointer transition-all duration-700"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="relative h-56 sm:h-64 md:h-80 lg:h-96 overflow-hidden bg-secondary/5 border border-white/10 mb-3 md:mb-4 lg:mb-6">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                    {hoveredProduct === product.id && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button className="px-4 md:px-6 py-2 md:py-3 border border-white/70 text-white hover:border-accent hover:text-accent transition-all duration-300 text-xs md:text-sm font-light tracking-widest uppercase">
                          Ver Detalhes
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 md:space-y-3">
                    <h3 className="font-light text-base md:text-lg lg:text-xl tracking-tight text-white line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs md:text-sm text-white/50 font-light line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center pt-2 border-t border-white/10">
                      <p className="text-xs md:text-sm text-accent font-light tracking-widest">
                        {product.color}
                      </p>
                      <p className="text-sm md:text-base lg:text-lg font-light text-white">
                        R$ {product.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 md:py-16">
                <p className="text-base md:text-lg text-white/60 font-light">Nenhum produto encontrado</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 md:gap-3 flex-wrap">
              <button
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 md:px-6 py-2 md:py-3 border border-white/40 text-white/70 hover:border-white hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-xs md:text-sm font-light tracking-widest uppercase"
              >
                Anterior
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-2 md:px-4 py-2 md:py-3 border transition-all duration-300 text-xs md:text-sm font-light tracking-widest uppercase ${
                    currentPage === page
                      ? "border-accent text-accent bg-accent/10"
                      : "border-white/40 text-white/70 hover:border-white hover:text-white"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 md:px-6 py-2 md:py-3 border border-white/40 text-white/70 hover:border-white hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-xs md:text-sm font-light tracking-widest uppercase"
              >
                Próxima
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
