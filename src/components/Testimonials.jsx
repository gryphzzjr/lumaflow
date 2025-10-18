import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ana Souza",
      role: "Designer Freelance",
      text: "O LumaFlow mudou totalmente a forma como organizo meus projetos. Visual, intuitivo e cheio de detalhes que ajudam no dia a dia!",
    },
    {
      name: "Carlos Pereira",
      role: "Gerente de Produto",
      text: "A equipe toda adotou o LumaFlow. A interface e as animações fazem com que trabalhar em equipe seja divertido e produtivo!",
    },
    {
      name: "Juliana Lima",
      role: "Desenvolvedora Frontend",
      text: "Painéis bonitos, cards flutuantes e todos os detalhes visuais tornam meu fluxo de trabalho muito mais agradável.",
    },
  ];

  return (
    <section className="relative w-full bg-black text-white py-24 px-6 md:px-12 overflow-hidden">
      {/* Partículas sutis */}
      <div className="absolute top-0 left-0 w-full h-full">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-purple-400 rounded-full animate-particle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-purple-500 animate-gradient-text">
          O que nossos usuários dizem
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mt-4">
          Feedback real de quem já usa o LumaFlow no dia a dia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {testimonials.map((test, i) => (
          <div
            key={i}
            className="relative bg-gradient-to-tr from-purple-700/40 via-purple-600/30 to-purple-500/20 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:scale-105 transition-transform duration-300 overflow-hidden"
          >
            <FaQuoteLeft className="text-purple-400 w-6 h-6 mb-4" />
            <p className="text-gray-300 mb-6">{test.text}</p>
            <h4 className="text-white font-bold">{test.name}</h4>
            <p className="text-purple-300 text-sm">{test.role}</p>
            {/* Glow decorativo */}
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-purple-500/20 blur-3xl animate-pulse"></div>
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes gradient-text {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-text {
            background-size: 200% 200%;
            animation: gradient-text 5s ease infinite;
          }

          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.2); opacity: 1; }
          }
          .animate-pulse {
            animation: pulse 4s ease-in-out infinite;
          }

          @keyframes particle {
            0% { transform: translateY(0) scale(1); opacity: 0.7; }
            50% { transform: translateY(-10px) scale(1.2); opacity: 1; }
            100% { transform: translateY(0) scale(1); opacity: 0.7; }
          }
          .animate-particle { animation: particle 6s linear infinite; }
        `}
      </style>
    </section>
  );
}
