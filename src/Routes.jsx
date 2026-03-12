import React from 'react'
import { Route, Routes, } from 'react-router-dom'
import CliconApp from './Hero'
import Navbar from './Navbar'
import Mahsulot from './Product'


const Routerlar = () => {



    return (
        <>
<Navbar/>
        
                <Routes>
                <Route path='/' element={<CliconApp />} />
                  <Route path='/Mahsulot/:id' element={<Mahsulot/>}/>
                </Routes>
            



        </>
    )
}

export default Routerlar