# Stock Price Dashboard

A modern, responsive stock price dashboard built with React, TypeScript, and Tailwind CSS. This application fetches real-time stock data and displays it in an interactive table format.

## Features

### Core Requirements ✅
- **Stock Data Display**: Fetches and displays stock data in a responsive table
- **Data Fields**: Symbol, Price, Change, Change %, Volume
- **Styling**: Modern UI with Tailwind CSS and responsive design
- **Deployment Ready**: Configured for easy deployment to Vercel/Netlify

### Optional Features ✅
- **Loading State**: Beautiful loading spinner while fetching data
- **Error Handling**: Graceful error handling with retry functionality
- **Search Functionality**: Real-time search through stock symbols
- **Sorting**: Click column headers to sort by any field
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Mock Data Fallback**: Uses mock data when API is unavailable

## Technologies Used

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Alpha Vantage API** for stock data (with fallback to mock data)

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd stock-price-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## API Configuration

The app uses the Alpha Vantage API for real-time stock data. To use real data:

1. Get a free API key from [Alpha Vantage](https://www.alphavantage.co/)
2. Replace the `apiKey` variable in `src/components/StockDashboard.tsx` with your actual API key

```typescript
const apiKey = 'your-api-key-here' // Replace with your actual API key
```

**Note**: The free tier has rate limits, so the app includes mock data fallback for demonstration purposes.

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

### GitHub Pages
1. Add `"homepage": "https://yourusername.github.io/your-repo-name"` to package.json
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add deploy script: `"deploy": "gh-pages -d dist"`
4. Build and deploy: `npm run build && npm run deploy`

## Project Structure

```
src/
├── components/
│   ├── StockDashboard.tsx    # Main dashboard component
│   ├── StockTable.tsx        # Table component with search/sort
│   ├── LoadingSpinner.tsx    # Loading state component
│   └── ErrorMessage.tsx      # Error handling component
├── types/
│   └── stock.ts             # TypeScript interfaces
├── App.tsx                  # Root component
├── main.tsx                 # Entry point
└── index.css               # Global styles with Tailwind
```

## Features in Detail

### Stock Table
- **Responsive Design**: Adapts to different screen sizes
- **Interactive Sorting**: Click any column header to sort
- **Real-time Search**: Filter stocks by symbol
- **Color-coded Changes**: Green for positive, red for negative changes
- **Formatted Numbers**: Proper number formatting for prices and volumes

### Error Handling
- **Graceful Degradation**: Falls back to mock data if API fails
- **User-friendly Messages**: Clear error messages with retry options
- **Network Resilience**: Handles network issues gracefully

### Performance
- **Fast Loading**: Optimized with Vite for quick development and builds
- **Efficient Rendering**: React 18 with proper component optimization
- **Minimal Bundle**: Tree-shaking and code splitting

## Customization

### Adding More Stocks
Edit the `stockSymbols` array in `StockDashboard.tsx`:

```typescript
const stockSymbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX', 'YOUR_STOCK']
```

### Styling
The app uses Tailwind CSS. You can customize colors, spacing, and other design elements by modifying the Tailwind classes or extending the configuration in `tailwind.config.js`.

### API Integration
The app is designed to work with any stock API. You can easily modify the `fetchStockData` function to use different APIs like:
- Finnhub
- Yahoo Finance API
- IEX Cloud
- Polygon.io

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
