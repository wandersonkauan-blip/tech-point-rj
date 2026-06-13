import { BrowserRouter, Routes, Route } from 'react-router';
import { AuthProvider } from './components/AuthContext';
import { CartProvider } from './components/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Login } from './components/Login';
import { Cadastro } from './components/Cadastro';
import { Agendamento } from './components/Agendamento';
import { ResumoAgendamento } from './components/ResumoAgendamento';
import { Carrinho } from './components/Carrinho';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/agendar" element={<Agendamento />} />
                <Route path="/resumo-agendamento" element={<ResumoAgendamento />} />
                <Route path="/carrinho" element={<Carrinho />} />
              </Routes>
            </main>
            <Footer />
            <Toaster position="bottom-left" />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}