import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { Calendar, Wrench } from 'lucide-react';

export interface AgendamentoData {
  nomeCliente: string;
  telefone: string;
  data: string;
  tipoServico: string;
  descricaoProblema: string;
}

export function Agendamento() {
  const [formData, setFormData] = useState<AgendamentoData>({
    nomeCliente: '',
    telefone: '',
    data: '',
    tipoServico: '',
    descricaoProblema: '',
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (
    !formData.nomeCliente ||
    !formData.telefone ||
    !formData.data ||
    !formData.tipoServico ||
    !formData.descricaoProblema
  ) {
    toast.error('Por favor, preencha todos os campos');
    return;
  }

  try {
    const response = await fetch(
      'http://localhost:3001/api/agendamentos',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem(
        'agendamento',
        JSON.stringify(formData)
      );

      toast.success('Agendamento criado com sucesso!');
      navigate('/resumo-agendamento');
    } else {
      toast.error(data.erro || 'Erro ao criar agendamento');
    }
  } catch (error) {
    toast.error('Erro ao conectar ao servidor');
  }
};

  const tiposServico = [
    'Manutenção Preventiva',
    'Formatação',
    'Instalação de Software',
    'Remoção de Vírus',
    'Upgrade de Hardware',
    'Reparo de Hardware',
    'Consultoria',
    'Outro'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 py-6 md:py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <Card className="shadow-2xl border-slate-200">
          <CardHeader className="space-y-3 bg-gradient-to-r from-slate-50 to-blue-50/50 rounded-t-lg border-b pb-8">
            <div className="flex items-center justify-center mb-2">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-2xl shadow-lg shadow-blue-600/30">
                <Calendar className="h-10 w-10 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl md:text-3xl text-center font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Agendar Serviço
            </CardTitle>
            <CardDescription className="text-center text-base">
              Preencha os dados abaixo para agendar seu serviço técnico
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="nomeCliente" className="text-sm font-semibold text-slate-700">Nome do Cliente</Label>
                <Input
                  id="nomeCliente"
                  type="text"
                  placeholder="João Silva"
                  value={formData.nomeCliente}
                  onChange={(e) => setFormData({ ...formData, nomeCliente: e.target.value })}
                  className="h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="telefone" className="text-sm font-semibold text-slate-700">Telefone</Label>
                <Input
                  id="telefone"
                  type="tel"
                  placeholder="(11) 98765-4321"
                  value={formData.telefone}
                  onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                  className="h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="data" className="text-sm font-semibold text-slate-700">Data do Agendamento</Label>
                <Input
                  id="data"
                  type="datetime-local"
                  value={formData.data}
                  onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                  className="h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipoServico" className="text-sm font-semibold text-slate-700">Tipo de Serviço</Label>
                <Select
                  value={formData.tipoServico}
                  onValueChange={(value) => setFormData({ ...formData, tipoServico: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo de serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    {tiposServico.map((tipo) => (
                      <SelectItem key={tipo} value={tipo}>
                        {tipo}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="descricaoProblema" className="text-sm font-semibold text-slate-700">Descrição do Problema</Label>
                <Textarea
                  id="descricaoProblema"
                  placeholder="Descreva em detalhes o problema que você está enfrentando..."
                  rows={4}
                  value={formData.descricaoProblema}
                  onChange={(e) => setFormData({ ...formData, descricaoProblema: e.target.value })}
                  className="border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <Button
                type="submit"
                className="w-full gap-2 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 transition-all duration-300 hover:scale-105 mt-6"
                size="lg"
              >
                <Wrench className="h-5 w-5" />
                Confirmar Agendamento
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
