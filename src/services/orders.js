import {
  collection,
  doc,
  writeBatch,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

function newestFirst(items) {
  return [...items].sort((a, b) => {
    const aTime = a.createdAt?.toMillis?.() ?? Date.now()
    const bTime = b.createdAt?.toMillis?.() ?? Date.now()
    return bTime - aTime
  })
}

export function placeOrders(user, cart, details = {}) {
  const batch = writeBatch(db)
  const grouped = new Map()

  for (const line of cart) {
    const item = line.item ?? line
    const vendorId = item.vendorId || 'default'
    if (!grouped.has(vendorId)) grouped.set(vendorId, [])
    grouped.get(vendorId).push({
      ...item,
      qty: Number(line.qty ?? item.qty ?? 1),
      note: line.note ?? item.note ?? '',
    })
  }

  for (const [vendorId, items] of grouped.entries()) {
    const orderRef = doc(collection(db, 'orders'))
    const total = items.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
      0,
    )
    batch.set(orderRef, {
      studentUid: user.uid,
      studentName: details.name || user.displayName || '',
      mahallah: details.mahallah || '',
      vendorId,
      vendorOwnerUid: items[0]?.vendorOwnerUid ?? null,
      vendorName: items[0]?.vendorName || vendorId,
      pickupTime: details.pickupTime || '',
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price || 0),
        qty: Number(item.qty || 1),
        note: item.note || '',
      })),
      total,
      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }

  return batch.commit()
}

function subscribeWhere(field, value, onData, onError) {
  const q = query(collection(db, 'orders'), where(field, '==', value))
  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snap) => {
      const orders = newestFirst(
        snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          pending: d.metadata.hasPendingWrites,
        })),
      )
      onData(orders, snap.metadata.fromCache)
    },
    onError,
  )
}

export function subscribeMyOrders(userId, onData, onError) {
  return subscribeWhere('studentUid', userId, onData, onError)
}

export function subscribeToVendorOrders(ownerUid, onData, onError) {
  return subscribeWhere('vendorOwnerUid', ownerUid, onData, onError)
}

export function updateOrderStatus(orderId, status) {
  return updateDoc(doc(db, 'orders', orderId), { status })
}