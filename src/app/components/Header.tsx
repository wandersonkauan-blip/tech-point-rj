import { Link, useNavigate } from 'react-router';
import { Button } from './ui/button';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import { LogOut, Calendar, ShoppingCart } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="backdrop-blur-md bg-slate-900/95 border-b border-slate-700/50 text-white sticky top-0 z-50 shadow-lg shadow-slate-900/20">
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
            <ShoppingCart className="h-5 w-5 md:h-6 md:w-6" />
          </div>
          <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            TechPoint RJ
          </span>
        </Link>

        <nav className="flex items-center gap-2 md:gap-3 flex-wrap justify-end">
          <Button
            onClick={() => navigate('/carrinho')}
            variant="outline"
            size="sm"
            className="gap-1 md:gap-2 relative text-xs md:text-sm border-slate-600 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Carrinho</span>
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold animate-pulse shadow-lg shadow-red-500/50">
                {getTotalItems()}
              </span>
            )}
          </Button>

          {user ? (
            <>
              <span className="text-xs md:text-sm hidden lg:inline bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                Olá, {user.name}
              </span>
              <Button
                onClick={() => navigate('/agendar')}
                variant="outline"
                size="sm"
                className="gap-1 md:gap-2 text-xs md:text-sm border-slate-600 hover:border-indigo-500 hover:bg-indigo-500/10 transition-all duration-300"
              >
                <Calendar className="h-4 w-4" />
                <span className="hidden md:inline">Agendar</span>
              </Button>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="gap-1 md:gap-2 text-xs md:text-sm hover:bg-red-500/10 hover:text-red-400 transition-all duration-300"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sair</span>
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={() => navigate('/agendar')}
                variant="outline"
                size="sm"
                className="gap-1 md:gap-2 text-xs md:text-sm border-slate-600 hover:border-indigo-500 hover:bg-indigo-500/10 transition-all duration-300"
              >
                <Calendar className="h-4 w-4" />
                <span className="hidden md:inline">Agendar</span>
              </Button>
              <Button
                onClick={() => navigate('/login')}
                className="text-xs md:text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-blue-600/30"
                size="sm"
              >
                Entrar
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
