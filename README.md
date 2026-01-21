# VAT Calculator

โปรเจกต์ Next.js สำหรับคำนวณภาษีมูลค่าเพิ่ม (VAT) พัฒนาด้วย Test-Driven Development (TDD)

## 📋 ฟีเจอร์

- คำนวณ VAT แบบรวมภาษี (VAT-inclusive)
- คำนวณ VAT แบบแยกภาษี (VAT-exclusive)
- คำนวณจำนวน VAT ที่ต้องจ่าย
- กำหนดอัตรา VAT ได้เอง (default 7%)
- UI ที่ใช้งานง่ายด้วย Tailwind CSS

## 🚀 การติดตั้งและรันโปรเจกต์

```bash
# ติดตั้ง dependencies
npm install

# รัน development server
npm run dev

# Build สำหรับ production
npm run build

# รัน production server
npm start
```

## 🧪 การรัน Tests

```bash
# รัน tests ทั้งหมด
npm test

# รัน tests แบบ watch mode
npm run test:watch

# รัน tests พร้อม coverage report
npm run test:coverage
```

## 📚 ขั้นตอนการพัฒนาแบบ TDD (Test-Driven Development)

### หลักการ TDD: Red-Green-Refactor

1. **Red**: เขียน test ที่ fail ก่อน
2. **Green**: เขียนโค้ดให้น้อยที่สุดเพื่อให้ test ผ่าน
3. **Refactor**: ปรับปรุงโค้ดโดยให้ test ยังผ่านอยู่

---

### ขั้นตอนที่ 1: Setup โปรเจกต์และ Testing Environment

#### 1.1 สร้าง Next.js Project

```bash
npx create-next-app@latest next-calc-vat
cd next-calc-vat
```

#### 1.2 ติดตั้ง Testing Dependencies

```bash
npm install --save-dev \
  jest \
  @testing-library/react \
  @testing-library/jest-dom \
  jest-environment-jsdom \
  @types/jest
```

#### 1.3 สร้าง Jest Configuration

สร้างไฟล์ `jest.config.js`:

```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/**/__tests__/**',
  ],
  testMatch: [
    '**/__tests__/**/*.test.[jt]s?(x)',
  ],
}

module.exports = createJestConfig(customJestConfig)
```

#### 1.4 สร้าง Jest Setup File

สร้างไฟล์ `jest.setup.js`:

```javascript
import '@testing-library/jest-dom'
```

#### 1.5 สร้าง TypeScript Declaration File

สร้างไฟล์ `jest.d.ts`:

```typescript
import '@testing-library/jest-dom'
```

---

### ขั้นตอนที่ 2: เขียน Test สำหรับ Business Logic ก่อน (Bottom-Up)

**ทำไมต้องเริ่มจาก Business Logic?**
- เป็น pure functions ง่ายต่อการทดสอบ
- ไม่ต้องพึ่ง UI หรือ dependencies อื่นๆ
- เป็น foundation ของแอปพลิเคชัน

#### 2.1 เขียน Test แรกสำหรับ `calculateVAT` (Red Phase)

สร้างไฟล์ `__tests__/lib/vat-calculator.test.ts`:

```typescript
import { calculateVAT } from '@/lib/vat-calculator'

describe('calculateVAT', () => {
  it('should calculate VAT-inclusive amount correctly', () => {
    expect(calculateVAT(100, 0.07)).toBe(107)
  })
})
```

รัน test → **ควร fail** เพราะยังไม่มี function

#### 2.2 เขียน Implementation ที่น้อยที่สุด (Green Phase)

สร้างไฟล์ `src/lib/vat-calculator.ts`:

```typescript
export function calculateVAT(amount: number, vatRate: number): number {
  return amount * (1 + vatRate)
}
```

รัน test → **ควร pass** ✅

#### 2.3 เพิ่ม Test Cases อื่นๆ ทีละอัน

**Test Case 2: Default VAT Rate**

