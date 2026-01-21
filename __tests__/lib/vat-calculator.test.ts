import { calculateVAT, calculateVATExclusive, calculateVATAmount } from '@/lib/vat-calculator'

describe('VAT Calculator', () => {
  describe('calculateVAT', () => {
    it('should calculate VAT-inclusive amount correctly', () => {
      expect(calculateVAT(100, 0.07)).toBe(107)
      expect(calculateVAT(1000, 0.07)).toBe(1070)
    })

    it('should use default VAT rate of 7% when not provided', () => {
      expect(calculateVAT(100)).toBe(107)
    })

    it('should throw error for negative amount', () => {
      expect(() => calculateVAT(-100)).toThrow('Amount must be non-negative')
    })

    it('should throw error for negative VAT rate', () => {
      expect(() => calculateVAT(100, -0.07)).toThrow('VAT rate must be non-negative')
    })

    it('should handle zero amount', () => {
      expect(calculateVAT(0)).toBe(0)
    })

    it('should handle zero VAT rate', () => {
      expect(calculateVAT(100, 0)).toBe(100)
    })
  })

  describe('calculateVATExclusive', () => {
    it('should calculate VAT-exclusive amount correctly', () => {
      expect(calculateVATExclusive(107, 0.07)).toBeCloseTo(100, 2)
      expect(calculateVATExclusive(1070, 0.07)).toBeCloseTo(1000, 2)
    })

    it('should use default VAT rate of 7% when not provided', () => {
      expect(calculateVATExclusive(107)).toBeCloseTo(100, 2)
    })

    it('should throw error for negative amount', () => {
      expect(() => calculateVATExclusive(-100)).toThrow('Amount must be non-negative')
    })

    it('should throw error for negative VAT rate', () => {
      expect(() => calculateVATExclusive(100, -0.07)).toThrow('VAT rate must be non-negative')
    })
  })

  describe('calculateVATAmount', () => {
    it('should calculate VAT amount correctly', () => {
      expect(calculateVATAmount(100, 0.07)).toBeCloseTo(7, 2)
      expect(calculateVATAmount(1000, 0.07)).toBeCloseTo(70, 2)
    })

    it('should use default VAT rate of 7% when not provided', () => {
      expect(calculateVATAmount(100)).toBeCloseTo(7, 2)
    })

    it('should throw error for negative amount', () => {
      expect(() => calculateVATAmount(-100)).toThrow('Amount must be non-negative')
    })

    it('should throw error for negative VAT rate', () => {
      expect(() => calculateVATAmount(100, -0.07)).toThrow('VAT rate must be non-negative')
    })
  })
})
