import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header/Header'

import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from './components/About'
import HomePage from './HomePage'
import Contact from './components/Contact'
import ErrorPage from './components/ErrorPage';
import SingleProduct from './components/SingleProduct';
import Products from './components/Products';
import Cart from './components/Cart';

function App() {
  return (
    <>
      <div>
      <BrowserRouter>
    <Header />
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
         <Route path='/SingleProduct/:id' element={<SingleProduct />} />
       
       <Route path='/Products' element={<Products />} />
         <Route path='/Cart' element={<Cart />} />
       <Route path='*' element={<ErrorPage/>} />
    </Routes>
    </BrowserRouter>
      </div>
    </>
  )
}

export default App
