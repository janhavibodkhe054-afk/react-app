import { useState,useEffect } from 'react'
import './App.css'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/pages/Home'
import Menu from './components/pages/Menu'
import About from './components/pages/About'
import Contact from './components/pages/Contact'
import Footer from './components/Footer'
import Login from './components/pages/Login'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Buynowone from './components/Buynow/Buynowone'
import Buynowtwo from './components/Buynow/Buynowtwo'
import Buythree from './components/Buynow/Buythree'
import Buyfour from './components/Buynow/Buyfour'
import Buyfive from './components/Buynow/Buyfive'
import Buysix from './components/Buynow/Buysix'
import Viewgallery from './components/Buynow/Viewgallery'
import Buyseven from './components/Buynow/Buyseven'
import Buyeight from './components/Buynow/Buyeight'

function App() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    AOS.init({duration:1000});
  },[])

  return (
    <>
       <Navbar/>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/menu' element={<Menu/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/buynowone' element={<Buynowone/>}/>
        <Route path='/buynowtwo' element={<Buynowtwo/>}/>
        <Route path='/buythree' element={<Buythree/>}/>
        <Route path='/buyfour' element={<Buyfour/>}/>
        <Route path='/buyfive' element={<Buyfive/>}/>
        <Route path='/buysix' element={<Buysix/>}/>
        <Route path='/viewgallery' element={<Viewgallery/>}/>
        <Route path='/buyseven' element={<Buyseven/>}/>
        <Route path='/buyeight' element={<Buyeight/>}/>
       </Routes>
       <Footer/>
    </>
  )
}


export default App
