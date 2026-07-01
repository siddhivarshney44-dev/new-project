import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ navigate }) {
  const { cart } = useCart()
  const { user, logout } = useAuth()

  return (
    <nav style={{ background: '#111', color: '#fff', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ cursor: 'pointer', margin: 0 }} onClick={() => navigate('home')}>ShopAlpha</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        {user && <span style={{ cursor: 'pointer' }} onClick={() => navigate('orders')}>Orders</span>}
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('cart')}>
          Cart ({cart.reduce((s, i) => s + i.qty, 0)})
        </span>
        {user
          ? <span style={{ cursor: 'pointer' }} onClick={logout}>Logout ({user.name})</span>
          : <span style={{ cursor: 'pointer' }} onClick={() => navigate('auth')}>Login</span>
        }
      </div>
    </nav>
  )
}
