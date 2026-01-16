import { useState } from "react";
import { Plus, Edit2, Trash2, Eye, LogOut, BarChart3, ShoppingBag, Users, TrendingUp } from "lucide-react";
import { products } from "@/data/products";

interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  quantity: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  date: string;
}

const mockOrders: Order[] = [
  {
    id: "ORD001",
    customer: "João Silva",
    email: "joao@email.com",
    product: "Geometric Leaf - Coral",
    quantity: 2,
    total: 269.80,
    status: "delivered",
    date: "2026-01-15",
  },
  {
    id: "ORD002",
    customer: "Maria Santos",
    email: "maria@email.com",
    product: "Ice Dry Hash Premium",
    quantity: 1,
    total: 154.90,
    status: "processing",
    date: "2026-01-14",
  },
  {
    id: "ORD003",
    customer: "Pedro Costa",
    email: "pedro@email.com",
    product: "Budz Golden Character",
    quantity: 3,
    total: 419.70,
    status: "shipped",
    date: "2026-01-13",
  },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "products" | "orders" | "customers">("dashboard");
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);

  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = mockOrders.length;
  const totalProducts = products.length;
  const totalCustomers = new Set(mockOrders.map(o => o.email)).size;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-500/20 text-green-400";
      case "shipped":
        return "bg-blue-500/20 text-blue-400";
      case "processing":
        return "bg-yellow-500/20 text-yellow-400";
      case "pending":
        return "bg-gray-500/20 text-gray-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Admin Header */}
      <div className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container flex items-center justify-between h-20 px-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-light tracking-widest text-white">BUDZ ADMIN</h1>
              <p className="text-xs text-white/50">Painel de Controle</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-accent text-white/70 hover:text-accent transition-all text-sm font-light">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-24 pb-12">
        <div className="container px-8">
          {/* Tabs */}
          <div className="flex gap-8 mb-12 border-b border-white/10 pb-6">
            {[
              { id: "dashboard", label: "Dashboard", icon: BarChart3 },
              { id: "products", label: "Produtos", icon: ShoppingBag },
              { id: "orders", label: "Pedidos", icon: TrendingUp },
              { id: "customers", label: "Clientes", icon: Users },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center gap-2 pb-3 border-b-2 transition-all text-sm font-light tracking-wide ${
                  activeTab === id
                    ? "border-accent text-accent"
                    : "border-transparent text-white/50 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-12">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: "Receita Total", value: `R$ ${totalRevenue.toFixed(2)}`, icon: TrendingUp, color: "accent" },
                  { label: "Total de Pedidos", value: totalOrders.toString(), icon: ShoppingBag, color: "blue" },
                  { label: "Produtos", value: totalProducts.toString(), icon: ShoppingBag, color: "green" },
                  { label: "Clientes", value: totalCustomers.toString(), icon: Users, color: "purple" },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="p-6 border border-white/10 bg-secondary/5 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-light text-white/70 tracking-wide">{label}</h3>
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <p className="text-3xl font-light text-white">{value}</p>
                  </div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="border border-white/10 bg-secondary/5 rounded-lg p-8">
                <h2 className="text-xl font-light text-white mb-6 tracking-tight">Pedidos Recentes</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-4 px-4 font-light text-white/70 text-xs tracking-widest">ID</th>
                        <th className="text-left py-4 px-4 font-light text-white/70 text-xs tracking-widest">Cliente</th>
                        <th className="text-left py-4 px-4 font-light text-white/70 text-xs tracking-widest">Produto</th>
                        <th className="text-left py-4 px-4 font-light text-white/70 text-xs tracking-widest">Total</th>
                        <th className="text-left py-4 px-4 font-light text-white/70 text-xs tracking-widest">Status</th>
                        <th className="text-left py-4 px-4 font-light text-white/70 text-xs tracking-widest">Data</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockOrders.map((order) => (
                        <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="py-4 px-4 text-white/70">{order.id}</td>
                          <td className="py-4 px-4 text-white">{order.customer}</td>
                          <td className="py-4 px-4 text-white/70">{order.product}</td>
                          <td className="py-4 px-4 text-white">R$ {order.total.toFixed(2)}</td>
                          <td className="py-4 px-4">
                            <span className={`px-3 py-1 rounded text-xs font-light ${getStatusColor(order.status)}`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-white/70">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Produtos</h2>
              <button className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90">
                + Novo Produto
              </button>
            </div>

            {products && products.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 text-left">Nome</th>
                      <th className="px-4 py-2 text-left">Preço</th>
                      <th className="px-4 py-2 text-left">Estoque</th>
                      <th className="px-4 py-2 text-left">Status</th>
                      <th className="px-4 py-2 text-left">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-2">{product.name}</td>
                        <td className="px-4 py-2">R$ {parseFloat(product.price as any).toFixed(2)}</td>
                        <td className="px-4 py-2">{product.stock}</td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-1 rounded text-sm ${
                            product.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }`}>
                            {product.isActive ? "Ativo" : "Inativo"}
                          </span>
                        </td>
                        <td className="px-4 py-2 space-x-2">
                          <button className="text-blue-600 hover:text-blue-800">Editar</button>
                          <button className="text-red-600 hover:text-red-800">Deletar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Nenhum produto cadastrado
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Pedidos</h2>

            {orders && orders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 text-left">ID</th>
                      <th className="px-4 py-2 text-left">Cliente</th>
                      <th className="px-4 py-2 text-left">Total</th>
                      <th className="px-4 py-2 text-left">Status</th>
                      <th className="px-4 py-2 text-left">Data</th>
                      <th className="px-4 py-2 text-left">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-2">#{order.id}</td>
                        <td className="px-4 py-2">Cliente #{order.userId}</td>
                        <td className="px-4 py-2">R$ {parseFloat(order.totalAmount as any).toFixed(2)}</td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-1 rounded text-sm ${
                            order.status === "delivered"
                              ? "bg-green-100 text-green-800"
                              : order.status === "cancelled"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          {new Date(order.createdAt).toLocaleDateString("pt-BR")}
                        </td>
                        <td className="px-4 py-2 space-x-2">
                          <button className="text-blue-600 hover:text-blue-800">Ver</button>
                          <button className="text-green-600 hover:text-green-800">Atualizar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Nenhum pedido ainda
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-2xl font-bold">Configurações</h2>

            <div className="bg-blue-50 border border-blue-200 rounded p-4 space-y-4">
              <h3 className="font-bold text-blue-900">Integração Stripe</h3>
              <p className="text-sm text-blue-800">
                Para receber pagamentos, configure sua chave Stripe aqui
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stripe Public Key
                  </label>
                  <input
                    type="password"
                    placeholder="pk_live_..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stripe Secret Key
                  </label>
                  <input
                    type="password"
                    placeholder="sk_live_..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary"
                  />
                </div>
                <button className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90">
                  Salvar Configurações
                </button>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded p-4 space-y-4">
              <h3 className="font-bold text-green-900">Informações da Loja</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email de Contato
                  </label>
                  <input
                    type="email"
                    placeholder="contato@budz.com.br"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone/WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="+55 11 9xxxx-xxxx"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary"
                  />
                </div>
                <button className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90">
                  Salvar Informações
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
