import { useVendors } from '../hooks/useVendors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function HomePage() {
  const online = useOnlineStatus()
  const { vendors, loading, error, reload } = useVendors()

  if (loading) return <Loading />
  if (!online && vendors.length === 0) {
    return <p className="muted">Connect once to download the menus.</p>
  }
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <section>
      <h2 className="section-title">Choose a vendor</h2>
      <div className="vendor-grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  )
}