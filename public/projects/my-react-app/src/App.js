
import React from 'react'
import Navbar from './components/Navbar/Navbar'
import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import LoginSignup from './Pages/LoginSignup';
import ShopCategory from './Pages/ShopCategory';
import Shop from './Pages/Shop';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Footer from './components/Footer/Footer';


export default function App() {
 
  return (

    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Shop/>}/>
      <Route path='/mens' element={<ShopCategory banner='/image/mens banner.jpg' category="mens"/>}/>
      <Route path='/womens' element={<ShopCategory banner='/image/womens.banner.avif' category="womens"/>}/>
      <Route path='/kids' element={<ShopCategory banner='/image/kids banner.jpg' category="kids"/>}/>
      <Route path='/product' element={<Product/>}>
        <Route path=":productId" element={<Product/>}/>
      </Route>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/login' element={<LoginSignup/>}/>
      
      
    </Routes>
    <Footer/>
   
   </BrowserRouter>
    
    </>
  )
 
}


























