import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { useAuth } from '../hooks/useAuth.js'

vi.mock('../hooks/useAuth.js', () => ({
  useAuth: vi.fn(() => ({ user: { uid: 'u1' } })),
}))

const item = {
  id: '2414587-item-1',
  name: 'Nasi Lemak Ayam',
  description: 'Coconut rice',
  price: 7.5,
  category: 'Rice',
  available: true,
}

describe('MenuItemCard', () => {
  it('shows the name and the price with two decimals', () => {
    render(
      <MemoryRouter>
        <MenuItemCard item={item} onAdd={() => {}} />
      </MemoryRouter>,
    )
    expect(screen.getByText('Nasi Lemak Ayam')).toBeInTheDocument()
    expect(screen.getByText('RM 7.50')).toBeInTheDocument()
  })

  it('calls onAdd with the item and note when Add to cart is clicked', async () => {
    useAuth.mockReturnValue({ user: { uid: 'u1' } })
    const onAdd = vi.fn()
    render(
      <MemoryRouter>
        <MenuItemCard item={item} onAdd={onAdd} />
      </MemoryRouter>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(onAdd).toHaveBeenCalledWith(item, '')
  })

  it('disables the button when the item is sold out', () => {
    render(
      <MemoryRouter>
        <MenuItemCard item={{ ...item, available: false }} onAdd={() => {}} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })
})