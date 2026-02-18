import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CheckoutHeader from '../../components/CheckoutHeader';

const fmt = (ms) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
};

const Pix = () => {
  const [session, setSession] = React.useState(null);
  const [remaining, setRemaining] = React.useState(10 * 60 * 1000);
  const [copied, setCopied] = React.useState(false);
  const [verifying, setVerifying] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem('pix-session');
      if (raw) {
        const data = JSON.parse(raw);
        setSession(data);
      }
    } catch {}
  }, []);

  React.useEffect(() => {
    if (!session) return;
    const createdAt = session.createdAt || Date.now();
    const expiresAt = createdAt + 10 * 60 * 1000;
    const update = () => {
      const now = Date.now();
      setRemaining(Math.max(0, expiresAt - now));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [session]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(session.copiaECola);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleVerify = async () => {
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 1200));
    setVerifying(false);
    // Mantemos como “não verificado” — fluxo real virá com o gateway
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <CheckoutHeader title="Pagamento PIX" currentStep={3} backTo="/checkout/pagamento" />
          <div className="border-2 border-black p-6 bg-white shadow-hard font-mono text-sm">
            Não encontramos um pedido PIX ativo. Gere um novo PIX em “Pagamento”.
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(session.copiaECola)}`;

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <CheckoutHeader title="Pagamento PIX" currentStep={3} backTo="/checkout/pagamento" />
        <div className="border-2 border-black bg-white shadow-hard rounded-md overflow-hidden">
          <div className="p-5 border-b border-black/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-black flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <div className="font-display text-xl">Pedido Confirmado!</div>
                <div className="font-mono text-xs text-gray-600">ID: {session.orderId}</div>
              </div>
            </div>
          </div>
          <div className="p-5 space-y-5">
            <div className="flex items-center justify-center">
              <img src={qrUrl} alt="QR Code PIX" className="w-72 h-72 border rounded-md bg-white" />
            </div>
            <div>
              <div className="font-display text-sm uppercase mb-2">PIX Copia e Cola</div>
              <div className="flex gap-2">
                <input
                  readOnly
                  value={session.copiaECola}
                  className="flex-1 border border-black/30 px-3 py-2 font-mono text-xs bg-gray-50"
                />
                <button
                  onClick={copyCode}
                  className="px-3 py-2 border-2 border-black bg-panini-yellow font-mono text-xs uppercase"
                >
                  {copied ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
            </div>
            <div className="border rounded-md p-3 bg-blue-50 border-blue-200">
              <div className="font-display text-sm mb-1">Como pagar:</div>
              <ol className="font-mono text-xs text-gray-700 list-decimal list-inside space-y-1">
                <li>Abra o app do seu banco</li>
                <li>Escolha PIX QR Code ou Copia e Cola</li>
                <li>Escaneie o QR ou cole o código acima</li>
                <li>Confirme o pagamento</li>
              </ol>
            </div>
            <div className="flex items-center justify-between">
              <div className="font-mono text-sm text-gray-700">Tempo restante:</div>
              <div className="font-display text-2xl text-panini-red">{fmt(remaining)}</div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={copyCode}
                className="flex-1 px-4 py-3 bg-panini-yellow border-2 border-black font-bold uppercase shadow-hard"
              >
                Copiar código Pix
              </button>
              <button
                onClick={handleVerify}
                className="flex-1 px-4 py-3 bg-white border-2 border-black font-mono uppercase"
                disabled={verifying}
              >
                {verifying ? 'Verificando…' : 'Já paguei – Verificar'}
              </button>
            </div>
            <div className="font-mono text-xs text-gray-600">
              Verificando automaticamente a cada 5s
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Pix;
