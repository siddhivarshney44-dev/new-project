import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API = 'http://localhost:5000/api'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const { token } = useAuth()

  useEffect(() => {
    fetch(`${API}/orders/my`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(setOrders)
  }, [])

  return (
    <div>
      <h2>My Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map(o => (
        <div key={o._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
          <p><strong>Order ID:</strong> {o._id}</p>
          <p><strong>Status:</strong> {o.status}</p>
          <p><strong>Total:</strong> ₹{o.total}</p>
          <p><strong>Date:</strong> {new Date(o.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  )
}