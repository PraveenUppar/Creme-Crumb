import { Link } from 'react-router-dom'
import { brand } from '@/lib/brand'

export default function AdminPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-muted p-6 text-center">
      <div className="space-y-3">
        <p className="font-script text-3xl text-primary">Owner's corner</p>
        <h1 className="text-4xl">{brand.name} Admin</h1>
        <p className="text-muted-foreground">Dashboard, orders, payments and inventory are coming next.</p>
        <Link to="/" className="inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline">
          ← Back to store
        </Link>
      </div>
    </main>
  )
}
