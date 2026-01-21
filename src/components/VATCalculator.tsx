'use client'

import { useState } from 'react'
import { calculateVAT, calculateVATAmount } from '@/lib/vat-calculator'

export default function VATCalculator() {
  const [amount, setAmount] = useState<string>('')
  const [vatRate, setVatRate] = useState<string>('7')
  const [result, setResult] = useState<{ total: number; vat: number } | null>(null)

  const handleCalculate = () => {
    const numAmount = parseFloat(amount)
    const numVatRate = parseFloat(vatRate) / 100

    if (isNaN(numAmount) || isNaN(numVatRate)) {
      return
    }

    const total = calculateVAT(numAmount, numVatRate)
    const vat = calculateVATAmount(numAmount, numVatRate)

    setResult({ total, vat })
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md" data-testid="vat-calculator">
      <h2 className="text-2xl font-bold mb-4">VAT Calculator</h2>

      <div className="mb-4">
        <label htmlFor="amount" className="block text-sm font-medium mb-1">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-3 py-2 border rounded-md"
          data-testid="amount-input"
          placeholder="Enter amount"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="vatRate" className="block text-sm font-medium mb-1">
          VAT Rate (%)
        </label>
        <input
          id="vatRate"
          type="number"
          value={vatRate}
          onChange={(e) => setVatRate(e.target.value)}
          className="w-full px-3 py-2 border rounded-md"
          data-testid="vat-rate-input"
          placeholder="Enter VAT rate"
        />
      </div>

      <button
        onClick={handleCalculate}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        data-testid="calculate-button"
      >
        Calculate
      </button>

      {result && (
        <div className="mt-4 p-4 bg-gray-100 rounded-md" data-testid="result">
          <p className="text-lg">VAT Amount: {result.vat.toFixed(2)}</p>
          <p className="text-lg font-bold">Total: {result.total.toFixed(2)}</p>
        </div>
      )}
    </div>
  )
}
