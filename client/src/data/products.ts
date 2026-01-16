export interface Product {
  id: string;
  name: string;
  description: string;
  color: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
}

export const products: Product[] = [
  // Página 1
  {
    id: "budz-golden-character",
    name: "Budz Golden Character",
    description: "Personagem dourado vibrante - Energia e estilo urbano",
    color: "Preto",
    price: 139.90,
    image: "/images/products/budz_golden_character.webp",
    category: "character",
    featured: true,
  },
  {
    id: "gourmet-vibes-ice-dry-hash",
    name: "Gourmet Vibes Ice Dry Hash",
    description: "Design frente e costas - Arte gourmet em bege premium",
    color: "Bege",
    price: 149.90,
    image: "/images/products/gourmet_vibes_ice_dry_hash.webp",
    category: "gourmet",
    featured: true,
  },
  {
    id: "geometric-leaf-coral",
    name: "Geometric Leaf - Coral",
    description: "Design geométrico com folha nas costas - Tom coral exclusivo",
    color: "Coral",
    price: 134.90,
    image: "/images/products/geometric_leaf_coral.webp",
    category: "geometric",
    featured: true,
  },
  {
    id: "sacred-mandala-coral",
    name: "Sacred Mandala - Coral",
    description: "Mandala de folhas sagradas - Arte detalhada nas costas",
    color: "Coral",
    price: 144.90,
    image: "/images/products/sacred_mandala_coral.webp",
    category: "mandala",
  },
  {
    id: "vintage-logo-green",
    name: "Vintage Logo - Green",
    description: "Logo vintage Budz & Co. em verde oliva clássico",
    color: "Verde Oliva",
    price: 129.90,
    image: "/images/products/vintage_logo_green.webp",
    category: "vintage",
  },
  {
    id: "nao-me-prencione",
    name: "Não Me Pren' Cione",
    description: "Design divertido em lilás - Personagem relaxado",
    color: "Lilás",
    price: 134.90,
    image: "/images/products/nao_me_prencione.webp",
    category: "character",
  },
  {
    id: "gourmet-vibes-day",
    name: "Gourmet Vibes Day",
    description: "Ice Day Hash - Vibes gourmet em amarelo suave",
    color: "Amarelo",
    price: 149.90,
    image: "/images/products/gourmet_vibes_day.webp",
    category: "gourmet",
  },
  {
    id: "meditation-budz",
    name: "Meditation Budz",
    description: "Personagem meditando - Paz e equilíbrio em bege",
    color: "Bege",
    price: 139.90,
    image: "/images/products/meditation_budz.webp",
    category: "character",
  },
  {
    id: "ice-dry-hash-premium",
    name: "Ice Dry Hash Premium",
    description: "Arte detalhada Ice Dry Hash - Verde petróleo premium",
    color: "Verde Petróleo",
    price: 154.90,
    image: "/images/products/ice_dry_hash_premium.webp",
    category: "premium",
    featured: true,
  },
  {
    id: "golden-pattern-purple",
    name: "Golden Pattern - Purple",
    description: "Padrão dourado exclusivo nas costas - Roxo elegante",
    color: "Roxo",
    price: 144.90,
    image: "/images/products/golden_pattern_purple.webp",
    category: "pattern",
  },
  {
    id: "artistic-thinker",
    name: "Artistic Thinker",
    description: "Pensador artístico nas costas - Verde oliva urbano",
    color: "Verde Oliva",
    price: 149.90,
    image: "/images/products/artistic_thinker.webp",
    category: "character",
  },
  {
    id: "mandala-burgundy",
    name: "Mandala Burgundy",
    description: "Mandala dourada em burgundy sofisticado",
    color: "Burgundy",
    price: 144.90,
    image: "/images/products/mandala_burgundy.webp",
    category: "mandala",
  },

  // Página 2
  {
    id: "happy-vibes-teal",
    name: "Happy Vibes - Teal",
    description: "Personagem feliz nas costas - Verde escuro vibrante",
    color: "Teal",
    price: 134.90,
    image: "/images/products/happy_vibes_teal.webp",
    category: "character",
  },
  {
    id: "cannabis-gourmet-extraction",
    name: "Cannabis Gourmet Extraction",
    description: "Arte técnica Ice Dry Hash - Verde escuro premium",
    color: "Verde Escuro",
    price: 154.90,
    image: "/images/products/cannabis_gourmet_extraction.webp",
    category: "premium",
    featured: true,
  },
  {
    id: "golden-leaf-minimal",
    name: "Golden Leaf Minimal",
    description: "Folha dourada discreta - Preto clássico",
    color: "Preto",
    price: 129.90,
    image: "/images/products/golden_leaf_minimal.webp",
    category: "minimal",
  },
  {
    id: "white-minimal-edition",
    name: "White Minimal Edition",
    description: "Logo minimalista Budz 2 CO. - Branco clean",
    color: "Branco",
    price: 119.90,
    image: "/images/products/white_minimal_edition.webp",
    category: "minimal",
  },
  {
    id: "navy-minimal",
    name: "Navy Minimal",
    description: "Elegância minimalista - Azul marinho sofisticado",
    color: "Azul Marinho",
    price: 124.90,
    image: "/images/products/navy_minimal.webp",
    category: "minimal",
  },
  {
    id: "charcoal-discrete-leaf",
    name: "Charcoal Discrete Leaf",
    description: "Folha discreta - Cinza carvão urbano",
    color: "Cinza Carvão",
    price: 119.90,
    image: "/images/products/charcoal_discrete_leaf.webp",
    category: "minimal",
  },
];

export const categories = [
  { id: "all", name: "Todos" },
  { id: "character", name: "Personagens" },
  { id: "gourmet", name: "Gourmet" },
  { id: "geometric", name: "Geométrico" },
  { id: "mandala", name: "Mandala" },
  { id: "vintage", name: "Vintage" },
  { id: "premium", name: "Premium" },
  { id: "pattern", name: "Padrões" },
  { id: "minimal", name: "Minimalista" },
];

export const getFeaturedProducts = () => products.filter(p => p.featured);
export const getProductsByCategory = (category: string) => 
  category === "all" ? products : products.filter(p => p.category === category);
export const getProductById = (id: string) => products.find(p => p.id === id);
