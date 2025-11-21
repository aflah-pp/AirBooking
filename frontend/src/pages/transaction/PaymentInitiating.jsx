import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  FaCreditCard,
  FaLock,
  FaPercentage,
  FaCalendarAlt,
  FaShieldAlt,
} from 'react-icons/fa'
import api from '../../services/axios'

function PaymentInitiating() {
  const [params] = useSearchParams()

  const order_id = params.get('order_id') || ''
  const rawAmount = params.get('amount')

  const initialAmount =
    rawAmount && !isNaN(rawAmount) ? parseFloat(rawAmount) : 0

  const [amount, setAmount] = useState(initialAmount)
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [discountCode, setDiscountCode] = useState('')
  const [discountApplied, setDiscountApplied] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  const formatCardNumber = value => {
    let digits = value.replace(/\D/g, '')
    if (!digits.startsWith('453')) digits = '453' + digits.slice(3)
    digits = digits.slice(0, 16)
    return digits.replace(/(.{4})/g, '$1-').replace(/-$/, '')
  }

  const handleCardNumberChange = e =>
    setCardNumber(formatCardNumber(e.target.value))

  const handleExpiryChange = e => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4)
    if (val.length >= 3) val = val.slice(0, 2) + '/' + val.slice(2)
    setExpiry(val)
  }

  const handleCvvChange = e =>
    setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))

  const applyDiscount = () => {
    if (discountApplied) return setError('Discount already applied.')

    if (discountCode.trim().toUpperCase() === 'NEXUS777') {
      setAmount(prev => {
        const discounted = prev - 1000
        return discounted > 0 ? discounted : 0
      })
      setDiscountApplied(true)
      setError('')
    } else {
      setError('Invalid discount code.')
    }
  }

  const handlePayNow = () => {
    const raw = cardNumber.replace(/-/g, '')

    if (!/^453\d{13}$/.test(raw))
      return setError('Card number must be 16 digits and start with 453.')

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry))
      return setError('Expiry must be in MM/YY format.')

    if (!/^\d{3,4}$/.test(cvv)) return setError('CVV must be 3 or 4 digits.')

    setIsProcessing(true)
    setError('')

    api
      .post('transaction/payment-status/', {
        order_id,
        status: 'success',
      })
      .then(res => {
        if (res.data.redirect_url) {
          window.location.href = res.data.redirect_url
        }
      })
      .catch(() => setError('Failed to process payment.'))
      .finally(() => setIsProcessing(false))
  }

  const showVisaIcon = cardNumber.replace(/-/g, '').startsWith('453')

  return (
    <div className="min-h-screen   bg-gray-900 text-white flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-md bg-white rounded-2xl border  shadow-xl p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-[#343a2e]">
          Complete Payment
        </h2>

        <div className="bg-gray-700 text-white rounded-xl px-5 py-4 mb-6 shadow">
          <p className="text-xs sm:text-sm">
            Order ID: <strong>{order_id}</strong>
          </p>
          <p className="text-lg sm:text-xl font-semibold mt-2">
            Amount: ₹{amount.toFixed(2)}
          </p>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <FaCreditCard className="absolute left-3 top-3 text-black text-base" />
            {showVisaIcon && (
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
                className="absolute right-3 top-2 w-8 h-5"
              />
            )}
            <input
              type="text"
              placeholder="Card Number (starts with 453)"
              value={cardNumber}
              maxLength={19}
              onChange={handleCardNumberChange}
              className="w-full bg-gray-50 px-10 py-2.5 text-black rounded-lg border border-black outline-none text-sm sm:text-base focus:ring-2 focus:ring-offset-white"
            />
          </div>

          <div className="flex gap-3">
            <div className="relative w-1/2">
              <FaCalendarAlt className="absolute left-3 top-3 text-black text-base" />
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                maxLength={5}
                onChange={handleExpiryChange}
                className="w-full bg-gray-50 px-10 py-2.5 rounded-lg border text-black border-black outline-none text-sm focus:ring-2 focus:ring-offset-white"
              />
            </div>

            <div className="relative w-1/2">
              <FaShieldAlt className="absolute left-3 top-3 text-black text-base" />
              <input
                type="text"
                placeholder="CVV"
                value={cvv}
                maxLength={4}
                onChange={handleCvvChange}
                className="w-full bg-gray-50  text-black px-10 py-2.5 rounded-lg border border-black outline-none text-sm focus:ring-2 focus:ring-offset-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <FaPercentage className="text-black text-sm" />
            <input
              type="text"
              placeholder="Discount Code"
              value={discountCode}
              disabled={discountApplied}
              onChange={e => setDiscountCode(e.target.value)}
              className="flex-1 bg-gray-50 px-4 py-2 rounded-lg border text-black border-black outline-none text-sm focus:ring-2 focus:ring-offset-white  disabled:opacity-60"
            />
            <button
              onClick={applyDiscount}
              disabled={discountApplied}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-400 disabled:opacity-60"
            >
              Apply
            </button>
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            onClick={handlePayNow}
            disabled={isProcessing}
            className="w-full bg-gray-700  py-3 text-white rounded-lg font-semibold text-base hover:bg-gray-400 disabled:opacity-50"
          >
            {isProcessing ? 'Processing...' : `Pay ₹${amount.toFixed(2)}`}
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[#574b39] mt-6 flex items-center justify-center gap-2">
          <FaLock /> Secured by{' '}
          <span className="font-semibold">AirBook Team</span>
        </p>
      </div>
    </div>
  )
}

export default PaymentInitiating