```typescript
it('should use default VAT rate of 7% when not provided', () => {
  expect(calculateVAT(100)).toBe(107)
})
```

Update function:

```typescript
export function calculateVAT(amount: number, vatRate: number = 0.07): number {
  return amount * (1 + vatRate)
}
```

**Test Case 3: Error Handling - Negative Amount**

```typescript
it('should throw error for negative amount', () => {
  expect(() => calculateVAT(-100)).toThrow('Amount must be non-negative')
})
```

Update function:

```typescript
export function calculateVAT(amount: number, vatRate: number = 0.07): number {
  if (amount < 0) {
    throw new Error('Amount must be non-negative')
  }
  return amount * (1 + vatRate)
}
```

**Test Case 4: Error Handling - Negative VAT Rate**

```typescript
it('should throw error for negative VAT rate', () => {
  expect(() => calculateVAT(100, -0.07)).toThrow('VAT rate must be non-negative')
})
```

Update function:

```typescript
export function calculateVAT(amount: number, vatRate: number = 0.07): number {
  if (amount < 0) {
    throw new Error('Amount must be non-negative')
  }
  if (vatRate < 0) {
    throw new Error('VAT rate must be non-negative')
  }
  return amount * (1 + vatRate)
}
```

**Test Case 5: Edge Cases**

```typescript
it('should handle zero amount', () => {
  expect(calculateVAT(0)).toBe(0)
})

it('should handle zero VAT rate', () => {
  expect(calculateVAT(100, 0)).toBe(100)
})
```

#### 2.4 ทำซ้ำกับฟังก์ชันอื่นๆ

ทำแบบเดียวกันกับ:
- `calculateVATAmount` - คำนวณจำนวน VAT
- `calculateVATExclusive` - คำนวณราคาไม่รวม VAT

---

### ขั้นตอนที่ 3: เขียน Test สำหรับ UI Component

เมื่อ Business Logic พร้อมแล้ว เริ่มทดสอบ UI Component

#### 3.1 เขียน Test สำหรับการ Render (Red Phase)

สร้างไฟล์ `__tests__/components/VATCalculator.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react'
import VATCalculator from '@/components/VATCalculator'

describe('VATCalculator Component', () => {
  it('should render the calculator with all inputs', () => {
    render(<VATCalculator />)
    
    expect(screen.getByLabelText(/amount/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/vat rate/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /calculate/i })).toBeInTheDocument()
  })
})
```

รัน test → **ควร fail** เพราะยังไม่มี component

#### 3.2 เขียน Component ที่น้อยที่สุด (Green Phase)

สร้างไฟล์ `src/components/VATCalculator.tsx`:

```typescript
export default function VATCalculator() {
  return (
    <div>
      <label htmlFor="amount">Amount</label>
      <input id="amount" />
      
      <label htmlFor="vatRate">VAT Rate (%)</label>
      <input id="vatRate" />
      
      <button>Calculate</button>
    </div>
  )
}
```

รัน test → **ควร pass** ✅

#### 3.3 เพิ่ม Test Cases สำหรับ User Interaction

**Test Case 2: Calculate Functionality**

```typescript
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
```

Update component:

```typescript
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
    <div>
      <label htmlFor="amount">Amount</label>
      <input
        id="amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        data-testid="amount-input"
      />
      
      <label htmlFor="vatRate">VAT Rate (%)</label>
      <input
        id="vatRate"
        type="number"
        value={vatRate}
        onChange={(e) => setVatRate(e.target.value)}
        data-testid="vat-rate-input"
      />
      
      <button onClick={handleCalculate} data-testid="calculate-button">
        Calculate
      </button>

      {result && (
        <div data-testid="result">
          <p>VAT Amount: {result.vat.toFixed(2)}</p>
          <p>Total: {result.total.toFixed(2)}</p>
        </div>
      )}
    </div>
  )
}
```

**Test Case 3: Custom VAT Rate**

