import React from 'react'
import Header from '../Components/Header'
import'../css/index.css'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'

export default function SharedLayout() {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
      
    </div>
  )
}
