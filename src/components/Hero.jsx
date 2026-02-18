import React from 'react';
import { ArrowRight, Trophy } from 'lucide-react';

const Hero = () => {
  const Photo = () => {
    const [srcIndex, setSrcIndex] = React.useState(0);
    const sources = [
      '/images/hero-neymar.jpg',
      '/images/hero-photo.jpg',
      '/images/hero-photo.png',
      '/images/hero-photo.webp',
      '/images/panini-logo.png'
    ];
    return (
      <img
        src={sources[srcIndex]}
        alt=""
        className="w-full h-full object-cover object-center"
        onError={() => setSrcIndex((i) => Math.min(i + 1, sources.length - 1))}
      />
    );
  };
  return (
    <div className="relative overflow-hidden bg-bg py-12 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
      
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-panini-yellow rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-panini-red rounded-full blur-3xl opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Left Column: Text */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex flex-wrap items-center gap-1.5 px-2 py-1 sm:px-4 sm:py-2 bg-black text-white mb-6 sm:mb-8 border-2 border-white shadow-hard-sm sm:-rotate-1 max-w-full overflow-hidden rounded">
              <Trophy size={14} className="text-panini-yellow sm:size-4" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest font-bold whitespace-normal leading-tight">
                Pré‑lançamento Oficial 2026
              </span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-7xl lg:text-8xl leading-[1.05] sm:leading-[0.9] text-black mb-8 uppercase tracking-tighter">
              Pré‑Venda <br/>
              <span className="text-stroke-black text-transparent bg-clip-text bg-gradient-to-r from-panini-red to-panini-red font-extrabold">Álbum da Copa 2026</span> <br/>
              Garanta o seu
            </h1>
            
            <p className="font-mono text-base sm:text-lg text-gray-700 mb-10 max-w-xl leading-relaxed border-l-4 border-panini-yellow pl-6 py-2">
              Pré‑lançamento com envio rápido. <span className="font-extrabold">Entregamos os kits em até 5 dias úteis</span> para todo o Brasil. Estoque limitado.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#kits" className="group relative px-8 py-4 bg-panini-red text-white font-display text-2xl tracking-wide uppercase border-2 border-black shadow-hard hover:shadow-hard-hover transition-all active:translate-y-1 active:shadow-none flex items-center justify-center gap-3">
                Garantir na Pré‑venda
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a href="#kits" className="px-8 py-4 bg-white text-black font-mono font-bold uppercase border-2 border-black shadow-hard hover:bg-gray-50 transition-all active:translate-y-1 active:shadow-none">
                QUERO RECEBER EM 5 DIAS
              </a>
            </div>
            
            <div className="mt-12 flex items-center text-sm font-mono text-gray-500">
              <p>SOMENTE 20.000 UNIDADES LIBERADAS NA PRÉ-VENDA</p>
            </div>
          </div>
          
          {/* Right Column: Visual */}
          <div className="lg:col-span-5 mt-16 lg:mt-0 relative">
            <div className="relative z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Album Cover Representation */}
              <div className="bg-panini-red aspect-[3/4] border-4 border-black shadow-hard relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20" />
                <div className="absolute top-4 left-4 right-4 h-1/2 clip-diagonal overflow-hidden flex items-center justify-center bg-panini-yellow">
                  <Photo />
                </div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 className="font-display text-4xl leading-none mb-2">Albúm<br/>Original</h3>
                  <div className="h-2 w-20 bg-white" />
                </div>
                
                {/* Sticker Pack Floating */}
                <div className="absolute -bottom-12 -right-12 w-48 h-64 bg-white border-2 border-black shadow-hard transform rotate-12 group-hover:rotate-6 transition-transform duration-300 flex items-center justify-center">
                    <div className="text-center p-4">
                        <div className="w-20 h-20 bg-panini-red rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-black">
                            <span className="font-display text-white text-xl">980</span>
                        </div>
                        <span className="font-mono font-bold text-xs uppercase block">Figurinhas</span>
                    </div>
                </div>
              </div>
            </div>
            
            {/* Background pattern */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-black/5 rounded-full animate-spin-slow" />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-black/5 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
