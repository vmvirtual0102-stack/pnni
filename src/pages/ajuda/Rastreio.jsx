import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const Rastreio = () => {
  const [doc, setDoc] = React.useState('');
  const [message, setMessage] = React.useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Pedido ainda não foi despachado ou você ainda não efetuou nenhum pedido.');
  };
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-6xl uppercase mb-6">Rastrear Pedido</h1>
        <p className="font-mono text-gray-700 mb-6">
          Informe o CPF/CNPJ utilizado na compra para localizar o seu pedido.
        </p>
        <form onSubmit={handleSubmit} className="bg-white border-2 border-black p-6 shadow-hard grid gap-4 max-w-lg">
          <input 
            className="border-2 border-black px-3 py-2 font-mono" 
            placeholder="CPF ou CNPJ" 
            value={doc}
            onChange={(e) => setDoc(e.target.value)}
            inputMode="numeric"
          />
          <button type="submit" className="bg-black text-white px-4 py-2 border-2 border-white hover:bg-panini-red transition-colors font-bold">
            Consultar
          </button>
          {message && (
            <div className="border-2 border-black p-3 bg-panini-yellow/70 font-mono text-sm">
              {message}
            </div>
          )}
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Rastreio;
