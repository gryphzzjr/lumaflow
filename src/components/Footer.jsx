import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative w-full bg-black text-white py-16 px-6 md:px-12 overflow-hidden">
      {/* Glow decorativo */}
      <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-purple-500/20 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-purple-400/20 blur-3xl animate-pulse delay-500"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sobre */}
        <div>
          <h3 className="text-xl font-bold mb-4">LumaFlow</h3>
          <p className="text-gray-300">
            A ferramenta futurista de produtividade e organização para equipes e indivíduos. Visual, moderno e cheio de detalhes que fazem diferença.
          </p>
        </div>

        {/* Links Rápidos */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Home</li>
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Sobre</li>
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Funcionalidades</li>
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Pricing</li>
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Contato</li>
          </ul>
        </div>

        {/* Suporte */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Suporte</h4>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-purple-400 transition-colors cursor-pointer">FAQ</li>
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Tutoriais</li>
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Contato</li>
            <li className="hover:text-purple-400 transition-colors cursor-pointer">Política de Privacidade</li>
          </ul>
        </div>

        {/* Newsletter / Redes Sociais */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
          <p className="text-gray-300 mb-4">Assine nossa newsletter e receba novidades e conteúdos exclusivos.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Seu e-mail"
              className="flex-1 py-2 px-4 rounded-full bg-gray-900/50 border border-purple-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 transition-all"
            />
            <button className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 text-white font-semibold hover:scale-105 transition-transform duration-300">
              Enviar
            </button>
          </form>
          <div className="flex gap-4 mt-6">
            <FaFacebookF className="w-6 h-6 text-purple-400 hover:text-purple-500 cursor-pointer transition-colors" />
            <FaTwitter className="w-6 h-6 text-purple-400 hover:text-purple-500 cursor-pointer transition-colors" />
            <FaInstagram className="w-6 h-6 text-purple-400 hover:text-purple-500 cursor-pointer transition-colors" />
            <FaLinkedinIn className="w-6 h-6 text-purple-400 hover:text-purple-500 cursor-pointer transition-colors" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 mt-12 text-sm">
        &copy; {new Date().getFullYear()} LumaFlow. Todos os direitos reservados.
      </div>

      <style>
        {`
          @keyframes pulse{
            0%,100%{transform:scale(1);opacity:0.7}
            50%{transform:scale(1.2);opacity:1}
          }
          .animate-pulse{animation:pulse 4s ease-in-out infinite;}
        `}
      </style>
    </footer>
  );
}
