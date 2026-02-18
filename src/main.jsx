import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import LinksUteis from './pages/LinksUteis.jsx'
import Ajuda from './pages/Ajuda.jsx'
import Privacidade from './pages/links-uteis/Privacidade.jsx'
import Termos from './pages/links-uteis/Termos.jsx'
import TrocasUteis from './pages/links-uteis/Trocas.jsx'
import Rastreio from './pages/ajuda/Rastreio.jsx'
import TrocasAjuda from './pages/ajuda/Trocas.jsx'
import Contato from './pages/ajuda/Contato.jsx'
import Cart from './pages/cart/Cart.jsx'
import CheckoutDados from './pages/checkout/Dados.jsx'
import CheckoutResumo from './pages/checkout/Resumo.jsx'
import CheckoutPagamento from './pages/checkout/Pagamento.jsx'
import { CartProvider } from './context/CartContext.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Pix from './pages/checkout/Pix.jsx'
import StockPopup from './components/StockPopup.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <StockPopup />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/links-uteis" element={<LinksUteis />} />
          <Route path="/links-uteis/privacidade" element={<Privacidade />} />
          <Route path="/links-uteis/termos" element={<Termos />} />
          <Route path="/links-uteis/trocas" element={<TrocasUteis />} />
          <Route path="/ajuda" element={<Ajuda />} />
          <Route path="/ajuda/rastreio" element={<Rastreio />} />
          <Route path="/ajuda/trocas" element={<TrocasAjuda />} />
          <Route path="/ajuda/contato" element={<Contato />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/checkout/dados" element={<CheckoutDados />} />
          <Route path="/checkout/resumo" element={<CheckoutResumo />} />
          <Route path="/checkout/pagamento" element={<CheckoutPagamento />} />
          <Route path="/checkout/pix" element={<Pix />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)
