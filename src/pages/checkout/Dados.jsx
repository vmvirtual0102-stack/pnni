import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useNavigate } from 'react-router-dom';
import CheckoutHeader from '../../components/CheckoutHeader';

const onlyDigits = (v) => v.replace(/\D+/g, '');
const maskCpf = (v) => {
  const d = onlyDigits(v).slice(0, 11);
  const p1 = d.slice(0, 3);
  const p2 = d.slice(3, 6);
  const p3 = d.slice(6, 9);
  const p4 = d.slice(9, 11);
  let out = p1;
  if (p2) out += '.' + p2;
  if (p3) out += '.' + p3;
  if (p4) out += '-' + p4;
  return out;
};
const maskCep = (v) => {
  const d = onlyDigits(v).slice(0, 8);
  const p1 = d.slice(0, 5);
  const p2 = d.slice(5, 8);
  return p2 ? `${p1}-${p2}` : p1;
};

const Dados = () => {
  const navigate = useNavigate();
  const getSaved = (key, def = '') => {
    if (typeof window === 'undefined') return def;
    try {
      const raw = window.localStorage.getItem('checkout-dados');
      if (!raw) return def;
      const obj = JSON.parse(raw);
      return obj[key] ?? def;
    } catch {
      return def;
    }
  };

  const [cpf, setCpf] = React.useState(getSaved('cpf', ''));
  const [nome, setNome] = React.useState(getSaved('nome', ''));
  const [email, setEmail] = React.useState(getSaved('email', ''));
  const [tel, setTel] = React.useState(getSaved('tel', ''));
  const [cep, setCep] = React.useState(getSaved('cep', ''));
  const [uf, setUf] = React.useState(getSaved('uf', ''));
  const [rua, setRua] = React.useState(getSaved('rua', ''));
  const [numero, setNumero] = React.useState(getSaved('numero', ''));
  const [comp, setComp] = React.useState(getSaved('comp', ''));
  const [bairro, setBairro] = React.useState(getSaved('bairro', ''));
  const [cidade, setCidade] = React.useState(getSaved('cidade', ''));
  const [loadingCep, setLoadingCep] = React.useState(false);
  const [shipping, setShipping] = React.useState(() => {
    if (typeof window === 'undefined') return 'pac';
    return window.localStorage.getItem('shipping-method') || 'pac';
  });
  const [errors, setErrors] = React.useState({});

  const cpfRef = React.useRef(null);
  const nomeRef = React.useRef(null);
  const emailRef = React.useRef(null);
  const telRef = React.useRef(null);
  const cepRef = React.useRef(null);
  const ufRef = React.useRef(null);
  const ruaRef = React.useRef(null);
  const numeroRef = React.useRef(null);
  const bairroRef = React.useRef(null);
  const cidadeRef = React.useRef(null);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('shipping-method', shipping);
  }, [shipping]);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const data = { cpf, nome, email, tel, cep, uf, rua, numero, comp, bairro, cidade };
    try { window.localStorage.setItem('checkout-dados', JSON.stringify(data)); } catch {}
  }, [cpf, nome, email, tel, cep, uf, rua, numero, comp, bairro, cidade]);

  const onCpfChange = (e) => setCpf(maskCpf(e.target.value));
  const onCepChange = async (e) => {
    const m = maskCep(e.target.value);
    setCep(m);
    const digits = onlyDigits(m);
    if (digits.length === 8) {
      try {
        setLoadingCep(true);
        const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
        const data = await res.json();
        if (!data.erro) {
          setRua(data.logradouro || '');
          setBairro(data.bairro || '');
          setCidade(data.localidade || '');
          setUf(data.uf || '');
        }
      } catch {}
      setLoadingCep(false);
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();
    const err = {};
    const cpfDigits = onlyDigits(cpf);
    const cepDigits = onlyDigits(cep);
    if (cpfDigits.length !== 11) err.cpf = 'Informe um CPF válido';
    if (!nome.trim()) err.nome = 'Informe seu nome completo';
    if (!email.trim()) err.email = 'Informe seu e-mail';
    if (!tel.trim()) err.tel = 'Informe seu telefone/WhatsApp';
    if (cepDigits.length !== 8) err.cep = 'CEP deve ter 8 dígitos';
    if (!uf.trim()) err.uf = 'Informe o estado (UF)';
    if (!rua.trim()) err.rua = 'Informe a rua/avenida';
    if (!numero.trim()) err.numero = 'Informe o número';
    if (!bairro.trim()) err.bairro = 'Informe o bairro';
    if (!cidade.trim()) err.cidade = 'Informe a cidade';
    setErrors(err);
    const firstKey = Object.keys(err)[0];
    if (firstKey) {
      const map = { cpf: cpfRef, nome: nomeRef, email: emailRef, tel: telRef, cep: cepRef, uf: ufRef, rua: ruaRef, numero: numeroRef, bairro: bairroRef, cidade: cidadeRef };
      const target = map[firstKey]?.current;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus();
      }
      return;
    }
    navigate('/checkout/resumo');
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <CheckoutHeader title="Seus Dados" currentStep={1} backTo="/carrinho" />
        <form className="space-y-6" onSubmit={handleContinue}>
          <div className="border-2 border-black p-6 bg-white shadow-hard">
            <h2 className="font-display text-2xl uppercase mb-4">Dados Pessoais</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input ref={cpfRef} aria-invalid={!!errors.cpf} className={`border-2 px-3 py-2 font-mono ${errors.cpf ? 'border-red-500' : 'border-black'}`} placeholder="CPF" value={cpf} onChange={onCpfChange} inputMode="numeric" />
                {errors.cpf && <div className="text-xs text-red-600 mt-1">{errors.cpf}</div>}
              </div>
              <div>
                <input ref={nomeRef} aria-invalid={!!errors.nome} className={`border-2 px-3 py-2 font-mono ${errors.nome ? 'border-red-500' : 'border-black'}`} placeholder="Nome Completo" value={nome} onChange={(e) => setNome(e.target.value)} />
                {errors.nome && <div className="text-xs text-red-600 mt-1">{errors.nome}</div>}
              </div>
              <div>
                <input ref={emailRef} aria-invalid={!!errors.email} className={`border-2 px-3 py-2 font-mono ${errors.email ? 'border-red-500' : 'border-black'}`} placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
                {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
              </div>
              <div>
                <input ref={telRef} aria-invalid={!!errors.tel} className={`border-2 px-3 py-2 font-mono ${errors.tel ? 'border-red-500' : 'border-black'}`} placeholder="Telefone/WhatsApp" value={tel} onChange={(e) => setTel(e.target.value)} />
                {errors.tel && <div className="text-xs text-red-600 mt-1">{errors.tel}</div>}
              </div>
            </div>
          </div>
          <div className="border-2 border-black p-6 bg-white shadow-hard">
            <h2 className="font-display text-2xl uppercase mb-4">Endereço de Entrega</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input ref={cepRef} aria-invalid={!!errors.cep} className={`border-2 px-3 py-2 font-mono ${errors.cep ? 'border-red-500' : 'border-black'}`} placeholder="CEP" value={cep} onChange={onCepChange} inputMode="numeric" />
                {errors.cep && <div className="text-xs text-red-600 mt-1">{errors.cep}</div>}
              </div>
              <div>
                <input ref={ufRef} aria-invalid={!!errors.uf} className={`border-2 px-3 py-2 font-mono ${errors.uf ? 'border-red-500' : 'border-black'}`} placeholder="Estado" value={uf} onChange={(e) => setUf(e.target.value)} />
                {errors.uf && <div className="text-xs text-red-600 mt-1">{errors.uf}</div>}
              </div>
              <div className="sm:col-span-2">
                <input ref={ruaRef} aria-invalid={!!errors.rua} className={`border-2 px-3 py-2 font-mono w-full ${errors.rua ? 'border-red-500' : 'border-black'}`} placeholder="Rua / Avenida" value={rua} onChange={(e) => setRua(e.target.value)} />
                {errors.rua && <div className="text-xs text-red-600 mt-1">{errors.rua}</div>}
              </div>
              <div>
                <input ref={numeroRef} aria-invalid={!!errors.numero} className={`border-2 px-3 py-2 font-mono ${errors.numero ? 'border-red-500' : 'border-black'}`} placeholder="Número" value={numero} onChange={(e) => setNumero(e.target.value)} />
                {errors.numero && <div className="text-xs text-red-600 mt-1">{errors.numero}</div>}
              </div>
              <div>
                <input className="border-2 border-black px-3 py-2 font-mono" placeholder="Complemento (opcional)" value={comp} onChange={(e) => setComp(e.target.value)} />
              </div>
              <div>
                <input ref={bairroRef} aria-invalid={!!errors.bairro} className={`border-2 px-3 py-2 font-mono ${errors.bairro ? 'border-red-500' : 'border-black'}`} placeholder="Bairro" value={bairro} onChange={(e) => setBairro(e.target.value)} />
                {errors.bairro && <div className="text-xs text-red-600 mt-1">{errors.bairro}</div>}
              </div>
              <div>
                <input ref={cidadeRef} aria-invalid={!!errors.cidade} className={`border-2 px-3 py-2 font-mono ${errors.cidade ? 'border-red-500' : 'border-black'}`} placeholder="Cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} />
                {errors.cidade && <div className="text-xs text-red-600 mt-1">{errors.cidade}</div>}
              </div>
            </div>
            {loadingCep && <div className="mt-2 font-mono text-xs text-gray-600">Buscando endereço pelo CEP…</div>}
            <div className="mt-6">
              <h3 className="font-display text-xl uppercase mb-3">Opções de Frete</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShipping('pac')}
                  className={`text-left border-2 ${shipping === 'pac' ? 'border-black bg-green-100' : 'border-black bg-white'} p-3 font-mono`}
                >
                  <div className="uppercase text-xs">Correios PAC</div>
                  <div className="text-[11px] text-gray-700">5 dias úteis</div>
                  <div className="text-[12px] font-bold text-green-700">Grátis</div>
                </button>
                <button
                  type="button"
                  onClick={() => setShipping('jadlog')}
                  className={`text-left border-2 ${shipping === 'jadlog' ? 'border-black bg-yellow-100' : 'border-black bg-white'} p-3 font-mono`}
                >
                  <div className="uppercase text-xs">JadLog Express</div>
                  <div className="text-[11px] text-gray-700">2 dias úteis</div>
                  <div className="text-[12px] font-bold">R$ 31,52</div>
                </button>
              </div>
            </div>
          </div>
          <button type="submit" className="w-full inline-flex items-center justify-center px-4 py-3 bg-panini-yellow text-black font-bold uppercase border-2 border-black shadow-hard hover:bg-white transition-colors">
            Continuar
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Dados;
