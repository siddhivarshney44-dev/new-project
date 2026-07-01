import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'

const API = 'http://localhost:5000/api'

export default function ProductList({ navigate }) {
  const [products, setProducts] = useState([])
  const { addToCart } = useCart()

  useEffect(() => {
    fetch(`${API}/products`)
      .then(r => r.json())
      .then(setProducts)
  }, [])

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
        {products.map(p => (
          <div key={p._id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
            <img src={p.image || 'https://via.placeholder.com/240x180'} alt={p.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '12px' }}>
              <h3 style={{ margin: '0 0 8px' }}>{p.name}</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>{p.category}</p>
              <p style={{ fontWeight: 'bold', fontSize: '18px' }}>₹{p.price}</p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <button onClick={() => navigate('product', p)} style={btnOutline}>Details</button>
                <button onClick={() => addToCart(p)} style={btnFill}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const btnFill = { background: '#111', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', flex: 1 }
const btnOutline = { background: 'transparent', border: '1px solid #111', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', flex: 1 }