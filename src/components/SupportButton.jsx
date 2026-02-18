import React from 'react';
import { MessageSquare } from 'lucide-react';

const STORAGE_KEY = 'kits-remaining';
const INITIAL_STOCK = 1829;
const MIN_STOCK = 283;
const USER_ID_KEY = 'chat-user-id';

const SupportButton = () => {
  const [stock, setStock] = React.useState(() => {
    if (typeof window === 'undefined') return INITIAL_STOCK;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? parseInt(stored, 10) : NaN;
    if (!Number.isNaN(parsed) && parsed >= MIN_STOCK && parsed <= INITIAL_STOCK) {
      return parsed;
    }
    return INITIAL_STOCK;
  });

  const [userId] = React.useState(() => {
    if (typeof window === 'undefined') return '';
    const stored = window.localStorage.getItem(USER_ID_KEY);
    if (stored) return stored;
    const id = `user-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(USER_ID_KEY, id);
    return id;
  });

  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState([
    {
      id: 'welcome',
      from: 'bot',
      text: 'Oi, eu sou Ana Livia. Como posso te ajudar na pré-venda?',
    },
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [typing, setTyping] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState([
    'Quero saber sobre prazos de entrega',
    'Ajuda com rastreio do pedido',
    'Dúvidas sobre trocas e devoluções',
  ]);
  const messagesRef = React.useRef(null);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, String(stock));
  }, [stock]);

  // Stock decrement centralizado em StockPopup

  React.useEffect(() => {
    if (!isOpen) return;
    const el = messagesRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, typing, isOpen]);

  const handleToggle = () => {
    setIsOpen(prev => !prev);
  };

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const baseId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setMessages(prev => [...prev, { id: `${baseId}-user`, from: 'user', text: trimmed }]);
    if (suggestions.length > 0) {
      setSuggestions([]);
    }
    try {
      setLoading(true);
      const response = await fetch('https://www.n8n.meuminizin.shop/webhook/panns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          message: trimmed,
        }),
      });
      const rawText = await response.text();
      let replyText = rawText || '';
      if (!response.ok) {
        replyText = 'Não consegui falar com o suporte agora. Tente novamente em alguns minutos.';
      }
      const botId = `${baseId}-bot`;
      setTyping(true);
      setMessages(prev => [...prev, { id: botId, from: 'bot', text: '' }]);

      let index = 0;
      const total = replyText.length;
      const delay = 5;

      const intervalId = window.setInterval(() => {
        index += 1;
        setMessages(prev =>
          prev.map(message =>
            message.id === botId
              ? { ...message, text: replyText.slice(0, index) }
              : message
          )
        );
        if (index >= total) {
          window.clearInterval(intervalId);
          setTyping(false);
        }
      }, delay);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: `${Date.now()}-error`,
          from: 'bot',
          text: 'Não consegui falar com o suporte agora. Tente novamente em alguns minutos.',
        },
      ]);
      setTyping(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading || !input.trim()) return;
    const current = input;
    setInput('');
    await sendMessage(current);
  };

  const handleSuggestionClick = async (text) => {
    if (loading) return;
    await sendMessage(text);
  };

  return (
    <>
      <div
        className={`fixed bottom-24 right-4 z-50 w-80 max-w-[calc(100%-2rem)] bg-white border-2 border-black shadow-hard rounded-md flex flex-col transform origin-bottom-right transition-all duration-200 ${
          isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
        }`}
      >
        <div className="px-3 py-2 border-b border-black/10 flex items-center justify-between bg-black text-white">
          <div>
            <div className="font-display text-sm">Ana Livia</div>
            <div className="flex items-center gap-1 text-[10px] text-green-400">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              <span>Online</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleToggle}
            className="text-xs px-2 py-1 border border-white/40 rounded-sm hover:bg-white/10"
          >
            x
          </button>
        </div>
        <div className="p-3 flex flex-col gap-2 h-64">
          <div className="flex-1 overflow-y-auto space-y-2" ref={messagesRef}>
            {messages.map(message => (
              <div
                key={message.id}
                className={message.from === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className={
                    message.from === 'user'
                      ? 'px-2 py-1 rounded-md text-xs font-mono bg-panini-red text-white'
                      : 'px-2 py-1 rounded-md text-xs font-mono bg-gray-100 text-black border border-black/10'
                  }
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          {typing && (
            <div className="mt-1 flex justify-start">
              <div className="px-2 py-1 rounded-md text-[10px] font-mono bg-gray-100 text-gray-600 border border-black/10">
                ...
              </div>
            </div>
          )}
          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map(text => (
                <button
                  key={text}
                  type="button"
                  onClick={() => handleSuggestionClick(text)}
                  className="px-2 py-1 border border-black text-[10px] uppercase font-mono bg-white hover:bg-panini-yellow transition-colors"
                >
                  {text}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={handleSubmit} className="mt-1 flex gap-2">
            <input
              className="flex-1 border border-black px-2 py-1 text-xs font-mono outline-none focus:ring-2 focus:ring-panini-yellow"
              placeholder="Digite sua mensagem..."
              value={input}
              onChange={event => setInput(event.target.value)}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-3 py-1 bg-black text-white text-xs font-mono uppercase border border-black disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      </div>
      <button
        type="button"
        onClick={handleToggle}
        className="fixed bottom-16 right-6 z-50 bg-black text-white p-3 flex items-center justify-center border-2 border-white rounded-full shadow-hard hover:bg-panini-red hover:border-black hover:text-white transition-colors duration-300 group"
        aria-label="Abrir suporte"
      >
        <div className="relative">
          <MessageSquare size={20} className="group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
        </div>
      </button>
    </>
  );
};

export default SupportButton;
