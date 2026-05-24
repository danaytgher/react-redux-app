import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Home } from './Pages/Home'
import { Cart } from './Pages/Cart'
import { Header } from './Conpomponents/Header/Header'

export const App = () => {
  return (
    <div className=''>
      
      <Header/>
      <Routes>
        <Route exact path='/' element={<Home/>}/>
         <Route exact path='/cart' element={<Cart/>}/>
        
      </Routes>

    
    </div>
  )
}
