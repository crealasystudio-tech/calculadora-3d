"use client";

import { useState, useEffect } from "react";
import { FileText, Download, Share2, Printer, CheckCircle, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

interface RelatorioData {
  pesoFilamento: number;
  precoFilamento: number;
  horasImpressao: number;
  custoEnergia: number;
  potenciaMaquina: number;
  custoMaoObra: number;
  depreciacaoMaquina: number;
  custoTotal: number;
  precoClienteFinal: number;
  lucroClienteFinal: number;
  margemClienteFinal: number;
  custoFilamentoTotal: number;
  custoEnergiaTotal: number;
  custoDepreciacao: number;
  consumoEnergia: number;
  data: string;
  hora: string;
}

export default function RelatorioCliente() {
  const [relatorio, setRelatorio] = useState<RelatorioData | null>(null);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Carrega o relatório do localStorage
    const dadosRelatorio = localStorage.getItem('relatorio');
    if (dadosRelatorio) {
      setRelatorio(JSON.parse(dadosRelatorio));
    }
  }, []);

  const handleImprimir = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleCompartilhar = async () => {
    if (!relatorio || typeof window === 'undefined') return;

    const texto = `
📊 ORÇAMENTO - CREALASYS STUDIO

📅 Data: ${relatorio.data} às ${relatorio.hora}

📦 DETALHES DO PROJETO:
• Peso do Filamento: ${relatorio.pesoFilamento}g
• Tempo de Impressão: ${relatorio.horasImpressao.toFixed(1)} horas
• Potência da Máquina: ${relatorio.potenciaMaquina}W

💰 VALOR TOTAL: R$ ${relatorio.precoClienteFinal.toFixed(2)}

✨ Impressão 3D profissional com qualidade garantida!

CREALASYS STUDIO - Transformando ideias em realidade
    `.trim();

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Orçamento - CREALASYS STUDIO',
          text: texto
        });
      } catch (err) {
        copiarTexto(texto);
      }
    } else {
      copiarTexto(texto);
    }
  };

  const copiarTexto = (texto: string) => {
    if (typeof window === 'undefined') return;
    
    navigator.clipboard.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 3000);
  };

  const handleBaixarPDF = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  if (!relatorio) {
    return (
      <div className="min-h-screen bg-[#2C2E48] flex items-center justify-center p-4">
        <Card className="max-w-md w-full shadow-xl border-0 bg-[#1f2137]">
          <CardContent className="pt-6 text-center">
            <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">
              Nenhum relatório encontrado
            </h2>
            <p className="text-gray-400 mb-6">
              Gere um relatório na calculadora primeiro
            </p>
            <Link href="/">
              <Button className="bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] hover:from-[#C19B2E] hover:to-[#D4AF37] text-[#2C2E48] font-semibold">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar para Calculadora
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#2C2E48]">
      {/* Header - Oculto na impressão */}
      <header className="bg-[#1f2137] backdrop-blur-sm border-b border-[#3a3d5c] sticky top-0 z-50 shadow-lg print:hidden">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-4">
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
                  Relatório para Cliente
                </p>
              </div>
            </div>
            
            <Link href="/">
              <Button variant="outline" className="shadow-sm border-[#3a3d5c] text-gray-300 hover:bg-[#2C2E48]">
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Voltar</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Botões de Ação - Ocultos na impressão */}
          <div className="flex flex-wrap gap-3 mb-6 print:hidden">
            <Button 
              onClick={handleImprimir}
              className="bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] hover:from-[#C19B2E] hover:to-[#D4AF37] text-[#2C2E48] font-semibold shadow-lg"
            >
              <Printer className="w-4 h-4 mr-2" />
              Imprimir
            </Button>
            <Button 
              onClick={handleBaixarPDF}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar PDF
            </Button>
            <Button 
              onClick={handleCompartilhar}
              className="bg-[#1f2137] hover:bg-[#2C2E48] text-white shadow-lg border border-[#3a3d5c]"
            >
              {copiado ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Copiado!
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartilhar
                </>
              )}
            </Button>
          </div>

          {/* Relatório Principal */}
          <Card className="shadow-2xl border-0 bg-white print:shadow-none">
            {/* Cabeçalho do Relatório */}
            <CardHeader className="text-center border-b border-gray-200 pb-6">
              <div className="flex justify-center mb-4">
                <img 
                  src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/36123278-e3bc-444d-995f-d037a83d8620.jpg" 
                  alt="CREALASYS STUDIO Logo" 
                  className="h-20 w-20 rounded-xl object-cover shadow-lg"
                />
              </div>
              <CardTitle className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] bg-clip-text text-transparent mb-2">
                CREALASYS STUDIO
              </CardTitle>
              <p className="text-lg text-gray-700 font-semibold">
                ORÇAMENTO DE IMPRESSÃO 3D
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Data: {relatorio.data} às {relatorio.hora}
              </p>
            </CardHeader>

            <CardContent className="p-6 md:p-8 space-y-8">
              {/* Valor Principal */}
              <div className="text-center p-8 bg-gradient-to-br from-[#D4AF37] to-[#F4E5A1] rounded-2xl shadow-xl">
                <p className="text-[#2C2E48] text-sm md:text-base font-medium mb-2">
                  VALOR TOTAL DO PROJETO
                </p>
                <div className="text-5xl md:text-6xl font-bold text-[#2C2E48] mb-2">
                  R$ {relatorio.precoClienteFinal.toFixed(2)}
                </div>
                <p className="text-[#2C2E48] opacity-80 text-xs md:text-sm">
                  Pagamento à vista ou parcelado
                </p>
              </div>

              <Separator />

              {/* Detalhes do Projeto */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#D4AF37]" />
                  Detalhes do Projeto
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">
                      Peso do Material
                    </p>
                    <p className="text-lg font-bold text-gray-800">
                      {relatorio.pesoFilamento} gramas
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">
                      Tempo de Produção
                    </p>
                    <p className="text-lg font-bold text-gray-800">
                      {relatorio.horasImpressao.toFixed(1)} horas
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Composição do Valor */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Composição do Valor
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Material (Filamento)</span>
                    <span className="font-semibold text-gray-800">
                      R$ {relatorio.custoFilamentoTotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Energia Elétrica</span>
                    <span className="font-semibold text-gray-800">
                      R$ {relatorio.custoEnergiaTotal.toFixed(2)}
                    </span>
                  </div>
                  {relatorio.custoMaoObra > 0 && (
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Mão de Obra Especializada</span>
                      <span className="font-semibold text-gray-800">
                        R$ {relatorio.custoMaoObra.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {relatorio.custoDepreciacao > 0 && (
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Equipamento e Manutenção</span>
                      <span className="font-semibold text-gray-800">
                        R$ {relatorio.custoDepreciacao.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              {/* Informações Adicionais */}
              <div className="bg-gradient-to-r from-[#D4AF37]/10 to-[#F4E5A1]/10 p-6 rounded-xl border border-[#D4AF37]/20">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  ✨ O que está incluso:
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Impressão 3D de alta qualidade com equipamentos profissionais</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Material premium selecionado para durabilidade</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Acabamento profissional e controle de qualidade</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Suporte técnico durante todo o processo</span>
                  </li>
                </ul>
              </div>

              {/* Rodapé */}
              <div className="text-center pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">
                  Orçamento válido por 15 dias
                </p>
                <p className="text-xs text-gray-500">
                  CREALASYS STUDIO - Transformando ideias em realidade através da impressão 3D
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Informação de Contato - Oculta na impressão */}
          <div className="mt-6 print:hidden">
            <Card className="shadow-lg border-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="font-bold text-lg text-white mb-2">
                    📱 Gostou do orçamento?
                  </h3>
                  <p className="text-sm text-gray-300 mb-4">
                    Entre em contato conosco para confirmar seu pedido ou tirar dúvidas!
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button 
                      onClick={handleCompartilhar}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Compartilhar Orçamento
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Estilos para impressão */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}
