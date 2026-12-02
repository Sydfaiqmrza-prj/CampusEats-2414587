const MAX_NOTE_LENGTH = 120

export function formatItemNote(rawNote, isSignedIn = true) {
  if (!isSignedIn || typeof rawNote !== 'string') return ''
  return rawNote.trim().slice(0, MAX_NOTE_LENGTH)
}

export function addLineWithNote(cart, item, note = '', isSignedIn = true) {
  const cleanNote = formatItemNote(note, isSignedIn)
  const existing = cart.find((line) => line.item.id === item.id)
  if (existing) {
    return cart.map((line) =>
      line.item.id === item.id
        ? { ...line, qty: line.qty + 1, note: cleanNote || line.note }
        : line,
    )
  }
  return [...cart, { item, qty: 1, note: cleanNote }]
}