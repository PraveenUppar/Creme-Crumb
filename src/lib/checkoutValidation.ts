import type { PaymentMethod } from '@/store/orders'

export type Details = { name: string; phone: string; address: string; area: string; pin: string }
export type Payment = { method: PaymentMethod; upiId: string; wallet: string; cardNumber: string; cardName: string; expiry: string; cvv: string }
export type Errors = Record<string, string>

export const digits = (v: string) => v.replace(/\D/g, '')
export const formatCardNumber = (v: string) => digits(v).slice(0, 16).replace(/(.{4})(?=.)/g, '$1 ')
export const formatExpiry = (v: string) => {
  const d = digits(v).slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

/** Accepts 98765 43210, 098765 43210 and +91 98765 43210. */
export const normalisePhone = (v: string) => digits(v).replace(/^(91|0)(?=\d{10}$)/, '')

export function validateDetails(d: Details): Errors {
  const e: Errors = {}
  if (d.name.trim().length < 2) e.name = 'Please enter your name'
  if (!/^[6-9]\d{9}$/.test(normalisePhone(d.phone))) e.phone = 'Enter a 10-digit mobile number'
  if (d.address.trim().length < 5) e.address = 'Enter your flat, building and street'
  if (d.area.trim().length < 2) e.area = 'Enter your area'
  if (!/^560\d{3}$/.test(d.pin)) e.pin = 'Enter a Bengaluru PIN (560xxx)'
  return e
}

function passesLuhn(number: string) {
  const sum = [...number].reverse().reduce((acc, ch, i) => {
    const n = Number(ch) * (i % 2 ? 2 : 1)
    return acc + (n > 9 ? n - 9 : n)
  }, 0)
  return sum % 10 === 0
}

function expiryIsValid(v: string, now: Date) {
  const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v)
  return !!m && new Date(2000 + Number(m[2]), Number(m[1]), 1) > now
}

export function validatePayment(p: Payment, now = new Date()): Errors {
  const e: Errors = {}
  if (p.method === 'upi' && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(p.upiId.trim())) e.upiId = 'Enter a UPI ID like name@bank'
  if (p.method === 'wallet' && !p.wallet) e.wallet = 'Choose a wallet'
  if (p.method === 'card') {
    const n = digits(p.cardNumber)
    if (n.length !== 16 || !passesLuhn(n)) e.cardNumber = 'Check the card number'
    if (p.cardName.trim().length < 2) e.cardName = 'Enter the name on the card'
    if (!expiryIsValid(p.expiry, now)) e.expiry = 'Check the expiry'
    if (!/^\d{3}$/.test(p.cvv)) e.cvv = '3 digits'
  }
  return e
}

export function paymentLabel(p: Payment) {
  if (p.method === 'card') return `Card ending ${digits(p.cardNumber).slice(-4)}`
  if (p.method === 'wallet') return p.wallet
  return `UPI · ${p.upiId.trim()}`
}
