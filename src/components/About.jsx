import React from "react";
import { FaRocket, FaUsers, FaChartLine } from "react-icons/fa";

export default function About() {
  const features = [
    {
      icon: <FaRocket className="text-purple-400 w-8 h-8" />,
      title: "Rápido e Intuitivo",
      description: "Fluxos de trabalho organizados e fáceis de usar, com interface limpa e moderna.",
    },
    {
      icon: <FaUsers className="text-purple-400 w-8 h-8" />,
      title: "Colaboração",
      description: "Trabalhe em equipe e compartilhe tarefas de forma eficiente e visual.",
    },
    {
      icon: <FaChartLine className="text-purple-400 w-8 h-8" />,
      title: "Analytics",
      description: "Painéis visuais com insights sobre produtividade e desempenho.",
    },
  ];

  return (
    <section className="relative w-full bg-black text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Texto explicativo */}
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-purple-500 animate-gradient-text">
            Por que escolher <span>LumaFlow</span>?
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            LumaFlow é a ferramenta futurista para produtividade e organização. Visual, intuitivo e cheio de detalhes que facilitam o seu dia a dia e o da sua equipe.
          </p>
        </div>

        {/* Cards */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-1 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-gradient-to-r from-purple-700/40 via-purple-600/30 to-purple-500/20 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300 relative overflow-hidden"
            >
              {/* Glow decorativo */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-purple-500/20 blur-2xl animate-pulse"></div>
              <div className="flex items-center gap-4 mb-4">
                {feature.icon}
                <h3 className="text-xl font-bold">{feature.title}</h3>
              </div>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Keyframes para animação do texto */}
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
        `}
      </style>
    </section>
  );
}
