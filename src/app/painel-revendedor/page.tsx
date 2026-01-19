"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Users, DollarSign, TrendingUp, Package, Calendar, FileText, LogOut } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

interface Calculo {
  id: string;
  data: string;
  pesoFilamento: number;
  horasImpressao: number;
  custoTotal: number;
  precoFornecedor: number;
  lucroFornecedor: number;
  margemFornecedor: number;
}

export default function PainelRevendedor() {
  const [autenticado, setAutenticado] = useState(false);
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [calculos, setCalculos] = useState<Calculo[]>([]);

  // Senha padrão (em produção, use autenticação real)
  const SENHA_PADRAO = "crealasys2024";

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Verifica se já está autenticado
    const auth = localStorage.getItem("revendedor_auth");
    if (auth === "true") {
      setAutenticado(true);
      carregarCalculos();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (senha === SENHA_PADRAO) {
      setAutenticado(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem("revendedor_auth", "true");
      }
      setErro("");
      carregarCalculos();
    } else {
      setErro("Senha incorreta!");
    }
  };

  const handleLogout = () => {
    setAutenticado(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem("revendedor_auth");
    }
    setSenha("");
  };

  const carregarCalculos = () => {
    if (typeof window === 'undefined') return;
    
    // Simula carregamento de cálculos salvos
    const calculosSalvos = localStorage.getItem("calculos_historico");
    if (calculosSalvos) {
      setCalculos(JSON.parse(calculosSalvos));
    } else {
      // Dados de exemplo
      setCalculos([
        {
          id: "1",
          data: new Date().toLocaleDateString('pt-BR'),
          pesoFilamento: 50,
          horasImpressao: 5.5,
          custoTotal: 25.50,
          precoFornecedor: 35.70,
          lucroFornecedor: 10.20,
          margemFornecedor: 40
        },
        {
          id: "2",
          data: new Date(Date.now() - 86400000).toLocaleDateString('pt-BR'),
          pesoFilamento: 120,
          horasImpressao: 12.0,
          custoTotal: 58.40,
          precoFornecedor: 81.76,
          lucroFornecedor: 23.36,
          margemFornecedor: 40
        }
      ]);
    }
  };

  const calcularTotais = () => {
    const totalVendas = calculos.reduce((acc, calc) => acc + calc.precoFornecedor, 0);
    const totalLucro = calculos.reduce((acc, calc) => acc + calc.lucroFornecedor, 0);
    const totalCustos = calculos.reduce((acc, calc) => acc + calc.custoTotal, 0);
    return { totalVendas, totalLucro, totalCustos };
  };

  if (!autenticado) {
    return (
      <div className="min-h-screen bg-[#2C2E48] flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-[#1f2137]">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <img 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/36123278-e3bc-444d-995f-d037a83d8620.jpg" 
                alt="CREALASYS STUDIO Logo" 
                className="h-20 w-20 rounded-xl object-cover shadow-lg"
              />
            </div>
            <CardTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] bg-clip-text text-transparent">
              CREALASYS STUDIO
            </CardTitle>
            <CardDescription className="text-base mt-2 text-gray-300">
              Painel do Revendedor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="senha" className="text-gray-300">Senha de Acesso</Label>
                <Input
                  id="senha"
                  type="password"
                  placeholder="Digite sua senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  className="border-2 border-[#3a3d5c] bg-[#2C2E48] text-white focus:border-[#D4AF37]"
                />
              </div>
              {erro && (
                <p className="text-sm text-red-400">{erro}</p>
              )}
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] hover:from-[#C19B2E] hover:to-[#D4AF37] text-[#2C2E48] font-semibold shadow-lg"
              >
                Entrar
              </Button>
              <Link href="/">
                <Button variant="outline" className="w-full border-[#3a3d5c] text-gray-300 hover:bg-[#2C2E48]">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
              </Link>
            </form>
            <div className="mt-6 p-4 bg-[#D4AF37]/10 rounded-lg border border-[#D4AF37]/20">
              <p className="text-xs text-gray-300 text-center">
                💡 Senha padrão: <span className="font-mono font-bold text-[#D4AF37]">crealasys2024</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { totalVendas, totalLucro, totalCustos } = calcularTotais();

  return (
    <div className="min-h-screen bg-[#2C2E48]">
      {/* Header */}
      <header className="bg-[#1f2137] backdrop-blur-sm border-b border-[#3a3d5c] sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/36123278-e3bc-444d-995f-d037a83d8620.jpg" 
                alt="CREALASYS STUDIO Logo" 
                className="h-12 w-12 md:h-16 md:w-16 rounded-xl object-cover shadow-lg"
              />
              <div>
                <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] bg-clip-text text-transparent">
                  CREALASYS STUDIO
                </h1>
                <p className="text-xs md:text-sm text-gray-300">
                  Painel do Revendedor
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="outline" className="shadow-sm border-[#3a3d5c] text-gray-300 hover:bg-[#2C2E48]">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Calculadora</span>
                </Button>
              </Link>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="shadow-sm border-red-500/50 text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Sair</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Cards de Resumo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-xl border-0 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <DollarSign className="w-5 h-5" />
                  Total em Vendas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl md:text-4xl font-bold">
                  R$ {totalVendas.toFixed(2)}
                </div>
                <p className="text-sm opacity-90 mt-2">
                  {calculos.length} cálculos realizados
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0 bg-gradient-to-br from-[#D4AF37] to-[#F4E5A1] text-[#2C2E48]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="w-5 h-5" />
                  Lucro Total
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl md:text-4xl font-bold">
                  R$ {totalLucro.toFixed(2)}
                </div>
                <p className="text-sm opacity-90 mt-2">
                  Margem média: {calculos.length > 0 ? (totalLucro / totalCustos * 100).toFixed(1) : 0}%
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0 bg-[#1f2137] text-white border border-[#3a3d5c]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Package className="w-5 h-5 text-[#D4AF37]" />
                  Custos Totais
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl md:text-4xl font-bold">
                  R$ {totalCustos.toFixed(2)}
                </div>
                <p className="text-sm text-gray-300 mt-2">
                  Base de cálculo
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Tabela de Histórico */}
          <Card className="shadow-xl border-0 bg-[#1f2137]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl md:text-2xl text-white">
                <FileText className="w-6 h-6 text-[#D4AF37]" />
                Histórico de Cálculos
              </CardTitle>
              <CardDescription className="text-gray-400">
                Acompanhe todos os cálculos realizados para fornecedores
              </CardDescription>
            </CardHeader>
            <CardContent>
              {calculos.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 mx-auto text-gray-500 mb-4" />
                  <p className="text-gray-400">
                    Nenhum cálculo realizado ainda
                  </p>
                  <Link href="/">
                    <Button className="mt-4 bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] hover:from-[#C19B2E] hover:to-[#D4AF37] text-[#2C2E48] font-semibold">
                      Fazer Primeiro Cálculo
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#3a3d5c]">
                        <th className="text-left p-3 text-sm font-semibold text-gray-300">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Data
                          </div>
                        </th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-300">
                          Peso (g)
                        </th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-300">
                          Horas
                        </th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-300">
                          Custo
                        </th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-300">
                          Preço Venda
                        </th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-300">
                          Lucro
                        </th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-300">
                          Margem
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {calculos.map((calculo) => (
                        <tr 
                          key={calculo.id} 
                          className="border-b border-[#3a3d5c]/50 hover:bg-[#2C2E48] transition-colors"
                        >
                          <td className="p-3 text-sm text-gray-400">
                            {calculo.data}
                          </td>
                          <td className="p-3 text-sm text-white font-medium">
                            {calculo.pesoFilamento}g
                          </td>
                          <td className="p-3 text-sm text-white font-medium">
                            {calculo.horasImpressao.toFixed(1)}h
                          </td>
                          <td className="p-3 text-sm text-white font-medium">
                            R$ {calculo.custoTotal.toFixed(2)}
                          </td>
                          <td className="p-3 text-sm text-green-400 font-bold">
                            R$ {calculo.precoFornecedor.toFixed(2)}
                          </td>
                          <td className="p-3 text-sm text-[#D4AF37] font-bold">
                            R$ {calculo.lucroFornecedor.toFixed(2)}
                          </td>
                          <td className="p-3 text-sm">
                            <span className="px-2 py-1 bg-[#D4AF37]/20 text-[#D4AF37] rounded-full text-xs font-semibold border border-[#D4AF37]/30">
                              {calculo.margemFornecedor}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Informações Adicionais */}
          <div className="mt-8">
            <Card className="shadow-lg border-0 bg-gradient-to-r from-[#D4AF37]/10 to-[#F4E5A1]/10 border border-[#D4AF37]/20">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#D4AF37]/20 rounded-lg">
                    <Users className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white mb-2">
                      Área Exclusiva para Revendedores
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Este painel foi desenvolvido para que você acompanhe todos os seus cálculos e vendas de forma organizada. 
                      Mantenha o controle total sobre seus custos, preços e margens de lucro. 
                      Use a calculadora principal para realizar novos cálculos e eles aparecerão automaticamente aqui.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
