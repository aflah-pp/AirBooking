import { useSearchParams } from 'react-router-dom'
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa'

function PaymentStatus() {
  const [params] = useSearchParams()
  const status = params.get('status')
  const orderId = params.get('order_id')
  const ok = status === 'success'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-10">
      <div className="bg-white/70 border border-gray-900 backdrop-blur-md shadow-2xl rounded-2xl p-8 sm:p-10 text-center w-full max-w-md">
        {ok ? (
          <>
            <FaCheckCircle className="text-green-600 text-6xl mb-4 mx-auto animate-pulse" />
            <h2 className="text-2xl sm:text-3xl font-bold text-black">
              Payment Successful
            </h2>
            <p className="text-sm text-black mt-2 mb-6">
              Order ID: <span className="font-semibold">{orderId}</span>
            </p>
          </>
        ) : (
          <>
            <FaTimesCircle className="text-red-500 text-6xl mb-4 mx-auto animate-bounce" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#7a2525]">
              Payment Failed
            </h2>
            <p className="text-sm text-black mt-2 mb-6">
              Order ID: <span className="font-semibold">{orderId}</span>
            </p>
          </>
        )}

        <a
          href="/"
          className="block mt-4 bg-gray-700 hover:bg-gray-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md text-sm"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  )
}

export default PaymentStatus
