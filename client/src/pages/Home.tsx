import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Search } from "lucide-react";
import { useState, useEffect, useRef } from "react";

/**
 * Budz & Co. - Ultra Premium Minimalist Design
 * Design Philosophy: Elegant, refined, timeless luxury with serif typography
 * Color Palette: Deep Charcoal, Warm Gold, Cream, Soft Whites
 * Typography: Playfair Display (serif headings), Lora (body)
 * Layout: Generous spacing, minimal elements, focus on imagery
 * Animations: Subtle fade-ins and parallax effects on scroll
 */

interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  color: string;
}

const products: Product[] = [
  {
    id: "ice-dry-hash",
    name: "Ice Dry Hash",
    image: "/images/ice_dry_hash.webp",
    description: "Botanical mystique meets urban edge",
    color: "Teal",
  },
  {
    id: "gourmet-vibes",
    name: "Gourmet Vibes",
    image: "/images/gourmet_vibes.webp",
    description: "Culinary inspiration in wearable form",
    color: "Cream",
  },
  {
    id: "golden-pattern",
    name: "Golden Pattern",
    image: "/images/golden_pattern.webp",
    description: "Timeless elegance with botanical grace",
    color: "Mauve",
  },
  {
    id: "geometric-leaf",
    name: "Geometric Leaf",
    image: "/images/geometric_leaf.webp",
    description: "Modern geometry meets nature's symmetry",
    color: "Terracotta",
  },
];

