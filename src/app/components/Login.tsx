import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { LogIn } from 'lucide-react';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!email || !password) {
    toast.error('Por favor, preencha todos os campos');
    return;
  }

  try {
    console.log("BOTÃO LOGIN CLICADO");

    const response = await fetch(
      'http://localhost:3001/api/auth/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          senha: password,
        }),
      }
    );

    console.log("STATUS:", response.status);

    const data = await response.json();

if (response.ok) {
  toast.success('Login realizado com sucesso!');
  navigate('/');
  
} else {
      toast.error(data.erro || 'Email ou senha inválidos');
    }
  } catch (error) {
    toast.error('Erro ao conectar ao servidor');
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 flex items-center justify-center p-4 py-8">
      <Card className="w-full max-w-md shadow-2xl border-slate-200">
        <CardHeader className="space-y-3 bg-gradient-to-r from-slate-50 to-blue-50/50 rounded-t-lg border-b pb-8">
          <div className="flex items-center justify-center mb-2">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-2xl shadow-lg shadow-blue-600/30">
              <LogIn className="h-10 w-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl md:text-3xl text-center font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Entrar na sua conta
          </CardTitle>
          <CardDescription className="text-center text-base">
            Digite seu email e senha para acessar
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-slate-700">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 transition-all duration-300 hover:scale-105"
              size="lg"
            >
              Entrar
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            Não tem uma conta?{' '}
            <Link to="/cadastro" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">
              Cadastre-se
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
