import StockDashboard from './components/StockDashboard'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Stock Price Dashboard
        </h1>
        <StockDashboard />
      </div>
    </div>
  )
}

export default App
