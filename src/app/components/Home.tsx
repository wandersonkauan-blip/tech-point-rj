import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useCart, Product } from './CartContext';
import { ShoppingCart, Cpu, Keyboard, Monitor, Mouse, Laptop, Star, Zap, TrendingUp, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const products: Product[] = [
  { id: 1, name: 'HyperX Teclado Gamer HyperX Alloy Core RGB', price: 299.90, category: 'Periféricos', icon: Keyboard, imageUrl: 'https://m.media-amazon.com/images/I/51KlE8hSPYL._AC_SX679_.jpg' },
  { id: 2, name: 'Mouse Gamer Sem Fio Redragon', price: 189.90, category: 'Periféricos', icon: Mouse, imageUrl: 'https://images7.kabum.com.br/produtos/fotos/1003727/mouse-gamer-sem-fio-redragon-ebony-standard-rgb-24000-dpi-com-carregador-preto-m998-std-1k_1773163800_gg.jpg' },
  { id: 3, name: 'Monitor AOC AGON 27" 144Hz', price: 699.90, category: 'Monitores', icon: Monitor, imageUrl: 'https://m.media-amazon.com/images/I/71RpoYhSWJL._AC_SX679_.jpg' },
  { id: 4, name: 'Notebook Gamer Acer Nitro V15', price: 2299.90, category: 'Computadores', icon: Laptop, imageUrl: 'https://m.media-amazon.com/images/I/41V8oSlPoiL._AC_SX679_.jpg' },
  { id: 5, name: 'PC Gamer RTX 4060', price: 5999.90, category: 'Computadores', icon: Cpu, imageUrl: 'https://images.unsplash.com/photo-1626218174358-7769486c4b79?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 6, name: 'Teclado Sem Fio Redrangon Lakshimi', price: 149.90, category: 'Periféricos', icon: Keyboard, imageUrl: 'https://m.media-amazon.com/images/I/51mPtF8N49L._AC_SX679_.jpg' },
  { id: 7, name: 'Monitor Gamer LG UltraGear 34" 180Hz', price: 1799.90, category: 'Monitores', icon: Monitor, imageUrl: 'https://m.media-amazon.com/images/I/61aIuJu0M0L._AC_SX679_.jpg' },
  { id: 8, name: 'Mouse gamer Razer DeathAdder Essential', price: 129.90, category: 'Periféricos', icon: Mouse, imageUrl: 'https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

export function Home() {
  const { addToCart, getTotalItems } = useCart();
  const navigate = useNavigate();

const [products, setProducts] = useState<Product[]>([]);

useEffect(() => {
  fetch("http://localhost:3001/api/produtos")
    .then((response) => response.json())
    .then((data) => {
  const imagens: Record<number, string> = {
  1: 'https://m.media-amazon.com/images/I/51KlE8hSPYL._AC_SX679_.jpg',
  2: 'https://images7.kabum.com.br/produtos/fotos/1003727/mouse-gamer-sem-fio-redragon-ebony-standard-rgb-24000-dpi-com-carregador-preto-m998-std-1k_1773163800_gg.jpg',
  3: 'https://m.media-amazon.com/images/I/71RpoYhSWJL._AC_SX679_.jpg',
  4: 'https://m.media-amazon.com/images/I/41V8oSlPoiL._AC_SX679_.jpg',
  5: 'https://images.unsplash.com/photo-1626218174358-7769486c4b79?q=80&w=1074&auto=format&fit=crop',
  6: 'https://m.media-amazon.com/images/I/51mPtF8N49L._AC_SX679_.jpg',
  7: 'https://m.media-amazon.com/images/I/61aIuJu0M0L._AC_SX679_.jpg',
  8: 'https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?q=80&w=764&auto=format&fit=crop'
};

const produtosFormatados = data.map((p: any) => ({
  id: p.id,
  name: p.nome,
  price: Number(p.preco),
  category:
    p.nome.includes("Monitor")
      ? "Monitores"
      : p.nome.includes("Notebook") || p.nome.includes("PC")
      ? "Computadores"
      : "Periféricos",
  imageUrl: imagens[p.id],
  quantity: 1
}));

  setProducts(produtosFormatados);
})
    .catch((error) => {
      console.error("Erro ao buscar produtos:", error);
    });
}, []);

  const handleAddToCart = async (product: Product) => {
  addToCart(product);

  try {
    await fetch("http://localhost:3001/api/carrinho", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        produto_id: product.id,
        quantidade: 1,
      }),
    });

    toast.success(`${product.name} adicionado ao carrinho!`);
  } catch (error) {
    toast.error("Erro ao salvar carrinho");
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white py-16 md:py-24">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djhoOHYtOGgtOHpNMTYgMzZ2OGg4di04aC04eiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-4 bg-blue-500/20 text-blue-200 border-blue-400/30 backdrop-blur-sm">
            <Zap className="h-3 w-3 mr-1" />
            Ofertas Exclusivas
          </Badge>
          <h1 className="text-3xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-transparent">
            Bem-vindo à TechPoint RJ
          </h1>
          <p className="text-base md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Produtos e serviços de informática com qualidade e tecnologia de ponta.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/30 transition-all duration-300 hover:scale-105"
              onClick={() => window.scrollTo({ top: 400, behavior: 'smooth' })}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Ver Produtos
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105"
              onClick={() => navigate('/agendar')}
            >
              <Calendar className="mr-2 h-5 w-5" />
              Agendar Serviço
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Produtos em Destaque
            </h2>
            <p className="text-slate-600 text-sm md:text-base">Os melhores equipamentos do mercado</p>
          </div>
          {getTotalItems() > 0 && (
            <div className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2.5 rounded-full shadow-lg shadow-blue-500/30 animate-pulse">
              <ShoppingCart className="h-5 w-5" />
              <span className="text-sm md:text-base font-semibold">{getTotalItems()} {getTotalItems() === 1 ? 'item' : 'itens'}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, index) => {
            const isPopular = index % 3 === 0;
            return (
              <Card
                key={product.id}
                className="group hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 flex flex-col border-slate-200 hover:border-blue-300 hover:-translate-y-2 relative overflow-hidden bg-white"
              >
                {isPopular && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0 shadow-lg shadow-amber-500/50">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="p-5">
                  <div className="w-full h-56 rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-slate-100 to-slate-200 relative">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <Badge variant="outline" className="w-fit mb-2 text-xs border-slate-300 text-slate-600">
                    {product.category}
                  </Badge>
                  <CardTitle className="text-base md:text-lg group-hover:text-blue-600 transition-colors duration-300">
                    {product.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 pt-0">
                  <div className="flex items-baseline gap-2">
                    <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      R$ {product.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">ou 12x sem juros</p>
                </CardContent>
                <CardFooter className="p-5 pt-0 mt-auto">
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="w-full gap-2 text-sm md:text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-blue-600/40"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Adicionar ao Carrinho
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center p-6 border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Entrega Rápida</h3>
            <p className="text-sm text-slate-600">Receba seus produtos com agilidade e segurança</p>
          </Card>
          <Card className="text-center p-6 border-slate-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="h-6 w-6 text-white fill-current" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Qualidade Garantida</h3>
            <p className="text-sm text-slate-600">Produtos originais com garantia de fábrica</p>
          </Card>
          <Card className="text-center p-6 border-slate-200 hover:border-green-300 transition-all duration-300 hover:shadow-lg">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Melhor Preço</h3>
            <p className="text-sm text-slate-600">Ofertas imbatíveis e condições especiais</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
