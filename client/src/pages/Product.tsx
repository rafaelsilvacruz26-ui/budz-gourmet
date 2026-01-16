import { Button } from "@/components/ui/button";
import { ShoppingCart, Search, ChevronLeft, Star } from "lucide-react";
import { useState } from "react";
import { useRoute } from "wouter";

/**
 * Budz & Co. - Product Detail Page
 * Design Philosophy: Premium product showcase with zoom, reviews, and detailed specifications
 */

const productDetails: Record<string, any> = {
  "ice-dry-hash": {
    name: "Ice Dry Hash",
    price: 89.00,
    image: "/images/ice_dry_hash.webp",
    description: "Botanical mystique meets urban edge",
    fullDescription:
      "A premium t-shirt featuring our signature Ice Dry Hash design. This piece combines botanical artistry with urban aesthetics, perfect for those who appreciate the intersection of nature and contemporary style.",
    color: "Teal",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    material: "100% Premium Cotton",
    care: "Machine wash cold, tumble dry low",
    reviews: [
      { author: "Alex M.", rating: 5, text: "Excelente qualidade e design impecável!" },
      { author: "Jordan P.", rating: 5, text: "Ficou perfeito, entrega rápida." },
      { author: "Sam K.", rating: 4, text: "Muito bom, mas esperava um pouco mais de peso no tecido." },
    ],
  },
  "gourmet-vibes": {
    name: "Gourmet Vibes",
    price: 89.00,
    image: "/images/gourmet_vibes.webp",
    description: "Culinary inspiration in wearable form",
    fullDescription:
      "Inspired by the sophistication of gourmet culture, this design brings culinary artistry to your wardrobe. A statement piece for those who celebrate the finer things in life.",
    color: "Cream",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    material: "100% Premium Cotton",
    care: "Machine wash cold, tumble dry low",
    reviews: [
      { author: "Taylor R.", rating: 5, text: "Adorei! A cor é perfeita." },
      { author: "Casey B.", rating: 5, text: "Design sofisticado e confortável." },
    ],
  },
  "golden-pattern": {
    name: "Golden Pattern",
    price: 89.00,
    image: "/images/golden_pattern.webp",
    description: "Timeless elegance with botanical grace",
    fullDescription:
      "Our Golden Pattern collection represents timeless elegance. With intricate botanical motifs rendered in warm tones, this piece is designed for those who appreciate refined aesthetics.",
    color: "Mauve",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    material: "100% Premium Cotton",
    care: "Machine wash cold, tumble dry low",
    reviews: [
      { author: "Morgan L.", rating: 5, text: "Absolutamente lindo!" },
    ],
  },
  "geometric-leaf": {
    name: "Geometric Leaf",
    price: 89.00,
    image: "/images/geometric_leaf.webp",
    description: "Modern geometry meets nature's symmetry",
    fullDescription:
      "Where modern geometry meets natural symmetry. This design celebrates the mathematical beauty found in nature, perfect for those who appreciate both art and science.",
    color: "Terracotta",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    material: "100% Premium Cotton",
    care: "Machine wash cold, tumble dry low",
    reviews: [
      { author: "Riley S.", rating: 5, text: "Qualidade premium, design único." },
      { author: "Drew M.", rating: 5, text: "Perfeito!" },
    ],
  },
};

export default function Product() {
  const [match, params] = useRoute("/product/:id");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!match) {
    return null;
  }

  const productId = params?.id as string;
  const product = productDetails[productId];

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-light text-white">Produto não encontrado</h1>
          <a href="/" className="text-accent hover:text-accent/80 font-light">
            Voltar para home
          </a>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const averageRating = product.reviews.length > 0
    ? (product.reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / product.reviews.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/50 to-transparent backdrop-blur-md">
        <div className="container flex items-center justify-between h-24 px-8">
          <a href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">Back</span>
          </a>
          <span className="text-2xl font-light tracking-widest text-accent">BUDZ & CO.</span>
          <div className="flex items-center gap-6">
            <button className="p-2 hover:text-accent transition-colors text-white/60 hover:text-white/90">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:text-accent transition-colors text-white/60 hover:text-white/90">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Product Section */}
      <section className="pt-40 pb-20">
        <div className="container px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Image Gallery */}
            <div className="space-y-6">
              <div className="relative h-96 md:h-[600px] overflow-hidden bg-secondary/5 border border-white/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover cursor-zoom-in hover:scale-110 transition-transform duration-500"
                  style={{ transform: `scale(${zoomLevel})` }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width;
                    const y = (e.clientY - rect.top) / rect.height;
                    setZoomLevel(1.5);
                  }}
                  onMouseLeave={() => setZoomLevel(1)}
                />
              </div>
              <div className="flex gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-20 h-20 border border-white/20 cursor-pointer hover:border-accent transition-colors">
                    <img src={product.image} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8 pt-8">
              {/* Header */}
              <div className="space-y-4">
                <p className="text-xs font-light text-accent tracking-widest uppercase">
                  Inaugural Collection
                </p>
                <h1 className="text-5xl md:text-6xl font-light text-white tracking-tight">
                  {product.name}
                </h1>
                <p className="text-lg text-white/60 font-light">
                  {product.description}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(parseFloat(averageRating as string))
                          ? "fill-accent text-accent"
                          : "text-white/20"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-white/60 font-light">
                  {averageRating} ({product.reviews.length} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="text-4xl font-light text-accent tracking-tight">
                ${product.price.toFixed(2)}
              </div>

              {/* Description */}
              <p className="text-white/70 leading-relaxed font-light">
                {product.fullDescription}
              </p>

              {/* Size Selection */}
              <div className="space-y-4">
                <label className="text-sm font-light text-white tracking-widest uppercase">
                  Size
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 border transition-all duration-300 text-sm font-light tracking-widest ${
                        selectedSize === size
                          ? "border-accent text-accent bg-accent/10"
                          : "border-white/20 text-white/60 hover:border-white/40"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-4">
                <label className="text-sm font-light text-white tracking-widest uppercase">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 border border-white/20 text-white hover:border-accent hover:text-accent transition-colors"
                  >
                    −
                  </button>
                  <span className="text-white font-light w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 border border-white/20 text-white hover:border-accent hover:text-accent transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className={`w-full px-8 py-4 border transition-all duration-300 text-sm font-light tracking-widest uppercase ${
                  addedToCart
                    ? "border-accent bg-accent/20 text-accent"
                    : "border-accent text-accent hover:bg-accent hover:text-foreground"
                }`}
              >
                {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
              </button>

              {/* Product Details */}
              <div className="border-t border-white/10 pt-8 space-y-4">
                <div className="flex justify-between">
                  <span className="text-white/60 font-light">Material</span>
                  <span className="text-white font-light">{product.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60 font-light">Color</span>
                  <span className="text-white font-light">{product.color}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60 font-light">Care</span>
                  <span className="text-white font-light">{product.care}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mt-32 border-t border-white/10 pt-20">
            <h2 className="text-4xl font-light text-white mb-12 tracking-tight">
              Customer Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {product.reviews.map((review: any, idx: number) => (
                <div key={idx} className="space-y-4 border-l border-accent/30 pl-8">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-light">{review.author}</h4>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "fill-accent text-accent"
                              : "text-white/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-white/70 font-light">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
