import React from "react";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex items-center">
      {/* Gradiente de fundo animado */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-900 via-purple-700 to-purple-500 animate-gradient-bg -z-10"></div>

      {/* Partículas dinâmicas */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1.5 h-1.5 bg-purple-400 rounded-full animate-particle`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          ></div>
        ))}
        {/* Linhas diagonais leves */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-64 bg-purple-600/20 rotate-[45deg] animate-line"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Conteúdo */}
      <div className="relative max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center px-6 md:px-12 z-10">
        {/* Texto à esquerda */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-purple-300 animate-gradient-text">
            Organize <span className="text-purple-200">Seu Fluxo</span> com <span>LumaFlow</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8">
            Ferramenta futurista para gerenciar tarefas e produtividade. Visual, intuitivo e cheio de detalhes.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 text-white font-semibold shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-300 flex items-center gap-2">
              Começar Agora <FaArrowRight />
            </button>
            <button className="px-6 py-3 rounded-full border border-purple-500 text-purple-400 font-semibold hover:bg-purple-900/30 transition-colors">
              Ver Demo
            </button>
          </div>
        </div>

        {/* Painel visual à direita */}
        <div className="flex-1 flex justify-center md:justify-end mb-12 md:mb-0 relative">
          <div className="w-80 h-96 bg-gradient-to-tr from-purple-700/70 via-purple-600/40 to-purple-400/30 rounded-3xl shadow-2xl backdrop-blur-md border border-purple-500 relative overflow-hidden animate-panel-glow">
            {/* Cards flutuantes */}
            <div className="absolute top-6 left-6 w-20 h-12 bg-purple-600/70 rounded-lg shadow-lg animate-float"></div>
            <div className="absolute top-32 left-16 w-24 h-14 bg-purple-500/70 rounded-lg shadow-lg animate-float delay-200"></div>
            <div className="absolute top-48 left-8 w-16 h-10 bg-purple-400/70 rounded-lg shadow-lg animate-float delay-400"></div>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          .animate-float { animation: float 4s ease-in-out infinite; }

          @keyframes gradient-bg {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-bg {
            background-size: 200% 200%;
            animation: gradient-bg 15s ease infinite;
          }

          @keyframes gradient-text {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-text {
            background-size: 200% 200%;
            animation: gradient-text 5s ease infinite;
          }

          @keyframes particle {
            0% { transform: translateY(0) scale(1); opacity: 0.7; }
            50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
            100% { transform: translateY(0) scale(1); opacity: 0.7; }
          }
          .animate-particle { animation: particle 6s linear infinite; }

          @keyframes line {
            0% { transform: translateY(0) rotate(45deg); opacity: 0.2; }
            50% { transform: translateY(-30px) rotate(45deg); opacity: 0.5; }
            100% { transform: translateY(0) rotate(45deg); opacity: 0.2; }
          }
          .animate-line { animation: line 10s linear infinite; }

          @keyframes panel-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(143, 0, 255, 0.5); }
            50% { box-shadow: 0 0 40px rgba(143, 0, 255, 0.7); }
          }
          .animate-panel-glow { animation: panel-glow 6s ease-in-out infinite; }
        `}
      </style>
    </section>
  );
}
