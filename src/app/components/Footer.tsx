import { Link } from 'react-router';
import { ShoppingCart, Facebook, Instagram, Twitter, Mail, Phone, MapPin, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                TechPoint RJ
              </span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Sua loja de confiança em tecnologia e informática no Rio de Janeiro.
              Produtos de qualidade e serviços especializados.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-blue-500 p-2.5 rounded-lg transition-all duration-300 hover:scale-110"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-pink-500 p-2.5 rounded-lg transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-sky-500 p-2.5 rounded-lg transition-all duration-300 hover:scale-110"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-bold text-lg mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Página Inicial
                </Link>
              </li>
              <li>
                <Link to="/carrinho" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Carrinho
                </Link>
              </li>
              <li>
                <Link to="/agendar" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Agendar Serviço
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Entrar
                </Link>
              </li>
            </ul>
          </div>

          {/* Categorias */}
          <div>
            <h3 className="font-bold text-lg mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Categorias
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Computadores
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Notebooks
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Periféricos
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Monitores
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-bold text-lg mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Contato
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300">
                  Av. Paris, 84 - Bonsucesso<br />
                  Rio de Janeiro - RJ, 21041-020
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-green-400 flex-shrink-0" />
                <a href="tel:+5521987654321" className="text-sm text-slate-300 hover:text-white transition-colors">
                  (21) 98765-4321
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-purple-400 flex-shrink-0" />
                <a href="mailto:contato@techpointrj.com" className="text-sm text-slate-300 hover:text-white transition-colors">
                  contato@techpointrj.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300">
                  Seg - Sex: 9h às 18h<br />
                  Sáb: 9h às 13h
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400 text-center md:text-left">
              © 2026 TechPoint RJ. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
