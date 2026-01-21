import VATCalculator from '@/components/VATCalculator'

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div>
        <h1 className="text-4xl font-bold mb-8 text-center">VAT Calculator</h1>
        <VATCalculator />
      </div>
    </main>
  )
}
