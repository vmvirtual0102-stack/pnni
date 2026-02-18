import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const Trocas = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Trocas e Devoluções</h1>
        <p className="font-mono text-gray-700 mb-6">
          Direito de arrependimento em até 7 dias corridos para compras online (CDC art. 49). 
          Produtos com defeito seguem garantia legal. 
        </p>
        <ul className="font-mono text-sm text-gray-700 space-y-3">
          <li>Solicite a troca pelo e-mail <span className="font-bold">suporte@panini.com</span>.</li>
          <li>Reembolso integral em caso de arrependimento dentro do prazo legal.</li>
          <li>Itens devem ser devolvidos com embalagem original e nota fiscal.</li>
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default Trocas;
