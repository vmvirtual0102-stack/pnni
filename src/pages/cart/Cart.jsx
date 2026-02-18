import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { items, total, updateQty, removeItem } = useCart();
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Seu Carrinho</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.length === 0 && (
              <div className="border-2 border-black p-6 bg-white shadow-hard font-mono text-sm">
                Seu carrinho está vazio.
              </div>
            )}
            {items.map((item) => (
              <div key={item.id} className="border-2 border-black p-4 bg-white shadow-hard flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 border border-black/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" /> : <span className="font-mono text-[10px]">KIT</span>}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-lg">{item.title}</div>
                    <div className="font-mono text-sm text-gray-600">R$ {item.price.toFixed(2)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-8 h-8 border-2 border-black flex items-center justify-center"><Minus size={14} /></button>
                    <span className="font-mono">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-8 h-8 border-2 border-black flex items-center justify-center"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-700 flex-shrink-0"><Trash2 /></button>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className="border-2 border-black p-6 bg-white shadow-hard">
              <h3 className="font-display text-2xl uppercase mb-4">Resumo do Pedido</h3>
              <div className="flex items-center justify-between font-mono text-sm text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between font-mono text-sm text-gray-600 mb-2">
                <span>Frete</span>
                <span>Grátis</span>
              </div>
              <div className="flex items-center justify-between font-display text-3xl text-panini-red mt-4">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              <a href="/checkout/dados" className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-panini-yellow text-black font-bold uppercase border-2 border-black shadow-hard hover:bg-white transition-colors">
                Ir para o pagamento <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
