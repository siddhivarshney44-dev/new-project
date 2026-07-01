import { useCart } from '../context/CartContext'

export default function ProductDetail({ product, navigate }) {
  const { addToCart } = useCart()
  if (!product) return <p>Product not found.</p>

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <button onClick={() => navigate('home')} style={{ marginBottom: '16px', cursor: 'pointer' }}>← Back</button>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <img src={product.image || 'https://via.placeholder.com/300x300'} alt={product.name} style={{ width: '300px', borderRadius: '8px', objectFit: 'cover' }} />
        <div>
          <h2>{product.name}</h2>
          <p style={{ color: '#555' }}>{product.description}</p>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{product.price}</p>
          <p>Category: {product.category}</p>
          <p>In Stock: {product.stock}</p>
          <button onClick={() => { addToCart(product); navigate('cart') }} style={{ background: '#111', color: '#fff', padding: '12px 24px', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '12px' }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}