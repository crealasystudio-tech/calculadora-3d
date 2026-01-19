"use client";

import { useState } from "react";
import { Calculator, Info } from "lucide-react";

export default function Home() {
  const [comprimento, setComprimento] = useState("");
  const [largura, setLargura] = useState("");
  const [altura, setAltura] = useState("");
  const [preenchimento, setPreenchimento] = useState("20");
  const [custoFilamento, setCustoFilamento] = useState("");
  const [resultado, setResultado] = useState<{
    volume: number;
    peso: number;
    custo: number;
    tempo: number;
  } | null>(null);

  const calcular = () => {
    const vol = parseFloat(comprimento) * parseFloat(largura) * parseFloat(altura);
    const preench = parseFloat(preenchimento) / 100;
    const volumeReal = vol * preench;
    const pesoGramas = volumeReal * 1.24; // densidade PLA
    const custoTotal = (pesoGramas / 1000) * parseFloat(custoFilamento);
    const tempoHoras = pesoGramas / 10; // estimativa

    setResultado({
      volume: volumeReal,
      peso: pesoGramas,
      custo: custoTotal,
      tempo: tempoHoras,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calculator className="w-10 h-10 sm:w-12 sm:h-12 text-cyan-400" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Calculadora de Impressão 3D
            </h1>
          </div>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Calcule o custo, tempo e material necessário para sua impressão
          </p>
        </div>

        {/* Main Card */}
        <div className="max-w-4xl mx-auto bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Dimensões */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-cyan-400 mb-4">Dimensões (mm)</h2>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Comprimento
                </label>
                <input
                  type="number"
                  value={comprimento}
                  onChange={(e) => setComprimento(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="Ex: 100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Largura
                </label>
                <input
                  type="number"
                  value={largura}
                  onChange={(e) => setLargura(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="Ex: 50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Altura
                </label>
                <input
                  type="number"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="Ex: 30"
                />
              </div>
            </div>

            {/* Configurações */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-cyan-400 mb-4">Configurações</h2>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Preenchimento (%)
                </label>
                <input
                  type="number"
                  value={preenchimento}
                  onChange={(e) => setPreenchimento(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="Ex: 20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Custo do Filamento (R$/kg)
                </label>
                <input
                  type="number"
                  value={custoFilamento}
                  onChange={(e) => setCustoFilamento(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="Ex: 80"
                />
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-300">
                    Cálculo baseado em filamento PLA com densidade de 1.24 g/cm³
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Botão Calcular */}
          <button
            onClick={calcular}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
          >
            Calcular Impressão
          </button>

          {/* Resultados */}
          {resultado && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-4">
                <p className="text-sm text-slate-400 mb-1">Volume</p>
                <p className="text-2xl font-bold text-cyan-400">
                  {resultado.volume.toFixed(2)} cm³
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-lg p-4">
                <p className="text-sm text-slate-400 mb-1">Peso</p>
                <p className="text-2xl font-bold text-emerald-400">
                  {resultado.peso.toFixed(2)} g
                </p>
              </div>

              <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-lg p-4">
                <p className="text-sm text-slate-400 mb-1">Custo</p>
                <p className="text-2xl font-bold text-amber-400">
                  R$ {resultado.custo.toFixed(2)}
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-4">
                <p className="text-sm text-slate-400 mb-1">Tempo Estimado</p>
                <p className="text-2xl font-bold text-purple-400">
                  {resultado.tempo.toFixed(1)} h
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-slate-400 text-sm">
          <p>Desenvolvido para facilitar seus projetos de impressão 3D</p>
        </div>
      </div>
    </div>
  );
}