// Hook para animações ao scroll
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

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const collectionsRef = useScrollAnimation();
  const whyChooseRef = useScrollAnimation();
  const ctaRef = useScrollAnimation();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation - Ultra Minimal */}
      <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/50 to-transparent backdrop-blur-md">
        <div className="container flex items-center justify-between h-24 px-8">
          <div className="flex items-center">
            <a href="/" className="text-2xl font-light tracking-widest text-accent">BUDZ & CO.</a>
          </div>
          <div className="hidden md:flex items-center gap-16">
            <a href="/shop" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              SHOP
            </a>
            <a href="/colecoes" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              COLLECTIONS
            </a>
            <a href="/sobre" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              ABOUT
            </a>
            <a href="/contato" className="text-sm font-light text-white/70 hover:text-accent transition-colors duration-300 tracking-wide">
              CONTACT
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a href="/colecoes" className="p-2 hover:text-accent transition-colors text-white/60 hover:text-white/90">
              <Search className="w-5 h-5" />
            </a>
            <a href="/carrinho" className="p-2 hover:text-accent transition-colors text-white/60 hover:text-white/90">
              <ShoppingCart className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Cinematic Premium */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero_lifestyle_1.png"
            alt="Budz & Co. Lifestyle"
            className="w-full h-full object-cover"
          />
          {/* Subtle Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>

        {/* Content - Minimal and Elegant */}
        <div className="relative h-full flex items-center">
          <div className="max-w-2xl pl-16 animate-fade-in">
            <div className="space-y-12">
              {/* Tagline */}
              <p className="text-sm font-light text-accent tracking-widest uppercase">
                Elevated Essentials. Botanical Influence.
              </p>

              {/* Main Heading - Serif */}
              <h1 className="text-7xl md:text-8xl font-light text-white leading-tight tracking-tight">
                GOURMET
                <br />
                <span className="text-accent font-normal">STREETWEAR</span>
              </h1>

              {/* Description */}
              <p className="text-lg text-white/80 max-w-lg leading-relaxed font-light">
                Premium streetwear inspired by nature. Discover our exclusive collection of elevated essentials designed for the contemporary urbanite.
              </p>

              {/* CTA Button - Minimal Border */}
              <div className="pt-4">
                <a href="/colecoes" className="inline-block px-8 py-3 border border-white/50 text-white hover:border-accent hover:text-accent transition-all duration-300 text-sm font-light tracking-widest uppercase">
                  SHOP NOW
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="absolute bottom-12 left-16 flex gap-6">
          <a href="/colecoes" className="px-6 py-2 border border-white/40 text-white/70 hover:border-white hover:text-white transition-all duration-300 text-xs font-light tracking-widest uppercase">
            NEW ARRIVALS
          </a>
          <a href="/colecoes" className="px-6 py-2 border border-accent/60 text-accent hover:border-accent hover:bg-accent/10 transition-all duration-300 text-xs font-light tracking-widest uppercase">
            BEST SELLERS
          </a>
        </div>
      </section>

      {/* Collections Section */}
      <section 
        ref={collectionsRef.ref}
        className={`py-32 bg-background transition-all duration-1000 ${
          collectionsRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container px-8">
          <div className="mb-24">
            <p className="text-xs font-light text-accent tracking-widest uppercase mb-8">
              Inaugural Collection
            </p>
            <h2 className="text-6xl md:text-7xl font-light text-white mb-8 tracking-tight">
              Craft Your Vibe
            </h2>
            <p className="text-lg text-white/60 max-w-2xl font-light leading-relaxed">
              Designs exclusivos criados por artistas independentes, combinando a autenticidade urbana com a sofisticação gourmet.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, idx) => (
              <div
                key={product.id}
                className={`group cursor-pointer transition-all duration-700 ${
                  collectionsRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="relative h-96 overflow-hidden bg-secondary/5 border border-white/10 mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                  {hoveredProduct === product.id && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <a href={`/product/${product.id}`} className="px-6 py-2 border border-white/70 text-white hover:border-accent hover:text-accent transition-all duration-300 text-xs font-light tracking-widest uppercase">
                        View Details
                      </a>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="font-light text-xl tracking-tight text-white">{product.name}</h3>
                  <p className="text-sm text-white/50 font-light">{product.description}</p>
                  <p className="text-xs text-accent font-light tracking-widest">{product.color}</p>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-16">
            <a href="/colecoes" className="inline-block px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase">
              Ver Coleção Completa
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section 
        ref={whyChooseRef.ref}
        className={`py-32 bg-secondary/5 border-y border-white/10 transition-all duration-1000 ${
          whyChooseRef.isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="container px-8">
          <h2 className="text-6xl font-light text-white mb-24 text-center tracking-tight">
            Why Choose Budz?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {[
              {
                title: "Premium Quality",
                description:
                  "100% premium cotton with high-durability printing that maintains quality wash after wash.",
              },
              {
                title: "Exclusive Art",
                description:
                  "Unique designs created by independent artists, combining urban culture with gourmet aesthetics.",
              },
              {
                title: "Community",
                description:
                  "Join a vibrant community that celebrates individual expression and authentic urban style.",
              },
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className={`space-y-6 border-l border-accent/30 pl-8 transition-all duration-700 ${
                  whyChooseRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <h3 className="text-2xl font-light text-white tracking-tight">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed font-light">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={ctaRef.ref}
        className={`py-40 bg-primary transition-all duration-1000 ${
          ctaRef.isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="container px-8 text-center space-y-12">
          <h2 className="text-6xl md:text-7xl font-light text-white tracking-tight">
            Ready to Express Your Style?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
            Explore our exclusive collection and find the perfect t-shirt that matches your personality
          </p>
          <a href="/colecoes" className="inline-block px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase">
            View Full Collection
          </a>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-background border-t border-white/10">
        <div className="container px-8">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h3 className="text-4xl font-light text-white tracking-tight">
                Stay in the Loop
              </h3>
              <p className="text-white/60 font-light">
                Receba atualizações sobre novas coleções, eventos exclusivos e ofertas especiais direto no seu email.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-3 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none transition-colors duration-300 font-light"
              />
              <button
                type="submit"
                className="px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase whitespace-nowrap"
              >
                {subscribed ? "✓ Subscribed" : "Subscribe"}
              </button>
            </form>

            {subscribed && (
              <p className="text-accent font-light text-sm">
                Obrigado! Verifique seu email para confirmar a inscrição.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-secondary/5 py-20">
        <div className="container px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
            <div>
              <div className="mb-8">
                <span className="font-light text-lg text-white tracking-widest">BUDZ & CO.</span>
              </div>
              <p className="text-sm text-white/50 font-light leading-relaxed">
                Urban art, gourmet culture, unique style.
              </p>
            </div>
            <div>
              <h4 className="font-light mb-8 text-white tracking-widest text-sm uppercase">Links</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="/colecoes" className="text-white/50 hover:text-accent transition-colors font-light">Collection</a></li>
                <li><a href="/sobre" className="text-white/50 hover:text-accent transition-colors font-light">About</a></li>
                <li><a href="/contato" className="text-white/50 hover:text-accent transition-colors font-light">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-light mb-8 text-white tracking-widest text-sm uppercase">Support</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="/faq" className="text-white/50 hover:text-accent transition-colors font-light">FAQ</a></li>
                <li><a href="#" className="text-white/50 hover:text-accent transition-colors font-light">Shipping</a></li>
                <li><a href="#" className="text-white/50 hover:text-accent transition-colors font-light">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-light mb-8 text-white tracking-widest text-sm uppercase">Social</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="text-white/50 hover:text-accent transition-colors font-light">Instagram</a></li>
                <li><a href="#" className="text-white/50 hover:text-accent transition-colors font-light">TikTok</a></li>
                <li><a href="#" className="text-white/50 hover:text-accent transition-colors font-light">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-white/40 font-light">© 2026 Budz & Co. All rights reserved.</p>
            <div className="flex gap-8 mt-6 md:mt-0">
              <a href="#" className="text-sm text-white/40 hover:text-accent transition-colors font-light">Privacy</a>
              <a href="#" className="text-sm text-white/40 hover:text-accent transition-colors font-light">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
