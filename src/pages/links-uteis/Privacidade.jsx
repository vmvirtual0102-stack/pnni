import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const Privacidade = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Política de Privacidade</h1>
        <p className="font-mono text-gray-700 mb-6">
          Tratamos dados pessoais conforme a Lei 13.709/2018 (LGPD). Coletamos somente o necessário para processar pedidos, atendimento e comunicação transacional.
        </p>
        <ul className="font-mono text-sm text-gray-700 space-y-3">
          <li><span className="font-bold">Direitos:</span> acesso, correção, portabilidade e exclusão.</li>
          <li><span className="font-bold">Bases legais:</span> execução de contrato e legítimo interesse para prevenção a fraude.</li>
          <li><span className="font-bold">Contato do responsável:</span> suporte@panini.com.</li>
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default Privacidade;
