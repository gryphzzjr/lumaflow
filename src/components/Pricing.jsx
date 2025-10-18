import React from "react";
import { FaGem, FaStar, FaRocket } from "react-icons/fa";

export default function Pricing() {
  const plans = [
    {
      icon: <FaStar className="text-purple-400 w-6 h-6" />,
      title: "Starter",
      price: "R$0/mês",
      features: ["Até 5 projetos", "Tarefas ilimitadas", "Suporte via chat"],
    },
    {
      icon: <FaRocket className="text-purple-400 w-6 h-6" />,
      title: "Pro",
      price: "R$49/mês",
      features: ["Projetos ilimitados", "Tarefas ilimitadas", "Dashboard avançado", "Suporte premium"],
      popular: true,
    },
    {
      icon: <FaGem className="text-purple-400 w-6 h-6" />,
      title: "Enterprise",
      price: "R$99/mês",
      features: ["Tudo do Pro", "Equipe ilimitada", "Analytics detalhado", "Suporte dedicado"],
    },
  ];

  return (
    <section className="relative w-full bg-black text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-purple-500 animate-gradient-text">
          Escolha Seu Plano
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mt-4">
          Planos flexíveis para atender desde freelancers até equipes grandes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative bg-gradient-to-tr from-purple-700/40 via-purple-600/30 to-purple-500/20 backdrop-blur-md rounded-3xl p-8 shadow-lg transform transition-all hover:scale-105 hover:shadow-2xl overflow-hidden ${
              plan.popular ? "border-2 border-purple-400" : ""
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 right-4 bg-purple-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                Mais Popular
              </div>
            )}
            <div className="flex items-center gap-3 mb-4">{plan.icon}<h3 className="text-xl font-bold">{plan.title}</h3></div>
            <p className="text-3xl font-extrabold text-white mb-6">{plan.price}</p>
            <ul className="space-y-3 mb-6">
              {plan.features.map((feat, idx) => (
                <li key={idx} className="text-gray-300 flex items-center gap-2 before:content-['✔'] before:text-purple-400">{feat}</li>
              ))}
            </ul>
            <button className="w-full py-2 rounded-full bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 text-white font-semibold shadow-xl hover:scale-105 transition-transform duration-300">
              Assinar
            </button>
            {/* Glow decorativo */}
            <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-purple-500/20 blur-3xl animate-pulse"></div>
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
        `}
      </style>
    </section>
  );
}
