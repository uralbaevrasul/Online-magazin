import React from 'react'
import { Route, Routes, } from 'react-router-dom'
import CliconApp from './Hero'
import Navbar from './Navbar'
import Mahsulot from './Product'
import CartPage from './Korzina'
import PayPage from './Paypage'


const Routerlar = () => {



    return (
        <>
<Navbar/>
        
                <Routes>
                <Route path='/' element={<CliconApp />} />
                  <Route path='/Mahsulot/:id' element={<Mahsulot/>}/>
                  <Route path='/Savat' element={<CartPage/>}/>
                  <Route path='/Pay' element={<PayPage/>}/>
                </Routes>
            



        </>
    )
}

export default Routerlar