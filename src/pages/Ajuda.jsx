import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Package, MessageSquare, ShieldCheck, Truck } from 'lucide-react';

const Ajuda = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Ajuda</h1>
        <p className="font-mono text-gray-700 mb-10">
          Aqui você encontra respostas rápidas e orientações sobre entregas, trocas e suporte.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <div className="flex items-center gap-2 mb-3"><Truck size={18} /><h2 className="font-display text-2xl uppercase">Entregas</h2></div>
            <p className="font-mono text-sm text-gray-700">
              Envio em até 5 dias úteis após confirmação do pagamento. Você receberá o código de rastreio por e-mail.
            </p>
          </div>

          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <div className="flex items-center gap-2 mb-3"><ShieldCheck size={18} /><h2 className="font-display text-2xl uppercase">Trocas e Devoluções</h2></div>
            <p className="font-mono text-sm text-gray-700">
              Direito de arrependimento em até 7 dias corridos (CDC art. 49). Produtos com defeito seguem garantia legal.
            </p>
          </div>

          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <div className="flex items-center gap-2 mb-3"><Package size={18} /><h2 className="font-display text-2xl uppercase">Rastrear Pedido</h2></div>
            <p className="font-mono text-sm text-gray-700">
              Acesse o link do e-mail de confirmação ou fale com o suporte (suporte@panini.com) para receber o código novamente.
            </p>
          </div>

          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <div className="flex items-center gap-2 mb-3"><MessageSquare size={18} /><h2 className="font-display text-2xl uppercase">Fale Conosco</h2></div>
            <p className="font-mono text-sm text-gray-700">
              WhatsApp/Email: <span className="font-bold">suporte@panini.com</span>. Horário comercial de seg. a sex.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Ajuda;
