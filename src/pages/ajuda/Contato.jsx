import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const Contato = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Fale Conosco</h1>
        <p className="font-mono text-gray-700 mb-6">
          Atendimento em horário comercial. Responderemos o mais rápido possível.
        </p>
        <div className="bg-white border-2 border-black p-6 shadow-hard grid gap-4 max-w-lg">
          <input className="border-2 border-black px-3 py-2 font-mono" placeholder="NOME" />
          <input className="border-2 border-black px-3 py-2 font-mono" placeholder="E-MAIL" />
          <textarea className="border-2 border-black px-3 py-2 font-mono" rows="4" placeholder="MENSAGEM" />
          <button type="button" className="bg-black text-white px-4 py-2 border-2 border-white hover:bg-panini-red transition-colors font-bold">
            Enviar
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contato;
