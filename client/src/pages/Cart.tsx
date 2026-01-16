import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Trash2, Plus, Minus } from "lucide-react";

interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image?: string;
}

interface AddressData {
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
}

export default function Cart() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [shippingCost, setShippingCost] = useState(10);
  const [address, setAddress] = useState<AddressData>({
    cep: "",
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    localidade: "",
    uf: "",
  });
  const [cepError, setCepError] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("budz_cart");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to load cart", e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("budz_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleQuantityChange = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setCartItems(cartItems.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    ));
  };

  const removeItem = (productId: number) => {
    setCartItems(cartItems.filter(item => item.productId !== productId));
  };

  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cep = e.target.value.replace(/\D/g, "");
    setAddress(prev => ({ ...prev, cep }));
    setCepError("");
  };

  const searchCep = async () => {
    if (address.cep.length !== 8) {
      setCepError("CEP deve ter 8 dígitos");
      return;
    }

    setLoadingCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${address.cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        setCepError("CEP não encontrado");
        setLoadingCep(false);
        return;
      }

      setAddress(prev => ({
        ...prev,
        logradouro: data.logradouro,
        bairro: data.bairro,
        localidade: data.localidade,
        uf: data.uf,
      }));
      setCepError("");
    } catch (error) {
      setCepError("Erro ao buscar CEP");
      console.error(error);
    } finally {
      setLoadingCep(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price as number) * item.quantity, 0);
  const total = subtotal + shippingCost;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-32 pb-20">
        <div className="container px-8 text-center space-y-8">
          <h1 className="text-4xl font-light text-white">Seu Carrinho</h1>
          <p className="text-xl text-white/70 font-light">Seu carrinho está vazio</p>
          <a href="/" className="inline-block px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase">
            Continuar Comprando
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-20">
      <div className="container px-8">
        <h1 className="text-4xl font-light text-white mb-12">Seu Carrinho</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.productId} className="border border-white/10 p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-light text-white">{item.name}</h3>
                    <p className="text-sm text-white/60 font-light">Tamanho: {item.size}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                      className="p-2 hover:bg-white/10 transition"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-white font-light">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                      className="p-2 hover:bg-white/10 transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-white font-light">R$ {((item.price as number) * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary and Shipping */}
          <div className="space-y-8">
            {/* Shipping Address */}
            <div className="border border-white/10 p-6 space-y-4">
              <h2 className="text-xl font-light text-white">Endereço de Entrega</h2>

              <div className="space-y-3">
                <label className="block text-sm font-light text-white/70">CEP</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={address.cep}
                    onChange={handleCepChange}
                    maxLength={8}
                    placeholder="00000000"
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none font-light"
                  />
                  <button
                    onClick={searchCep}
                    disabled={loadingCep}
                    className="px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all disabled:opacity-50 font-light text-sm"
                  >
                    {loadingCep ? "..." : "Buscar"}
                  </button>
                </div>
                {cepError && <p className="text-red-500 text-sm font-light">{cepError}</p>}
              </div>

              {address.logradouro && (
                <>
                  <div className="space-y-3">
                    <label className="block text-sm font-light text-white/70">Rua</label>
                    <input
                      type="text"
                      value={address.logradouro}
                      disabled
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white/60 font-light disabled:opacity-50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <label className="block text-sm font-light text-white/70">Número</label>
                      <input
                        type="text"
                        value={address.numero}
                        onChange={(e) => setAddress(prev => ({ ...prev, numero: e.target.value }))}
                        placeholder="123"
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none font-light"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="block text-sm font-light text-white/70">Complemento</label>
                      <input
                        type="text"
                        value={address.complemento}
                        onChange={(e) => setAddress(prev => ({ ...prev, complemento: e.target.value }))}
                        placeholder="Apto 101"
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none font-light"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <label className="block text-sm font-light text-white/70">Bairro</label>
                      <input
                        type="text"
                        value={address.bairro}
                        disabled
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white/60 font-light disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="block text-sm font-light text-white/70">Cidade/UF</label>
                      <input
                        type="text"
                        value={`${address.localidade}/${address.uf}`}
                        disabled
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white/60 font-light disabled:opacity-50"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Order Summary */}
            <div className="border border-white/10 p-6 space-y-4">
              <h2 className="text-xl font-light text-white">Resumo do Pedido</h2>

              <div className="space-y-3 border-b border-white/10 pb-4">
                <div className="flex justify-between text-white/70 font-light">
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/70 font-light">
                  <span>Frete</span>
                  <span>R$ {shippingCost.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg text-white font-light">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase"
              >
                Ir para Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
