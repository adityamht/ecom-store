import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './Components/CreateCart'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Products from './Pages/Products'
import Checkout from './Pages/Checkout'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import './shared.css'
import './app.css'

function App() {
  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <div className="app-shell">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </>
  )
}

export default App