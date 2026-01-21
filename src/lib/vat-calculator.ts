export function calculateVAT(amount: number, vatRate: number = 0.07): number {
  if (amount < 0) {
    throw new Error('Amount must be non-negative')
  }
  if (vatRate < 0) {
    throw new Error('VAT rate must be non-negative')
  }
  return amount * (1 + vatRate)
}

export function calculateVATExclusive(amount: number, vatRate: number = 0.07): number {
  if (amount < 0) {
    throw new Error('Amount must be non-negative')
  }
  if (vatRate < 0) {
    throw new Error('VAT rate must be non-negative')
  }
  return amount / (1 + vatRate)
}

export function calculateVATAmount(amount: number, vatRate: number = 0.07): number {
  if (amount < 0) {
    throw new Error('Amount must be non-negative')
  }
  if (vatRate < 0) {
    throw new Error('VAT rate must be non-negative')
  }
  return amount * vatRate
}
