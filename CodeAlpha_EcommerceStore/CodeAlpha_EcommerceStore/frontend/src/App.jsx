import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Auth from './pages/Auth'
import Orders from './pages/Orders'

export default function App() {
  const [page, setPage] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const navigate = (p, data = null) => {
    setSelectedProduct(data)
    setPage(p)
  }

  return (
    <AuthProvider>
      <CartProvider>
        <Navbar navigate={navigate} />
        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          {page === 'home' && <ProductList navigate={navigate} />}
          {page === 'product' && <ProductDetail product={selectedProduct} navigate={navigate} />}
          {page === 'cart' && <Cart navigate={navigate} />}
          {page === 'auth' && <Auth navigate={navigate} />}
          {page === 'orders' && <Orders />}
        </main>
      </CartProvider>
    </AuthProvider>
  )
}