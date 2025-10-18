import React from "react";
import { FaArrowRight } from "react-icons/fa";

export default function CallToAction() {
  return (
    <section className="relative w-full bg-black text-white py-24 px-6 md:px-12 overflow-hidden">
      {/* Gradiente de fundo animado */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-900 via-purple-700 to-purple-500 animate-gradient-bg -z-10"></div>

      {/* Partículas leves */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-purple-400 rounded-full animate-particle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-purple-500 animate-gradient-text">
          Pronto para transformar sua produtividade?
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mb-12">
          Junte-se a milhares de usuários que já estão aproveitando o LumaFlow para organizar seu fluxo de trabalho.
        </p>

        <div className="flex justify-center gap-6">
          <button className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 text-white font-semibold shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-300 flex items-center gap-2">
            Começar Agora <FaArrowRight />
          </button>
          <button className="px-8 py-3 rounded-full border border-purple-500 text-purple-400 font-semibold hover:bg-purple-900/30 transition-colors">
            Ver Demo
          </button>
        </div>

        {/* Glow decorativo */}
        <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-purple-500/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-purple-400/20 blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Keyframes */}
      <style>
        {`
          @keyframes gradient-text {
            0%,100%{background-position:0% 50%}
            50%{background-position:100% 50%}
          }
          .animate-gradient-text{
            background-size:200% 200%;
            animation:gradient-text 5s ease infinite;
          }
          @keyframes gradient-bg {
            0%,100%{background-position:0% 50%}
            50%{background-position:100% 50%}
          }
          .animate-gradient-bg{
            background-size:200% 200%;
            animation:gradient-bg 15s ease infinite;
          }
          @keyframes pulse{
            0%,100%{transform:scale(1);opacity:0.7}
            50%{transform:scale(1.2);opacity:1}
          }
          .animate-pulse{animation:pulse 4s ease-in-out infinite;}
          @keyframes particle{
            0%{transform:translateY(0) scale(1);opacity:0.7}
            50%{transform:translateY(-10px) scale(1.2);opacity:1}
            100%{transform:translateY(0) scale(1);opacity:0.7}
          }
          .animate-particle{animation:particle 6s linear infinite;}
        `}
      </style>
    </section>
  );
}
