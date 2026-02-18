import React from 'react';
import { Package } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  return (
    <nav className="bg-panini-red border-b-2 border-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="flex-shrink-0 flex items-center">
            <a href="/" aria-label="Início">
              <Logo className="h-8 md:h-10 w-auto" />
            </a>
          </div>
          <div className="flex items-center">
            <a 
              href="/ajuda/rastreio" 
              className="group flex items-center gap-2 px-3 py-1 sm:px-6 sm:py-2 bg-white border-2 border-black shadow-hard hover:shadow-hard-hover hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200 active:translate-x-0 active:translate-y-0 active:shadow-none"
            >
              <Package size={18} className="text-black sm:size-5" />
              <span className="hidden sm:inline font-mono font-bold text-black text-sm uppercase">
                Rastrear Pedido
              </span>
            </a>
          </div>
          <div className="ml-4">
            <a href="/carrinho" className="font-mono uppercase text-xs border-2 border-black px-3 py-1 bg-white hover:bg-panini-yellow transition-colors">Carrinho</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
