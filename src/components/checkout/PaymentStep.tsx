import { CreditCardIcon, SmartphoneIcon, WalletIcon } from 'lucide-react'
import Field from '@/components/checkout/Field'
import { digits, formatCardNumber, formatExpiry, type Errors, type Payment } from '@/lib/checkoutValidation'
import { cn } from '@/lib/utils'

const methods = [
  { id: 'upi', label: 'UPI', icon: SmartphoneIcon },
  { id: 'card', label: 'Card', icon: CreditCardIcon },
  { id: 'wallet', label: 'Wallet', icon: WalletIcon },
] as const

const wallets = ['Paytm', 'Amazon Pay', 'MobiKwik']

const demoValues: Record<Payment['method'], Partial<Payment>> = {
  upi: { upiId: 'demo@upi' },
  card: { cardNumber: '4111 1111 1111 1111', cardName: 'Demo Customer', expiry: '12/30', cvv: '123' },
  wallet: { wallet: wallets[0] },
}

type Props = { value: Payment; errors: Errors; onChange: (patch: Partial<Payment>) => void }

export default function PaymentStep({ value, errors, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-accent/40 py-2 pr-2 pl-4 text-sm">
        <p>This is a demo. No money is taken, so please don’t enter real card details.</p>
        <button type="button" onClick={() => onChange(demoValues[value.method])} className="h-11 shrink-0 rounded-full bg-card px-4 font-semibold transition-colors hover:bg-cream">
          Fill demo
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Payment method">
        {methods.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={value.method === id}
            onClick={() => onChange({ method: id })}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-2xl py-4 text-sm font-semibold ring-1 transition-colors ring-inset',
              value.method === id ? 'bg-primary text-primary-foreground ring-primary' : 'bg-card ring-border hover:ring-cocoa/30',
            )}
          >
            <Icon className="size-5" strokeWidth={1.6} />
            {label}
          </button>
        ))}
      </div>

      {value.method === 'upi' && (
        <Field id="upiId" label="UPI ID" placeholder="name@bank" autoCapitalize="none" autoComplete="off" spellCheck={false} value={value.upiId} error={errors.upiId} onValueChange={(upiId) => onChange({ upiId })} />
      )}

      {value.method === 'card' && (
        <div className="space-y-4">
          <div aria-hidden className="flex aspect-[1.7] max-w-80 flex-col justify-between rounded-3xl bg-gradient-to-br from-raspberry to-raspberry-deep p-6 text-primary-foreground shadow-lg">
            <span className="font-script text-3xl">C&amp;C</span>
            <span className="tabular text-lg tracking-widest">{value.cardNumber || '•••• •••• •••• ••••'}</span>
            <span className="flex justify-between gap-4 text-sm">
              <span className="truncate">{value.cardName || 'Name on card'}</span>
              <span className="tabular">{value.expiry || 'MM/YY'}</span>
            </span>
          </div>
          {/* Autofill stays off so browsers don't offer a real saved card in a demo. */}
          <Field id="cardNumber" label="Card number" inputMode="numeric" autoComplete="off" placeholder="4111 1111 1111 1111" value={value.cardNumber} error={errors.cardNumber} onValueChange={(v) => onChange({ cardNumber: formatCardNumber(v) })} />
          <Field id="cardName" label="Name on card" autoComplete="off" value={value.cardName} error={errors.cardName} onValueChange={(cardName) => onChange({ cardName })} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="expiry" label="Expiry" inputMode="numeric" autoComplete="off" placeholder="MM/YY" value={value.expiry} error={errors.expiry} onValueChange={(v) => onChange({ expiry: formatExpiry(v) })} />
            <Field id="cvv" label="CVV" type="password" inputMode="numeric" autoComplete="off" placeholder="123" value={value.cvv} error={errors.cvv} onValueChange={(v) => onChange({ cvv: digits(v).slice(0, 3) })} />
          </div>
        </div>
      )}

      {value.method === 'wallet' && (
        <div>
          <div className="space-y-2" role="group" aria-label="Wallet">
            {wallets.map((w) => (
              <button
                key={w}
                type="button"
                aria-pressed={value.wallet === w}
                onClick={() => onChange({ wallet: w })}
                className={cn(
                  'flex h-13 w-full items-center justify-between rounded-2xl bg-card px-4 text-sm font-semibold ring-inset',
                  value.wallet === w ? 'ring-2 ring-primary' : 'ring-1 ring-border hover:ring-cocoa/30',
                )}
              >
                {w}
                <span className={cn('size-5 rounded-full border-2', value.wallet === w ? 'border-[6px] border-primary' : 'border-input')} />
              </button>
            ))}
          </div>
          {errors.wallet && <p role="alert" className="mt-2 text-xs font-medium text-destructive">{errors.wallet}</p>}
        </div>
      )}
    </div>
  )
}
