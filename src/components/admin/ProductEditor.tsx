import { useEffect, useState } from 'react'
import { ImagePlusIcon, PlusIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'
import Confirm from '@/components/admin/Confirm'
import BakeImage from '@/components/BakeImage'
import Field from '@/components/checkout/Field'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { categories, type Product, type Variant } from '@/data/products'
import { digits, type Errors } from '@/lib/checkoutValidation'
import { resizeImage } from '@/lib/resizeImage'
import { cn } from '@/lib/utils'
import { useCatalogue } from '@/store/catalogue'

const blank = (): Product => ({
  id: `added-${Date.now().toString(36)}`,
  name: '',
  category: 'cakes',
  description: '',
  image: '',
  variants: [{ id: 'v1', label: '', price: 0 }],
  tags: ['new'],
  rating: 5,
  reviews: 0,
  stock: 10,
  tint: 'from-rose to-cream-deep',
})

/** Keys are input ids, so the first problem can be focused. */
function validate(p: Product): Errors {
  const e: Errors = {}
  if (p.name.trim().length < 2) e['p-name'] = 'Give it a name'
  if (p.description.trim().length < 5) e['p-description'] = 'Add a short description'
  p.variants.forEach((v) => {
    if (!v.label.trim()) e[`p-label-${v.id}`] = 'Add a size'
    if (v.price <= 0) e[`p-price-${v.id}`] = 'Add a price'
  })
  return e
}

type Props = { target: Product | 'new' | null; onClose: () => void }

export default function ProductEditor({ target, onClose }: Props) {
  const { save, removeAdded, added } = useCatalogue()
  const [draft, setDraft] = useState<Product>(blank)
  const [tried, setTried] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!target) return
    setDraft(target === 'new' ? blank() : target)
    setTried(false)
  }, [target])

  // Shown after the first save attempt, and cleared live as each problem is fixed.
  const errors = tried ? validate(draft) : {}

  const change = (patch: Partial<Product>) => setDraft((d) => ({ ...d, ...patch }))
  const changeVariant = (id: string, patch: Partial<Variant>) => setDraft((d) => ({ ...d, variants: d.variants.map((v) => (v.id === id ? { ...v, ...patch } : v)) }))

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      change({ image: await resizeImage(file) })
    } catch {
      toast.error('That file couldn’t be read as a photo', { description: 'Try a JPG, PNG or WebP.' })
    }
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    const first = Object.keys(validate(draft))[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    const name = draft.name.trim()
    try {
      save({ ...draft, name, description: draft.description.trim() })
      toast.success(`${name} saved`)
      onClose()
    } catch {
      toast.error('This browser’s storage is full', { description: 'Remove a photo you added and try again.' })
    }
  }

  const eggless = draft.tags.includes('eggless-option')

  return (
    <Sheet open={!!target} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="gap-0 border-none bg-cream p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-lg">
        <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto p-6">
            <SheetTitle className="pr-10 text-3xl font-medium">{target === 'new' ? 'New product' : 'Edit product'}</SheetTitle>

            <label className="group relative block w-40 cursor-pointer rounded-3xl focus-within:ring-2 focus-within:ring-ring">
              <BakeImage key={draft.image} src={draft.image} alt="" tint={draft.tint} sizes="160px" className="aspect-[4/5] rounded-3xl" />
              <span className="absolute inset-x-2 bottom-2 flex h-10 items-center justify-center gap-2 rounded-2xl bg-cream/90 text-sm font-semibold group-hover:bg-cream">
                <ImagePlusIcon className="size-4" /> {draft.image ? 'Change photo' : 'Add photo'}
              </span>
              <input type="file" accept="image/*" onChange={upload} className="sr-only" />
            </label>

            <Field id="p-name" label="Name" value={draft.name} error={errors['p-name']} onValueChange={(name) => change({ name })} />
            <div>
              <label htmlFor="p-description" className="mb-1.5 block text-sm font-semibold">Description</label>
              <textarea
                id="p-description"
                rows={3}
                value={draft.description}
                aria-invalid={!!errors['p-description']}
                onChange={(e) => change({ description: e.target.value })}
                className={cn('w-full resize-none rounded-2xl bg-card p-4 text-base ring-1 ring-input outline-none ring-inset focus:ring-2 focus:ring-ring', errors['p-description'] && 'ring-destructive')}
              />
              {errors['p-description'] && <p className="mt-1 text-xs font-medium text-destructive">{errors['p-description']}</p>}
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Collection</legend>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={draft.category === c.id}
                    onClick={() => change({ category: c.id })}
                    className={cn('h-11 rounded-full px-4 text-sm font-semibold ring-1 ring-inset', draft.category === c.id ? 'bg-cocoa text-cream ring-cocoa' : 'bg-card ring-border hover:bg-rose-soft')}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Sizes and prices</legend>
              <div className="space-y-3">
                {draft.variants.map((v) => (
                  <div key={v.id} className="flex items-start gap-2">
                    <Field id={`p-label-${v.id}`} label="Size" placeholder="500 g" className="min-w-0 flex-1" value={v.label} error={errors[`p-label-${v.id}`]} onValueChange={(label) => changeVariant(v.id, { label })} />
                    <Field id={`p-price-${v.id}`} label="Price (₹)" inputMode="numeric" className="min-w-0 flex-1" value={v.price || ''} error={errors[`p-price-${v.id}`]} onValueChange={(price) => changeVariant(v.id, { price: Number(digits(price).slice(0, 6)) })} />
                    <button
                      type="button"
                      disabled={draft.variants.length === 1}
                      onClick={() => change({ variants: draft.variants.filter((x) => x.id !== v.id) })}
                      aria-label={`Remove size ${v.label}`}
                      className="mt-[1.65rem] grid size-12 shrink-0 place-items-center rounded-full hover:bg-rose-soft disabled:opacity-30"
                    >
                      <Trash2Icon className="size-4" />
                    </button>
                  </div>
                ))}
              </div>
              <Button type="button" variant="ghost" className="mt-2 h-11 rounded-full px-4 text-primary" onClick={() => change({ variants: [...draft.variants, { id: `v${Date.now().toString(36)}`, label: '', price: 0 }] })}>
                <PlusIcon /> Add a size
              </Button>
            </fieldset>

            <Field id="p-stock" label="In stock" inputMode="numeric" value={draft.stock} onValueChange={(v) => change({ stock: Number(digits(v).slice(0, 3)) })} />

            <label className="flex min-h-11 items-center justify-between gap-4 text-sm font-semibold">
              Offer an eggless version
              <Switch checked={eggless} onCheckedChange={(on) => change({ tags: on ? [...draft.tags, 'eggless-option'] : draft.tags.filter((t) => t !== 'eggless-option') })} />
            </label>
            <label className="flex min-h-11 items-center justify-between gap-4 text-sm font-semibold">
              Show in the shop
              <Switch checked={!draft.hidden} onCheckedChange={(on) => change({ hidden: !on })} />
            </label>

            {added.some((p) => p.id === draft.id) && (
              <Button type="button" variant="destructive" className="h-11 w-full rounded-full" onClick={() => setDeleting(true)}>Delete product</Button>
            )}
          </div>
          <div className="border-t border-border bg-card p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Button type="submit" className="h-12 w-full rounded-full text-[0.95rem]">{target === 'new' ? 'Add to shop' : 'Save changes'}</Button>
          </div>
        </form>
        <Confirm
          open={deleting}
          title={`Delete ${draft.name}?`}
          description="It leaves the shop and can’t be brought back. Past orders keep it."
          action="Delete product"
          onClose={() => setDeleting(false)}
          onConfirm={() => {
            removeAdded(draft.id)
            toast(`${draft.name} deleted`)
            onClose()
          }}
        />
      </SheetContent>
    </Sheet>
  )
}
