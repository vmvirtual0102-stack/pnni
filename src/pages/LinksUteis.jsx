import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LinksUteis = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Links Úteis</h1>
        <p className="font-mono text-gray-700 mb-10">
          Informações essenciais para uma compra segura e conforme a legislação brasileira.
        </p>

        <section className="space-y-6">
          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <h2 className="font-display text-2xl uppercase mb-2">Política de Privacidade (LGPD)</h2>
            <p className="font-mono text-sm text-gray-700">
              Tratamos seus dados pessoais conforme a Lei 13.709/2018 (LGPD). Coletamos apenas o necessário
              para processar pedidos e suporte. Você pode solicitar acesso, correção ou exclusão escrevendo para
              <span className="font-bold"> suporte@panini.com</span>.
            </p>
          </div>

          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <h2 className="font-display text-2xl uppercase mb-2">Termos de Uso</h2>
            <p className="font-mono text-sm text-gray-700">
              O uso do site implica concordância com estes termos. Imagens ilustrativas. Preços e prazos podem
              variar por região. Erros de digitação podem ser corrigidos a qualquer momento.
            </p>
          </div>

          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <h2 className="font-display text-2xl uppercase mb-2">Trocas e Devoluções (CDC)</h2>
            <p className="font-mono text-sm text-gray-700">
              Compras online têm direito de arrependimento em até 7 dias corridos (Lei 8.078/90, art. 49).
              Produtos com defeito seguem prazos legais de garantia. Contato: <span className="font-bold">suporte@panini.com</span>.
            </p>
          </div>

          <div className="border-2 border-black p-6 shadow-hard bg-white">
            <h2 className="font-display text-2xl uppercase mb-2">Rastreamento</h2>
            <p className="font-mono text-sm text-gray-700">
              Receba o código por e-mail após a confirmação. Prazo de entrega padrão: até 5 dias úteis.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LinksUteis;
