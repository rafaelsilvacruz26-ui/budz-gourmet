import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";

export default function Checkout() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"credit" | "pix" | "boleto">("credit");
  const [processing, setProcessing] = useState(false);
  const [orderCreated, setOrderCreated] = useState(false);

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

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price as number) * item.quantity, 0);
  const shippingCost = 10;
  const total = subtotal + shippingCost;

  const createOrderMutation = trpc.orders.create.useMutation();

  const handleCheckout = async () => {
    if (!user) {
      navigate("/");
      return;
    }

    setProcessing(true);

    try {
      // Create order
      const result = await createOrderMutation.mutateAsync({
        totalAmount: total.toString(),
        shippingAddress: "Endereço do cliente",
      });

      setOrderCreated(true);

      // Clear cart
      localStorage.removeItem("budz_cart");

      // Redirect to confirmation
      setTimeout(() => {
        navigate("/confirmacao");
      }, 2000);
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Erro ao processar pedido. Tente novamente.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Carregando...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-32 pb-20">
        <div className="container px-8 text-center space-y-8">
          <h1 className="text-4xl font-light text-white">Checkout</h1>
          <p className="text-xl text-white/70 font-light">Você precisa estar logado para continuar</p>
          <a href="/" className="inline-block px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase">
            Voltar
          </a>
        </div>
      </div>
    );
  }

  if (orderCreated) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-32 pb-20">
        <div className="container px-8 text-center space-y-8">
          <div className="text-6xl text-accent">✓</div>
          <h1 className="text-4xl font-light text-white">Pedido Criado com Sucesso!</h1>
          <p className="text-xl text-white/70 font-light">Você será redirecionado para a confirmação...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-20">
      <div className="container px-8">
        <h1 className="text-4xl font-light text-white mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Payment Method Selection */}
            <div className="border border-white/10 p-6 space-y-4">
              <h2 className="text-xl font-light text-white">Método de Pagamento</h2>

              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border border-white/10 cursor-pointer hover:bg-white/5 transition">
                  <input
                    type="radio"
                    name="payment"
                    value="credit"
                    checked={paymentMethod === "credit"}
                    onChange={(e) => setPaymentMethod(e.target.value as "credit" | "pix" | "boleto")}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="text-white font-light">Cartão de Crédito</p>
                    <p className="text-sm text-white/60 font-light">Parcelado em até 12x</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border border-white/10 cursor-pointer hover:bg-white/5 transition">
                  <input
                    type="radio"
                    name="payment"
                    value="pix"
                    checked={paymentMethod === "pix"}
                    onChange={(e) => setPaymentMethod(e.target.value as "credit" | "pix" | "boleto")}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="text-white font-light">PIX</p>
                    <p className="text-sm text-white/60 font-light">Pagamento instantâneo</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border border-white/10 cursor-pointer hover:bg-white/5 transition">
                  <input
                    type="radio"
                    name="payment"
                    value="boleto"
                    checked={paymentMethod === "boleto"}
                    onChange={(e) => setPaymentMethod(e.target.value as "credit" | "pix" | "boleto")}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="text-white font-light">Boleto Bancário</p>
                    <p className="text-sm text-white/60 font-light">Vencimento em 3 dias</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Card Details (if credit card selected) */}
            {paymentMethod === "credit" && (
              <div className="border border-white/10 p-6 space-y-4">
                <h2 className="text-xl font-light text-white">Dados do Cartão</h2>

                <div className="space-y-3">
                  <label className="block text-sm font-light text-white/70">Número do Cartão</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none font-light"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="block text-sm font-light text-white/70">Validade</label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none font-light"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-light text-white/70">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none font-light"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-light text-white/70">Nome do Titular</label>
                  <input
                    type="text"
                    placeholder="JOÃO SILVA"
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:outline-none font-light"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="border border-white/10 p-6 space-y-6 h-fit sticky top-32">
            <h2 className="text-xl font-light text-white">Resumo do Pedido</h2>

            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm text-white/70 font-light">
                  <span>{item.name} x{item.quantity}</span>
                  <span>R$ {((item.price as number) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4 space-y-3">
              <div className="flex justify-between text-white/70 font-light">
                <span>Subtotal</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/70 font-light">
                <span>Frete</span>
                <span>R$ {shippingCost.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 flex justify-between text-lg text-white font-light">
              <span>Total</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={processing}
              className="w-full px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase disabled:opacity-50"
            >
              {processing ? "Processando..." : "Finalizar Pedido"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
