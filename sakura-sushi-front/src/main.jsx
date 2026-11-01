import React from 'react'
import ReactDOM from 'react-dom/client'
import { HeroUIProvider } from '@heroui/react'
import { CartProvider } from './context/CartContext'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HeroUIProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </HeroUIProvider>
  </React.StrictMode>,
)