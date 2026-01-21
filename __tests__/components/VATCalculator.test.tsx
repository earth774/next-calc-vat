import { render, screen, fireEvent } from '@testing-library/react'
import VATCalculator from '@/components/VATCalculator'

describe('VATCalculator Component', () => {
  it('should render the calculator with all inputs', () => {
    render(<VATCalculator />)

    expect(screen.getByLabelText(/amount/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/vat rate/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /calculate/i })).toBeInTheDocument()
  })

  it('should calculate VAT correctly when button is clicked', () => {
    render(<VATCalculator />)

    const amountInput = screen.getByTestId('amount-input')
    const calculateButton = screen.getByTestId('calculate-button')

    fireEvent.change(amountInput, { target: { value: '100' } })
    fireEvent.click(calculateButton)

    expect(screen.getByTestId('result')).toBeInTheDocument()
    expect(screen.getByText(/VAT Amount: 7.00/i)).toBeInTheDocument()
    expect(screen.getByText(/Total: 107.00/i)).toBeInTheDocument()
  })

  it('should calculate VAT with custom rate', () => {
    render(<VATCalculator />)

    const amountInput = screen.getByTestId('amount-input')
    const vatRateInput = screen.getByTestId('vat-rate-input')
    const calculateButton = screen.getByTestId('calculate-button')

    fireEvent.change(amountInput, { target: { value: '100' } })
    fireEvent.change(vatRateInput, { target: { value: '10' } })
    fireEvent.click(calculateButton)

    expect(screen.getByText(/VAT Amount: 10.00/i)).toBeInTheDocument()
    expect(screen.getByText(/Total: 110.00/i)).toBeInTheDocument()
  })

  it('should not show result when inputs are invalid', () => {
    render(<VATCalculator />)

    const calculateButton = screen.getByTestId('calculate-button')
    fireEvent.click(calculateButton)

    expect(screen.queryByTestId('result')).not.toBeInTheDocument()
  })

  it('should handle zero amount', () => {
    render(<VATCalculator />)

    const amountInput = screen.getByTestId('amount-input')
    const calculateButton = screen.getByTestId('calculate-button')

    fireEvent.change(amountInput, { target: { value: '0' } })
    fireEvent.click(calculateButton)

    expect(screen.getByText(/VAT Amount: 0.00/i)).toBeInTheDocument()
    expect(screen.getByText(/Total: 0.00/i)).toBeInTheDocument()
  })
})
