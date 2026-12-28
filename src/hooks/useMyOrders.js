import { useEffect, useState } from 'react'
import { auth } from '../firebase.js'
import { subscribeMyOrders } from '../services/orders.js'

export function useMyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [fromCache, setFromCache] = useState(false)

  useEffect(() => {
    const user = auth.currentUser
    if (!user) {
      setOrders([])
      setLoading(false)
      return
    }

    const unsubscribe = subscribeMyOrders(
      user.uid,
      (data, cached) => {
        setOrders(data)
        setFromCache(cached)
        setLoading(false)
      },
      (err) => {
        setError(err.message || 'Could not load orders.')
        setLoading(false)
      },
    )

    return unsubscribe
  }, [])

  return { orders, loading, error, fromCache }
}