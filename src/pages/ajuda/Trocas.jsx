import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const TrocasAjuda = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Trocas e Devoluções</h1>
        <p className="font-mono text-gray-700 mb-6">
          Você pode solicitar a troca ou devolução em até 7 dias corridos após o recebimento.
        </p>
        <div className="bg-white border-2 border-black p-6 shadow-hard">
          <ol className="list-decimal ml-6 font-mono text-sm text-gray-700 space-y-2">
            <li>Envie e-mail para <span className="font-bold">suporte@seudominio.com</span> com o número do pedido.</li>
            <li>Aguarde instruções e etiqueta de logística reversa.</li>
            <li>Após análise, processaremos reembolso ou reenvio.</li>
          </ol>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TrocasAjuda;
