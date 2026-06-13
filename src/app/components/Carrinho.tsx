import { useNavigate } from 'react-router';
import { useCart } from './CartContext';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { ShoppingCart, Trash2, Plus, Minus, CreditCard, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function Carrinho() {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const navigate = useNavigate();

  const handleFinalizarCompra = () => {
    if (items.length === 0) {
      toast.error('Seu carrinho está vazio!');
      return;
    }

    toast.success('Pedido realizado com sucesso!', {
      description: `Total: R$ ${getTotalPrice().toFixed(2)}`,
      duration: 5000,
    });

    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 py-6 md:py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="shadow-2xl border-slate-200">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b">
              <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
                  <ShoppingCart className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                Carrinho de Compras
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-12 md:py-16">
              <div className="bg-gradient-to-br from-slate-100 to-slate-200 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="h-16 w-16 text-slate-400" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">Seu carrinho está vazio</h3>
              <p className="text-sm md:text-base text-slate-600 mb-8">Adicione produtos para começar suas compras</p>
              <Button
                onClick={() => navigate('/')}
                className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30"
                size="lg"
              >
                <ArrowLeft className="h-4 w-4" />
                Continuar Comprando
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 py-6 md:py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl border-slate-200">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b">
            <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
                <ShoppingCart className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              Carrinho de Compras
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-4 md:p-6">
            {items.map((item) => {
              return (
                <div key={item.product.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-xl hover:shadow-lg transition-all duration-300">
                  <div className="w-full sm:w-24 h-48 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-slate-100 to-slate-200">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex-1 w-full sm:w-auto">
                    <h4 className="font-medium text-base md:text-lg">{item.product.name}</h4>
                    <p className="text-xs md:text-sm text-slate-500">{item.product.category}</p>
                    <p className="text-base md:text-lg text-green-600 mt-1">
                      R$ {item.product.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                    <div className="flex items-center gap-2 border-2 border-slate-200 rounded-lg bg-white">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="h-9 w-9 p-0 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-10 text-center font-bold text-sm md:text-base bg-slate-50 py-1.5">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="h-9 w-9 p-0 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="text-right min-w-24 md:min-w-28">
                      <p className="font-bold text-lg md:text-xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        R$ {(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        removeFromCart(item.product.id);
                        toast.success('Produto removido do carrinho');
                      }}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-300 h-9 w-9 p-0 rounded-lg"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>

          <Separator />

          <CardFooter className="flex-col items-stretch gap-6 p-6 md:p-8 bg-gradient-to-r from-slate-50 to-blue-50/50 border-t">
            <div className="bg-white rounded-xl p-5 border-2 border-blue-200 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-slate-600">Subtotal:</span>
                <span className="text-lg font-semibold">R$ {getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-base md:text-lg pt-3 border-t-2 border-dashed border-slate-200">
                <span className="font-bold text-slate-900">Total:</span>
                <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  R$ {getTotalPrice().toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="w-full sm:flex-1 gap-2 border-slate-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
                size="lg"
              >
                <ArrowLeft className="h-4 w-4" />
                Continuar Comprando
              </Button>
              <Button
                onClick={handleFinalizarCompra}
                className="w-full sm:flex-1 gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 shadow-xl shadow-green-600/30 transition-all duration-300 hover:scale-105"
                size="lg"
              >
                <CreditCard className="h-5 w-5" />
                Finalizar Compra
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
