import React from 'react';
import { X, Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { items, total, updateQty, removeItem, open, setOpen } = useCart();
  return (
    <div className={`fixed top-4 right-4 z-50 w-80 max-w-[calc(100%-2rem)] bg-white border-2 border-black shadow-hard rounded-md flex flex-col transform transition-all duration-200 ${open ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
      <div className="px-3 py-2 border-b border-black/10 flex items-center justify-between bg-black text-white">
        <div className="font-display text-sm">Seu Carrinho</div>
        <button type="button" onClick={() => setOpen(false)} className="text-xs px-2 py-1 border border-white/40 rounded-sm hover:bg-white/10">
          <X size={16} />
        </button>
      </div>
      <div className="p-3 flex-1 overflow-y-auto space-y-3 max-h-80">
        {items.length === 0 && <div className="font-mono text-xs text-gray-600">Seu carrinho está vazio.</div>}
        {items.map((item) => (
          <div key={item.id} className="border border-black/10 rounded p-2 flex items-center gap-2">
            <div className="w-12 h-12 bg-gray-100 border border-black/10 flex items-center justify-center overflow-hidden">
              {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" /> : <span className="font-mono text-[10px]">KIT</span>}
            </div>
            <div className="flex-1">
              <div className="font-display text-sm">{item.title}</div>
              <div className="font-mono text-xs text-gray-600">R$ {item.price.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-6 h-6 border border-black flex items-center justify-center"><Minus size={12} /></button>
              <span className="font-mono text-xs">{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-6 h-6 border border-black flex items-center justify-center"><Plus size={12} /></button>
            </div>
            <button onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-700 ml-1"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
      <div className="px-3 py-3 border-t border-black/10">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs text-gray-600">Total</span>
          <span className="font-display text-xl text-panini-red">R$ {total.toFixed(2)}</span>
        </div>
        <a href="/carrinho" className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-black text-white font-mono uppercase text-xs border-2 border-white hover:bg-panini-red transition-colors">
          Ir para o carrinho <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
};

export default CartDrawer;
