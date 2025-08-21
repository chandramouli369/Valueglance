import { useState, useEffect } from 'react'
import StockTable from './StockTable'
import StockChart from './StockChart'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { StockData } from '../types/stock'

const StockDashboard: React.FC = () => {
  const [stocks, setStocks] = useState<StockData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Sample stock symbols - in a real app, you might want to make this configurable
  const stockSymbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX']

  useEffect(() => {
    fetchStockData()
  }, [])

  const fetchStockData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Using Alpha Vantage API (free tier)
      // Note: You'll need to get a free API key from https://www.alphavantage.co/
      const apiKey = 'demo' // Replace with your actual API key
      const promises = stockSymbols.map(async (symbol) => {
        const response = await fetch(
          `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`
        )
        const data = await response.json()
        
        if (data['Global Quote']) {
          const quote = data['Global Quote']
          return {
            symbol: quote['01. symbol'],
            price: parseFloat(quote['05. price']),
            change: parseFloat(quote['09. change']),
            changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
            volume: parseInt(quote['06. volume']),
            previousClose: parseFloat(quote['08. previous close'])
          }
        } else {
          // Fallback to mock data if API fails or rate limited
          return generateMockData(symbol)
        }
      })

      const stockData = await Promise.all(promises)
      setStocks(stockData)
    } catch (err) {
      console.error('Error fetching stock data:', err)
      setError('Failed to fetch stock data. Please try again later.')
      // Fallback to mock data
      const mockData = stockSymbols.map(symbol => generateMockData(symbol))
      setStocks(mockData)
    } finally {
      setLoading(false)
    }
  }

  const generateMockData = (symbol: string): StockData => {
    const basePrice = Math.random() * 1000 + 50
    const change = (Math.random() - 0.5) * 20
    const changePercent = (change / basePrice) * 100
    
    return {
      symbol,
      price: basePrice,
      change,
      changePercent,
      volume: Math.floor(Math.random() * 10000000) + 1000000,
      previousClose: basePrice - change
    }
  }

  const handleRefresh = () => {
    fetchStockData()
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRefresh} />
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-700">
          Stock Prices
        </h2>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Refresh</span>
        </button>
      </div>
      
      {/* Chart Section */}
      <StockChart stocks={stocks} />
      
      {/* Table Section */}
      <StockTable stocks={stocks} />
      
      <div className="text-sm text-gray-500 text-center">
        <p>Data provided by Alpha Vantage API</p>
        <p className="mt-1">
          Note: This demo uses mock data. For real-time data, please get a free API key from{' '}
          <a 
            href="https://www.alphavantage.co/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Alpha Vantage
          </a>
        </p>
      </div>
    </div>
  )
}

export default StockDashboard
