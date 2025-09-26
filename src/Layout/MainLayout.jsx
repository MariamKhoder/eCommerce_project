import React from 'react'
import SharedLayout from './SharedLayout'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import Cart from '../pages/Cart'
import OrderPlaced from '../pages/OrderPlaced'
import'../css/index.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import ProductDetails from '../pages/ProductDetails'
import { AppContextProvider } from '../context/AppContext';


export default function MainLayout() {
  return (
    <div>
   <AppContextProvider> 
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<SharedLayout/>}>
              <Route index element={<Home/>} />
              <Route path='shop' element={<Shop/>}></Route> 
              <Route path='products/:id' element={<ProductDetails/>}></Route>
              <Route path='/cart'element={<Cart/>}></Route>
              
            </Route>
            <Route path='/cart/orders' element={<OrderPlaced/>}></Route>
          </Routes>
        </BrowserRouter>
      </AppContextProvider>
    </div>
  )
}
