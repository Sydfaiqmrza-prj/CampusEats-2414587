import { useState } from 'react'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

const EMPTY = { name: '', price: '', imageUrl: '' }

function MenuManager({ vendorId, addMenuItem }) {
  const online = useOnlineStatus()
  const [values, setValues] = useState(EMPTY)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setNote('')

    const price = Number(values.price)
    if (!values.name.trim() || Number.isNaN(price) || price <= 0) {
      setError('Enter a valid item name and price.')
      return
    }

    const item = {
      ...values,
      name: values.name.trim(),
      price,
    }

    if (!online) {
      addMenuItem(vendorId, item, null).catch((err) =>
        console.error('Not sent:', err),
      )
      setValues(EMPTY)
      e.target.reset()
      setNote('Saved on this device. It will sync when you are back online.')
      return
    }

    setSaving(true)
    try {
      await addMenuItem(vendorId, item, null)
      setValues(EMPTY)
      e.target.reset()
    } catch (err) {
      setError(err.message || 'Could not add menu item.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="menu-manager">
      {error && <p className="field-error">{error}</p>}
      <label>
        Item name
        <input
          type="text"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          required
        />
      </label>
      <label>
        Price (RM)
        <input
          type="number"
          step="0.01"
          value={values.price}
          onChange={(e) => setValues((v) => ({ ...v, price: e.target.value }))}
          required
        />
      </label>
      <label>
        Image URL
        <input
          type="url"
          value={values.imageUrl}
          onChange={(e) =>
            setValues((v) => ({ ...v, imageUrl: e.target.value }))
          }
        />
      </label>
      {note && (
        <p className="pending-note" role="status">
          {note}
        </p>
      )}
      <button type="submit" className="btn" disabled={saving}>
        {saving ? 'Adding...' : 'Add item'}
      </button>
    </form>
  )
}

export default MenuManager