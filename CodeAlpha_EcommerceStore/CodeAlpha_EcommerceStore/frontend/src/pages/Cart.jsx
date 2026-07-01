import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const API = 'http://localhost:5000/api'

export default function Cart({ navigate }) {
  const { cart, updateQty, removeFromCart, clearCart, total } = useCart()
  const { token } = useAuth()

  const placeOrder = async () => {
    if (!token) return navigate('auth')
    const items = cart.map(i => ({ product: i._id, quantity: i.qty, price: i.price }))
    const res = await fetch(`${API}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ items, total, address: '123 Main St' }),
    })
    if (res.ok) {
      clearCart()
      alert('Order placed!')
      navigate('orders')
    }
  }

  if (!cart.length) return <p>Your cart is empty.</p>

  return (
    <div style={{ maxWidth: '700px' }}>
      <h2>Cart</h2>
      {cart.map(item => (
        <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', padding: '12px 0' }}>
          <div>
            <strong>{item.name}</strong>
            <p style={{ margin: '4px 0', color: '#555' }}>₹{item.price} × {item.qty} = ₹{item.price * item.qty}</p>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button onClick={() => updateQty(item._id, item.qty - 1)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
            <button onClick={() => removeFromCart(item._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>✕</button>
          </div>
        </div>
      ))}
      <h3 style={{ marginTop: '20px' }}>Total: ₹{total}</h3>
      <button onClick={placeOrder} style={{ background: '#111', color: '#fff', padding: '12px 28px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
        Place Order
      </button>
    </div>
  )
}