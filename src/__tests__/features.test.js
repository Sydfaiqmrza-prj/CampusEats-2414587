import { describe, it, expect } from 'vitest'
import { formatItemNote, addLineWithNote } from '../features.js'

const sampleItem = {
  id: '2414587-item-1',
  name: 'Nasi Lemak Ayam',
  price: 7.5,
}

describe('Digit 7: Order notes per item', () => {
  it('saves a trimmed normal note with its cart line', () => {
    const cart = addLineWithNote([], sampleItem, '  less spicy  ', true)
    expect(cart).toHaveLength(1)
    expect(cart[0].note).toBe('less spicy')
  })

  it('collapses a spaces-only note to an empty string', () => {
    expect(formatItemNote('     ', true)).toBe('')
  })

  it('truncates an overly long note to 120 characters', () => {
    const longNote = 'a'.repeat(150)
    expect(formatItemNote(longNote, true)).toHaveLength(120)
  })
})