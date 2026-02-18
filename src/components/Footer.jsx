import React from 'react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 border-t-4 border-panini-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <a href="/" aria-label="Início" className="inline-block mb-4">
              <Logo className="h-10 w-auto" />
            </a>
            <p className="font-mono text-sm text-gray-400 mt-4">
              A maior coleção de figurinhas do mundo. 
              Feito por fãs, para fãs.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-4">Links Úteis</h4>
            <ul className="space-y-2 font-mono text-sm text-gray-400">
              <li><a href="/links-uteis/privacidade" className="hover:text-panini-yellow transition-colors">Política de Privacidade</a></li>
              <li><a href="/links-uteis/termos" className="hover:text-panini-yellow transition-colors">Termos de Uso</a></li>
              <li><a href="/links-uteis/trocas" className="hover craft:text-panini-yellow transition-colors">Trocas e Devoluções</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl mb-4">Ajuda</h4>
            <ul className="space-y-2 font-mono text-sm text-gray-400">
              <li><a href="/ajuda/rastreio" className="hover:text-panini-yellow transition-colors">Rastrear Pedido</a></li>
              <li><a href="/ajuda/trocas" className="hover:text-panini-yellow transition-colors">Trocas e Devoluções</a></li>
              <li><a href="/ajuda/contato" className="hover:text-panini-yellow transition-colors">Fale Conosco</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl mb-4">Receba Novidades</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="SEU EMAIL" 
                className="bg-gray-900 border-b-2 border-gray-700 text-white px-4 py-2 w-full focus:outline-none focus:border-panini-yellow transition-colors font-mono text-sm placeholder-gray-600"
              />
              <button className="bg-panini-yellow text-black px-4 font-bold hover:bg-white transition-colors">OK</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center font-mono text-xs text-gray-500">
          <p>&copy; 2026 Panini. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>Instagram</span>
            <span>Twitter</span>
            <span>Facebook</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