```typescript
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
```

**Test Case 4: Invalid Input Handling**

```typescript
it('should not show result when inputs are invalid', () => {
  render(<VATCalculator />)
  
  const calculateButton = screen.getByTestId('calculate-button')
  fireEvent.click(calculateButton)
  
  expect(screen.queryByTestId('result')).not.toBeInTheDocument()
})
```

**Test Case 5: Edge Cases**

```typescript
it('should handle zero amount', () => {
  render(<VATCalculator />)
  
  const amountInput = screen.getByTestId('amount-input')
  const calculateButton = screen.getByTestId('calculate-button')
  
  fireEvent.change(amountInput, { target: { value: '0' } })
  fireEvent.click(calculateButton)
  
  expect(screen.getByText(/VAT Amount: 0.00/i)).toBeInTheDocument()
  expect(screen.getByText(/Total: 0.00/i)).toBeInTheDocument()
})
```

---

### ขั้นตอนที่ 4: Refactor

เมื่อ test ผ่านทั้งหมดแล้ว ให้ refactor:

- ✅ แยก logic ที่ซับซ้อนออกเป็น functions ย่อย
- ✅ ปรับปรุงชื่อตัวแปร/ฟังก์ชันให้ชัดเจน
- ✅ ลด code duplication
- ✅ เพิ่ม comments ที่จำเป็น
- ✅ **ตรวจสอบว่า test ยังผ่านอยู่เสมอ**

---

## 📊 สรุปลำดับการทำ TDD

```
1. Setup Testing Environment
   ├─ ติดตั้ง dependencies
   ├─ สร้าง jest.config.js
   ├─ สร้าง jest.setup.js
   └─ สร้าง jest.d.ts
   ↓
2. Business Logic Tests (vat-calculator.ts)
   ├─ calculateVAT test → implementation
   ├─ calculateVATAmount test → implementation
   └─ calculateVATExclusive test → implementation
   ↓
3. Component Tests (VATCalculator.tsx)
   ├─ Render test → basic component
   ├─ User interaction test → add state/logic
   └─ Edge cases test → error handling
   ↓
4. Integration Tests (ถ้าจำเป็น)
   ↓
5. Refactor & Optimize
   └─ ปรับปรุงโค้ดโดยให้ test ยังผ่าน
```

---

## ✅ ข้อดีของการทำ TDD

1. **Test Coverage สูง** - ทุกฟีเจอร์มี test ครอบคลุม
2. **โค้ดมีโครงสร้างดี** - ถูกบังคับให้เขียนโค้ดที่ test ได้ง่าย
3. **ลด Bug** - จับ bug ได้ตั้งแต่เริ่มเขียน
4. **กล้า Refactor** - มี test คอยตรวจสอบความถูกต้อง
5. **Documentation** - test cases เป็นเอกสารที่ดีที่สุด
6. **Confidence** - กล้า deploy เพราะรู้ว่าโค้ดทำงานถูกต้อง

---

## 📝 Best Practices

### สำหรับ Business Logic Tests

- ✅ Test ทุก edge cases (0, negative, boundary values)
- ✅ Test error handling
- ✅ Test default parameters
- ✅ ใช้ descriptive test names

### สำหรับ Component Tests

- ✅ Test user interactions (click, type, submit)
- ✅ Test conditional rendering
- ✅ Test error states
- ✅ ใช้ `data-testid` สำหรับ elements ที่ต้อง test
- ✅ หลีกเลี่ยงการ test implementation details

### General Tips

- ✅ เขียน test ก่อนเขียนโค้ดเสมอ
- ✅ รัน test บ่อยๆ (ทุกครั้งที่เขียนโค้ด)
- ✅ Refactor เมื่อ test ผ่านแล้ว
- ✅ เก็บ test ให้อ่านง่ายและเข้าใจง่าย

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Testing**: Jest + React Testing Library
- **Test Environment**: jsdom

---

## 📄 License

ISC
