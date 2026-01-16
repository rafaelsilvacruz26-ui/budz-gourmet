import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

export default function OrderConfirmation() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-32 pb-20">
        <div className="container px-8 text-center space-y-8">
          <h1 className="text-4xl font-light text-white">Confirmação de Pedido</h1>
          <p className="text-xl text-white/70 font-light">Você precisa estar logado</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-20">
      <div className="container px-8 max-w-2xl mx-auto">
        {/* Success Message */}
        <div className="text-center space-y-8 mb-16">
          <div className="text-7xl text-accent font-light">✓</div>
          <h1 className="text-5xl font-light text-white">Pedido Confirmado!</h1>
          <p className="text-xl text-white/70 font-light">
            Obrigado pela sua compra. Você receberá um email de confirmação em breve.
          </p>
        </div>

        {/* Order Details */}
        <div className="border border-white/10 p-8 space-y-8 mb-12">
          <div>
            <h2 className="text-sm font-light text-accent tracking-widest uppercase mb-4">Número do Pedido</h2>
            <p className="text-3xl font-light text-white">#2024001</p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-light text-accent tracking-widest uppercase mb-2">Data</h3>
              <p className="text-white font-light">{new Date().toLocaleDateString("pt-BR")}</p>
            </div>
            <div>
              <h3 className="text-sm font-light text-accent tracking-widest uppercase mb-2">Status</h3>
              <p className="text-white font-light">Processando</p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <h3 className="text-sm font-light text-accent tracking-widest uppercase mb-4">Itens do Pedido</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-white font-light">
                <span>Gourmet Vibes - Tamanho P</span>
                <span>R$ 89,90</span>
              </div>
              <div className="flex justify-between text-white font-light">
                <span>Ice Dry Hash - Tamanho M</span>
                <span>R$ 89,90</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <h3 className="text-sm font-light text-accent tracking-widest uppercase mb-4">Endereço de Entrega</h3>
            <p className="text-white/80 font-light leading-relaxed">
              Rua Exemplo, 123<br />
              Apto 101<br />
              Bairro - São Paulo, SP<br />
              CEP: 01234-567
            </p>
          </div>

          <div className="border-t border-white/10 pt-8 space-y-3">
            <div className="flex justify-between text-white/70 font-light">
              <span>Subtotal</span>
              <span>R$ 179,80</span>
            </div>
            <div className="flex justify-between text-white/70 font-light">
              <span>Frete</span>
              <span>R$ 10,00</span>
            </div>
            <div className="flex justify-between text-lg text-white font-light border-t border-white/10 pt-3">
              <span>Total</span>
              <span>R$ 189,80</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white/5 border border-white/10 p-8 space-y-6 mb-12">
          <h2 className="text-xl font-light text-white">Próximos Passos</h2>

          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="text-accent font-light text-lg">1</div>
              <div>
                <p className="text-white font-light">Confirme seu email</p>
                <p className="text-sm text-white/60 font-light">Verifique sua caixa de entrada para confirmar o pedido</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-accent font-light text-lg">2</div>
              <div>
                <p className="text-white font-light">Acompanhe seu pedido</p>
                <p className="text-sm text-white/60 font-light">Você receberá atualizações sobre o status de entrega</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-accent font-light text-lg">3</div>
              <div>
                <p className="text-white font-light">Receba seu pedido</p>
                <p className="text-sm text-white/60 font-light">Entrega estimada em 5-7 dias úteis</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/meus-pedidos")}
            className="px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-foreground transition-all duration-300 text-sm font-light tracking-widest uppercase"
          >
            Ver Meus Pedidos
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 border border-white/50 text-white hover:border-accent hover:text-accent transition-all duration-300 text-sm font-light tracking-widest uppercase"
          >
            Continuar Comprando
          </button>
        </div>
      </div>
    </div>
  );
}
