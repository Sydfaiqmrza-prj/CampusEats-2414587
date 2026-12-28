import { useMyOrders } from '../hooks/useMyOrders.js'

function OrdersPage() {
  const { orders, loading, error, fromCache } = useMyOrders()

  if (loading) return <p>Loading orders...</p>
  if (error) return <p className="field-error">{error}</p>

  return (
    <section>
      <h1>My orders</h1>
      <p className="muted">Status updates appear here live.</p>
      {fromCache && (
        <p className="cache-note">Saved copy from your last connection.</p>
      )}
      <div className="orders-list">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <h2>
              {order.vendorName}
              {order.pickupTime ? ` · pickup ${order.pickupTime}` : ''}
            </h2>
            {order.pending && (
              <p className="pending-note">
                Waiting to send: it will go automatically when you are online.
              </p>
            )}
            <ul>
              {(order.items || []).map((item, i) => (
                <li key={`${order.id}-${i}`}>
                  {item.qty}x {item.name}
                  {item.note ? ` — Note: ${item.note}` : ''}
                </li>
              ))}
            </ul>
            <p>RM {Number(order.total || 0).toFixed(2)}</p>
            <span className="status-badge">{order.status}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default OrdersPage