import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeftIcon, Loader2Icon, XIcon } from 'lucide-react'
import DeliveryStep, { type DeliveryChoice } from '@/components/checkout/DeliveryStep'
import DetailsStep from '@/components/checkout/DetailsStep'
import OrderSuccess from '@/components/checkout/OrderSuccess'
import PaymentStep from '@/components/checkout/PaymentStep'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { normalisePhone, paymentLabel, validateDetails, validatePayment, type Details, type Errors, type Payment } from '@/lib/checkoutValidation'
import { getDeliveryDays } from '@/lib/delivery'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useCart, useCartSummary } from '@/store/cart'
import { useCheckout } from '@/store/checkout'
import { newOrderId, useOrders, type Order } from '@/store/orders'

const titles = ['Where to?', 'When should we come?', 'How would you like to pay?']
const PROCESSING_MS = 1800
const emptyPayment: Payment = { method: 'upi', upiId: '', wallet: '', cardNumber: '', cardName: '', expiry: '', cvv: '' }

export default function CheckoutSheet() {
  const { isOpen, close } = useCheckout()
  const openCart = useCart((s) => s.open)
  const clearCart = useCart((s) => s.clear)
  const placeOrder = useOrders((s) => s.place)
  const { lines, subtotal, delivery: deliveryFee, total } = useCartSummary()

  const [step, setStep] = useState(0)
  const [details, setDetails] = useState<Details>({ name: '', phone: '', address: '', area: '', pin: '' })
  const [delivery, setDelivery] = useState<DeliveryChoice>({ date: '', slotId: '', note: '' })
  const [payment, setPayment] = useState<Payment>(emptyPayment)
  const [errors, setErrors] = useState<Errors>({})
  const [processing, setProcessing] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const hasCustom = lines.some((l) => l.product.category === 'custom')
  const days = getDeliveryDays(hasCustom)
  // Fall back to the first open day if the chosen one is missing or no longer available.
  const day = days.find((d) => d.key === delivery.date && d.slots.length > 0) ?? days.find((d) => d.slots.length > 0)
  // A slot only counts for the day it was picked on, so the date can never change unnoticed.
  const slot = day?.key === delivery.date ? day.slots.find((s) => s.id === delivery.slotId) : undefined
  const choice: DeliveryChoice = { ...delivery, date: day?.key ?? '', slotId: slot?.id ?? '' }

  const goTo = (next: number) => {
    setErrors({})
    setStep(next)
    scrollRef.current?.scrollTo({ top: 0 })
  }

  const showErrors = (e: Errors) => {
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) document.getElementById(first)?.focus()
    return !!first
  }

  const clearErrorsFor = (patch: object) =>
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !(k in patch))))

  const updateDelivery = (patch: Partial<DeliveryChoice>) => {
    setDelivery((d) => ({ ...d, date: choice.date, slotId: d.date === choice.date ? d.slotId : '', ...patch }))
    setErrors({})
  }

  const back = () => {
    if (step > 0) return goTo(step - 1)
    close()
    openCart()
  }

  const pay = () => {
    if (!day || !slot) {
      goTo(1)
      setErrors({ slot: 'That time has just closed. Please pick another.' })
      return
    }
    const placed: Order = {
      id: newOrderId(),
      createdAt: new Date().toISOString(),
      customer: { ...details, name: details.name.trim(), phone: normalisePhone(details.phone) },
      delivery: { date: day.key, slot: slot.label, note: delivery.note.trim() },
      items: lines.map((l) => ({ productId: l.productId, name: l.product.name, variant: l.variant.label, eggless: l.eggless, qty: l.qty, total: l.total })),
      subtotal,
      deliveryFee,
      total,
      payment: { method: payment.method, label: paymentLabel(payment), status: 'paid' },
      status: 'new',
    }
    setProcessing(true)
    timer.current = setTimeout(() => {
      placeOrder(placed)
      setOrder(placed)
      setPayment(emptyPayment)
      setProcessing(false)
      clearCart()
    }, PROCESSING_MS)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (processing) return
    if (step === 0 && !showErrors(validateDetails(details))) goTo(1)
    if (step === 1) {
      if (slot) goTo(2)
      else setErrors({ slot: 'Please choose a time' })
    }
    if (step === 2 && !showErrors(validatePayment(payment))) pay()
  }

  const requestClose = () => {
    if (!processing) close()
  }

  // Reset after the closing animation, so the success screen doesn't flash back to step one.
  const afterOpenChange = (open: boolean) => {
    if (open || !order) return
    setOrder(null)
    setStep(0)
    setErrors({})
    setDelivery({ date: '', slotId: '', note: '' })
  }

  return (
    <Sheet open={isOpen} onOpenChange={(o) => !o && requestClose()} onOpenChangeComplete={afterOpenChange}>
      <SheetContent side="right" showCloseButton={false} className="gap-0 border-none bg-cream p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-lg">
        {order ? (
          <OrderSuccess order={order} onDone={close} />
        ) : (
          <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            <header className="px-6 pt-5 pb-5">
              <div className="-mx-2 flex items-center justify-between">
                <button type="button" onClick={back} disabled={processing} aria-label={step === 0 ? 'Back to cart' : 'Previous step'} className="grid size-11 place-items-center rounded-full hover:bg-rose-soft disabled:opacity-40">
                  <ArrowLeftIcon className="size-5" />
                </button>
                <p className="tabular text-sm text-muted-foreground">Step {step + 1} of {titles.length}</p>
                <button type="button" onClick={requestClose} disabled={processing} aria-label="Close checkout" className="grid size-11 place-items-center rounded-full hover:bg-rose-soft disabled:opacity-40">
                  <XIcon className="size-5" />
                </button>
              </div>
              <div aria-hidden className="mt-3 flex gap-1.5">
                {titles.map((t, i) => (
                  <span key={t} className="h-1 flex-1 overflow-hidden rounded-full bg-cream-deep">
                    <span className={cn('block h-full origin-left rounded-full bg-primary transition-transform duration-500 ease-soft', i > step && 'scale-x-0')} />
                  </span>
                ))}
              </div>
              <SheetTitle className="mt-6 font-display text-3xl font-medium">{titles[step]}</SheetTitle>
            </header>

            <div ref={scrollRef} data-lenis-prevent className="flex-1 overflow-x-hidden overflow-y-auto px-6 pt-1 pb-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.fieldset
                  key={step}
                  disabled={processing}
                  className="min-w-0"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step === 0 && <DetailsStep value={details} errors={errors} onChange={(p) => { setDetails((d) => ({ ...d, ...p })); clearErrorsFor(p) }} />}
                  {step === 1 && <DeliveryStep days={days} value={choice} errors={errors} hasCustom={hasCustom} onChange={(p) => { updateDelivery(p) }} />}
                  {step === 2 && <PaymentStep value={payment} errors={errors} onChange={(p) => { setPayment((v) => ({ ...v, ...p })); clearErrorsFor(p) }} />}
                </motion.fieldset>
              </AnimatePresence>
            </div>

            <footer className="border-t border-border bg-card px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Total, {deliveryFee ? `with ${formatPrice(deliveryFee)} delivery` : 'free delivery'}</span>
                <span className="tabular font-display text-2xl font-medium">{formatPrice(total)}</span>
              </div>
              <Button type="submit" disabled={processing} className="h-13 w-full rounded-full text-[0.95rem]">
                {processing ? <><Loader2Icon className="size-4 animate-spin" /> Confirming payment</> : step === 2 ? <>Pay <span className="tabular">{formatPrice(total)}</span></> : 'Continue'}
              </Button>
            </footer>
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}
