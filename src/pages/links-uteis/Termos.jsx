import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const Termos = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Termos de Uso</h1>
        <p className="font-mono text-gray-700 mb-6">
          O uso do site implica concordância com estes termos. Imagens ilustrativas. Preços e prazos sujeitos a atualização. 
        </p>
        <ul className="font-mono text-sm text-gray-700 space-y-3">
          <li>Proibido uso indevido de marcas e conteúdos.</li>
          <li>Pedidos podem ser cancelados em caso de suspeita de fraude ou indisponibilidade.</li>
          <li>Foro de eleição conforme legislação vigente.</li>
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default Termos;
