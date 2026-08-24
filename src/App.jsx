import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import {useEffect, useState} from 'react'
import axios from 'axios'
import Footer from './components/Footer'


const App = () => {
  const [location, setLocation] = useState({
    country: "",
    state: ""
  })
  const [openDropdown, setOpenDropdown] = useState(false)


  const getLocation = async ()=>{
    navigator.geolocation.getCurrentPosition(async(pos) => {
      const {latitude, longitude} = pos.coords;

      try {
        const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`

        const location = await axios.get(url)
        console.log(location)
        const exactLocation = location.data.address
        setLocation(exactLocation)
        setOpenDropdown(false)
        // console.log(exactLocation)


      } catch (error) {
        console.log(error);
      }
    })
  }

  useEffect(()=>{
    getLocation()
  },[])

  return (
    <BrowserRouter>
      <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/products' element={<Products/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/cart' element={<Cart/>} />
      </Routes> 
      <Footer />  
    </BrowserRouter>
  )
}
export default App;
