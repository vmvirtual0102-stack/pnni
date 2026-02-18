import React from 'react';
import { ShoppingCart, Star, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';

const kits = [
  {
    id: 1,
    title: 'Kit Iniciante',
    description: '30 pacotes de 5 figurinhas. Ideal para começar a coleção.',
    stickers: 150,
    price: 97.90,
    discount: 0,
    image: '/images/kit-iniciante.png',
    badge: 'Mais Barato'
  },
  {
    id: 2,
    title: 'Kit Campeão',
    description: '60 pacotes de 5 figurinhas. Equilíbrio perfeito para avançar.',
    stickers: 300,
    price: 147.90,
    discount: 0,
    image: '/images/kit-campeao.png',
    badge: 'Mais Vendido'
  },
  {
    id: 3,
    title: 'Kit Colecionador',
    description: '90 pacotes de 5 figurinhas. Para quem quer ir longe.',
    stickers: 450,
    price: 177.90,
    discount: 0,
    image: '/images/kit-colecionador.png',
    badge: 'Edição Limitada'
  }
];

const KitsSection = () => {
  const { addItem } = useCart();
  return (
    <section id="kits" className="bg-white py-24 border-t-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-6xl uppercase mb-4 leading-tight break-words max-w-full">
            <span className="whitespace-normal">
              Kits do <span className="text-panini-red underline decoration-4 underline-offset-4 decoration-black">Pré-lançamento</span>
            </span>
          </h2>
          <p className="font-mono text-gray-600 max-w-2xl mx-auto">
            Envio rápido: entregamos os kits do Álbum da Copa 2026 em até 5 dias úteis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {kits.map((kit) => (
            <div 
              key={kit.id} 
              className="group relative bg-white border-2 border-black p-6 shadow-hard hover:shadow-hard-hover transition-all duration-300 hover:-translate-y-2 flex flex-col cursor-pointer"
              onClick={() => addItem(kit)}
            >
              {kit.badge && (
                <div className="absolute -top-4 -right-4 bg-panini-yellow border-2 border-black px-4 py-1 shadow-sm transform rotate-3 z-10">
                  <span className="font-display text-sm uppercase tracking-wider flex items-center gap-1">
                    <Star size={14} fill="black" /> {kit.badge}
                  </span>
                </div>
              )}

              <div className="h-48 mb-6 border-2 border-black relative overflow-hidden bg-white">
                {kit.image && kit.image.includes('/') ? (
                  <img src={kit.image} alt={kit.title} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className={`absolute inset-0 ${kit.image}`} />
                )}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black via-transparent to-transparent" />
              </div>

              <div className="mb-4">
                <h3 className="font-display text-3xl uppercase mb-2">{kit.title}</h3>
                <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                  {kit.description}
                </p>
                <div className="flex items-center gap-2 font-mono text-xs text-gray-500 mb-6">
                  <div className="px-2 py-1 bg-gray-100 border border-black rounded-none">
                    {kit.stickers} Figurinhas
                  </div>
                  <div className="px-2 py-1 bg-green-200 text-green-900 border border-black rounded-none">
                    Frete Grátis
                  </div>
                  {kit.discount > 0 && (
                    <div className="px-2 py-1 bg-green-100 text-green-800 border border-black rounded-none">
                      -{kit.discount}% OFF
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between pt-6 border-t-2 border-gray-100">
                <div>
                  <span className="block font-mono text-xs text-gray-500 line-through">
                    R$ {(kit.price * 1.2).toFixed(2)}
                  </span>
                  <span className="font-display text-3xl text-panini-red">
                    R$ {kit.price.toFixed(2)}
                  </span>
                </div>
                <button onClick={(e) => { e.stopPropagation(); addItem(kit); }} className="bg-black text-white p-3 border-2 border-transparent hover:bg-panini-yellow hover:text-black hover:border-black transition-colors">
                  <ShoppingCart size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KitsSection;
