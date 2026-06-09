import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Product from './components/Product'
import ProductDetails from './components/ProductDetails'
import { BrowserRouter} from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/home' element={<Home />} />
        <Route path='/products' element={<Product />} />
        <Route path='/productdetails/:id' element={<ProductDetails />} />
      </Routes>
    </>
  )
}


export default App
