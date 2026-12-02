import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { addLineWithNote, formatItemNote } from '../features.js'

function CartStateManager({ cart, setCart, isSignedIn, children }) {
  const addToCart = useCallback(
    (item, note = '') => {
      setCart((prev) => addLineWithNote(prev, item, note, isSignedIn))
    },
    [setCart, isSignedIn],
  )

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prev) =>
        prev
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      )
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    },
    [setCart],
  )

  const changeNote = useCallback(
    (itemId, newNote) => {
      if (!isSignedIn) return
      setCart((prev) =>
        prev.map((line) =>
          line.item.id === itemId
            ? { ...line, note: formatItemNote(newNote, true) }
            : line,
        ),
      )
    },
    [setCart, isSignedIn],
  )

  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  const value = useMemo(() => {
    const count = cart.reduce((total, line) => total + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      changeNote,
      clearCart,
    }
  }, [cart, addToCart, changeQty, removeFromCart, changeNote, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

function UserCartProvider({ uid, children }) {
  const [cart, setCart] = useLocalStorage(`ce-cart-${uid}`, [])
  return (
    <CartStateManager cart={cart} setCart={setCart} isSignedIn={true}>
      {children}
    </CartStateManager>
  )
}

function GuestCartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('ce-cart-guest', [])
  return (
    <CartStateManager cart={cart} setCart={setCart} isSignedIn={false}>
      {children}
    </CartStateManager>
  )
}

export function CartProvider({ children }) {
  const { user } = useAuth()
  if (user) {
    return (
      <UserCartProvider key={user.uid} uid={user.uid}>
        {children}
      </UserCartProvider>
    )
  }
  return <GuestCartProvider>{children}</GuestCartProvider>
}