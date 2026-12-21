import Field from '@/components/checkout/Field'
import { digits, type Details, type Errors } from '@/lib/checkoutValidation'

type Props = { value: Details; errors: Errors; onChange: (patch: Partial<Details>) => void }

export default function DetailsStep({ value, errors, onChange }: Props) {
  return (
    <div className="space-y-4">
      <Field id="name" label="Full name" autoComplete="name" value={value.name} error={errors.name} onValueChange={(name) => onChange({ name })} />
      <Field id="phone" label="Mobile number" type="tel" autoComplete="tel" placeholder="98765 43210" value={value.phone} error={errors.phone} onValueChange={(phone) => onChange({ phone })} />
      <Field id="address" label="Flat, building and street" autoComplete="street-address" value={value.address} error={errors.address} onValueChange={(address) => onChange({ address })} />
      <div className="grid grid-cols-2 gap-3">
        <Field id="area" label="Area" autoComplete="address-level3" placeholder="Indiranagar" value={value.area} error={errors.area} onValueChange={(area) => onChange({ area })} />
        <Field id="pin" label="PIN code" inputMode="numeric" autoComplete="postal-code" placeholder="560038" value={value.pin} error={errors.pin} onValueChange={(pin) => onChange({ pin: digits(pin).slice(0, 6) })} />
      </div>
      <p className="text-sm text-muted-foreground">We deliver across Bengaluru.</p>
    </div>
  )
}
