import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { placeOrders } from '../services/orders.js'

function CartPage() {
  const online = useOnlineStatus()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { cart, clearCart } = useCart()
  const [pickupTime, setPickupTime] = useState('12:30')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handlePlaceOrder(e) {
    e.preventDefault()
    if (!user || cart.length === 0) return
    setError('')

    const details = { pickupTime }

    if (!online) {
      placeOrders(user, cart, details).catch((err) =>
        console.error('Not sent:', err),
      )
      clearCart()
      navigate('/orders')
      return
    }

    setSubmitting(true)
    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h1>Cart</h1>
      {error && <p className="field-error">{error}</p>}
      <form onSubmit={handlePlaceOrder}>
        <label>
          Pickup time
          <input
            type="text"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          />
        </label>
        <ul>
          {cart.map((item, idx) => (
            <li key={`${item.id}-${idx}`}>
              {item.qty}x {item.name} — RM {Number(item.price).toFixed(2)}
              {item.note && <div className="muted">Note: {item.note}</div>}
            </li>
          ))}
        </ul>
        <button
          type="submit"
          className="btn"
          disabled={submitting || cart.length === 0}
        >
          {submitting ? 'Placing order...' : 'Place order'}
        </button>
      </form>
    </section>
  )
}

export default CartPage