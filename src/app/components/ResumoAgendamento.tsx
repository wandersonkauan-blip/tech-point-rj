import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { CheckCircle, Calendar, User, Phone, Wrench, FileText, Home } from 'lucide-react';
import { AgendamentoData } from './Agendamento';

export function ResumoAgendamento() {
  const [agendamento, setAgendamento] = useState<AgendamentoData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem('agendamento');
    if (saved) {
      setAgendamento(JSON.parse(saved));
    } else {
      navigate('/agendar');
    }
  }, [navigate]);

  if (!agendamento) {
    return null;
  }

  const formatarData = (dataString: string) => {
    const data = new Date(dataString);
    return data.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 py-6 md:py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <Card className="shadow-2xl border-slate-200">
          <CardHeader className="space-y-3 text-center bg-gradient-to-r from-green-50 to-emerald-50/50 rounded-t-lg border-b pb-8">
            <div className="flex items-center justify-center mb-2">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-2xl shadow-lg shadow-green-600/30 animate-pulse">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Agendamento Confirmado!
            </CardTitle>
            <CardDescription className="text-base md:text-lg">
              Seu serviço foi agendado com sucesso. Confira os detalhes abaixo.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 p-6 md:p-8">
            <Separator />

            <div className="space-y-5 bg-gradient-to-br from-white to-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-lg">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600 mb-1">Nome do Cliente</p>
                  <p className="font-bold text-slate-900">{agendamento.nomeCliente}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2.5 rounded-lg">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600 mb-1">Telefone</p>
                  <p className="font-bold text-slate-900">{agendamento.telefone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-2.5 rounded-lg">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600 mb-1">Data e Hora</p>
                  <p className="font-bold text-slate-900">{formatarData(agendamento.data)}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2.5 rounded-lg">
                  <Wrench className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600 mb-1">Tipo de Serviço</p>
                  <p className="font-bold text-slate-900">{agendamento.tipoServico}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 rounded-lg">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600 mb-1">Descrição do Problema</p>
                  <p className="font-bold text-slate-900">{agendamento.descricaoProblema}</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-5 shadow-sm">
              <p className="text-sm text-blue-900 leading-relaxed">
                <strong className="text-blue-800 text-base">Importante:</strong> Enviaremos uma confirmação por SMS e email.
                Chegue com 10 minutos de antecedência.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                onClick={() => navigate('/')}
                className="w-full sm:flex-1 gap-2 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 transition-all duration-300 hover:scale-105"
                size="lg"
              >
                <Home className="h-5 w-5" />
                Voltar ao Início
              </Button>
              <Button
                onClick={() => {
                  localStorage.removeItem('agendamento');
                  navigate('/agendar');
                }}
                variant="outline"
                className="w-full sm:flex-1 gap-2 h-12 border-2 border-slate-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
                size="lg"
              >
                <Calendar className="h-5 w-5" />
                Novo Agendamento
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
