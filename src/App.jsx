import React from 'react'
import {Routes,Route} from 'react-router'
import Navbar from './assets/Navbar/Navbar'
import Header from './assets/Header/Header'
import About from './assets/About/About'
import Services from './assets/Services/Services'
import Contact from './assets/Contact/Contact'
import Footer from './assets/Footer/Footer'
import Education from './assets/Education/Education'

  import Experience from './assets/Experience'
export default function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
      <Route path='/' element={ <Header/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/education' element={<Education/>}/>
         <Route path='/experience' element={<Experience/>}/>
        <Route path='/service' element={<Services/>}/>
        <Route path='/contact' element={<Contact/>}/>

      </Routes>
      <Footer/>
    </div>
  )
}
