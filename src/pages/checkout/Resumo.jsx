import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import CheckoutHeader from '../../components/CheckoutHeader';

const Resumo = () => {
  const { items, total } = useCart();
  const [shipping, setShipping] = React.useState('pac');
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    setShipping(window.localStorage.getItem('shipping-method') || 'pac');
  }, []);
  const shippingCost = shipping === 'jadlog' ? 31.52 : 0;
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <CheckoutHeader title="Resumo do Pedido" currentStep={2} backTo="/checkout/dados" />
        <div className="space-y-6">
          <div className="border-2 border-black p-6 bg-white shadow-hard">
            <h2 className="font-display text-2xl uppercase mb-4">Itens do Pedido ({items.length})</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 border border-black/10 flex items-center justify-center overflow-hidden">
                      {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" /> : <span className="font-mono text-[10px]">KIT</span>}
                    </div>
                    <div className="font-mono text-sm">{item.title} x {item.qty}</div>
                  </div>
                  <div className="font-mono text-sm whitespace-nowrap">R$ {(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 space-y-2 border-t border-black/10">
              <div className="flex items-center justify-between font-mono text-sm text-gray-700">
                <span>Subtotal</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between font-mono text-sm text-gray-700">
                <span>Frete {shipping === 'jadlog' ? 'JadLog Express (2 dias úteis)' : 'Correios PAC (5 dias úteis)'}</span>
                <span>{shippingCost === 0 ? 'Grátis' : `R$ ${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex items-center justify-between font-display text-2xl">
                <span>Total</span>
                <span className="text-panini-red">R$ {(total + shippingCost).toFixed(2)}</span>
              </div>
            </div>
          </div>
          <a href="/checkout/pagamento" className="w-full inline-flex items-center justify-center px-4 py-3 bg-panini-yellow text-black font-bold uppercase border-2 border-black shadow-hard hover:bg-white transition-colors">
            Ir para Pagamento
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Resumo;
