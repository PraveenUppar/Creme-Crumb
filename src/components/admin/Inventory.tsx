import { useState } from 'react'
import { MinusIcon, PlusIcon } from 'lucide-react'
import ProductEditor from '@/components/admin/ProductEditor'
import { Chips, Empty, PageHeader, Panel, SearchBox } from '@/components/admin/ui'
import BakeImage from '@/components/BakeImage'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { categories, type Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import { LOW_STOCK, useAllProducts, useCatalogue } from '@/store/catalogue'

type Filter = 'all' | 'low' | 'out' | 'hidden'
const tests: Record<Filter, (p: Product) => boolean> = {
  all: () => true,
  low: (p) => p.stock > 0 && p.stock <= LOW_STOCK,
  out: (p) => p.stock === 0,
  hidden: (p) => !!p.hidden,
}
const labels: Record<Filter, string> = { all: 'All', low: 'Running low', out: 'Sold out', hidden: 'Hidden' }

export default function Inventory() {
  const products = useAllProducts()
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Product | 'new' | null>(null)
  const q = query.trim().toLowerCase()
  const list = products.filter((p) => tests[filter](p) && p.name.toLowerCase().includes(q))

  return (
    <>
      <PageHeader title="Inventory">
        <Button className="h-11 rounded-full px-5" onClick={() => setEditing('new')}><PlusIcon /> Add a product</Button>
      </PageHeader>
      <div className="flex flex-col gap-3 md:flex-row-reverse md:items-center md:justify-between">
        <SearchBox value={query} onChange={setQuery} placeholder="Search products" />
        <Chips<Filter> label="Stock" options={(Object.keys(labels) as Filter[]).map((id) => ({ id, label: labels[id], count: products.filter(tests[id]).length }))} value={filter} onChange={setFilter} />
      </div>
      <Panel className="mt-4 py-2 md:py-3">
        {list.length === 0 ? <Empty>No products here.</Empty> : <ul>{list.map((p) => <Row key={p.id} product={p} onEdit={() => setEditing(p)} />)}</ul>}
      </Panel>
      <ProductEditor target={editing} onClose={() => setEditing(null)} />
    </>
  )
}

function Row({ product: p, onEdit }: { product: Product; onEdit: () => void }) {
  const patch = useCatalogue((s) => s.patch)
  const setStock = (stock: number) => patch(p.id, { stock: Math.min(999, Math.max(0, stock)) })
  const from = Math.min(...p.variants.map((v) => v.price))
  const low = p.stock <= LOW_STOCK

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border py-3.5 last:border-0">
      <button type="button" onClick={onEdit} aria-label={`Edit ${p.name}`} className="group flex min-w-0 basis-full items-center gap-4 text-left md:flex-1 md:basis-0">
        <BakeImage key={p.image} src={p.image} alt="" tint={p.tint} sizes="56px" className={cn('size-14 shrink-0 rounded-2xl', p.hidden && 'opacity-50')} />
        <span className="min-w-0">
          <span className="block truncate font-semibold group-hover:text-primary">{p.name}</span>
          <span className="tabular block text-sm text-muted-foreground">
            {categories.find((c) => c.id === p.category)?.name}, {p.variants.length > 1 && 'from '}{formatPrice(from)}
          </span>
          {low && <span className="block text-sm font-semibold text-primary">{p.stock === 0 ? 'Sold out' : 'Running low'}</span>}
        </span>
      </button>
      <div className="flex items-center rounded-full ring-1 ring-border">
        <button type="button" onClick={() => setStock(p.stock - 1)} disabled={p.stock === 0} aria-label={`One less ${p.name}`} className="grid size-11 place-items-center rounded-full hover:bg-rose-soft disabled:opacity-30">
          <MinusIcon className="size-4" />
        </button>
        <input
          aria-label={`${p.name} in stock`}
          inputMode="numeric"
          value={p.stock}
          onChange={(e) => setStock(Number(e.target.value.replace(/\D/g, '')))}
          onFocus={(e) => e.target.select()}
          className="tabular h-11 w-10 bg-transparent text-center text-base font-semibold outline-none focus:text-primary"
        />
        <button type="button" onClick={() => setStock(p.stock + 1)} aria-label={`One more ${p.name}`} className="grid size-11 place-items-center rounded-full hover:bg-rose-soft">
          <PlusIcon className="size-4" />
        </button>
      </div>
      <label className="ml-auto flex h-11 items-center gap-2 text-sm md:ml-2">
        <Switch checked={!p.hidden} onCheckedChange={(on) => patch(p.id, { hidden: !on })} aria-label={`Show ${p.name} in the shop`} />
        <span aria-hidden className="w-14 text-muted-foreground">{p.hidden ? 'Hidden' : 'In shop'}</span>
      </label>
    </li>
  )
}
