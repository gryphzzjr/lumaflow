import React from "react";
import { FaTasks, FaBolt, FaShieldAlt, FaSyncAlt } from "react-icons/fa";

export default function AdvancedFeatures() {
  const features = [
    {
      icon: <FaTasks className="w-8 h-8 text-purple-400" />,
      title: "Gestão de Tarefas",
      description: "Organize suas tarefas de forma visual, com prioridades, cores e alertas personalizados.",
    },
    {
      icon: <FaBolt className="w-8 h-8 text-purple-400" />,
      title: "Automação",
      description: "Automatize fluxos repetitivos e economize tempo com ações inteligentes.",
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 text-purple-400" />,
      title: "Segurança",
      description: "Dados protegidos com criptografia e autenticação avançada.",
    },
    {
      icon: <FaSyncAlt className="w-8 h-8 text-purple-400" />,
      title: "Sincronização",
      description: "Mantenha tudo atualizado em tempo real entre dispositivos e equipes.",
    },
  ];

  return (
    <section className="relative w-full bg-black text-white py-24 px-6 md:px-12 overflow-hidden">
      {/* Partículas leves */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-purple-400 rounded-full animate-particle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-purple-500 animate-gradient-text">
          Funcionalidades Avançadas
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mt-4">
          Recursos projetados para levar sua produtividade e fluxo de trabalho para o próximo nível.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {features.map((feature, i) => (
          <div
            key={i}
            className="relative bg-gradient-to-tr from-purple-700/40 via-purple-600/30 to-purple-500/20 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:scale-105 transition-transform duration-300 overflow-hidden"
          >
            {/* Glow decorativo */}
            <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-purple-500/20 blur-3xl animate-pulse"></div>
            <div className="flex items-center gap-4 mb-4">
              {feature.icon}
              <h3 className="text-xl font-bold">{feature.title}</h3>
            </div>
            <p className="text-gray-300">{feature.description}</p>
          </div>
        ))}
      </div>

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
          @keyframes pulse{
            0%,100%{transform:scale(1);opacity:0.7}
            50%{transform:scale(1.2);opacity:1}
          }
          .animate-pulse{
            animation:pulse 4s ease-in-out infinite;
          }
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
