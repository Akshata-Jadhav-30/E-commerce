import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppProvider } from './context/productContext.jsx';
import {FilterContextProvider} from './context/filterContext.jsx'
import { CartProvider} from './context/cartContext.jsx';
import Cart from './components/Cart.jsx';

createRoot(document.getElementById('root')).render(
    <AppProvider>
        <FilterContextProvider>
    <CartProvider>
    <App />
  </CartProvider>

    </FilterContextProvider>
 </AppProvider>
)
