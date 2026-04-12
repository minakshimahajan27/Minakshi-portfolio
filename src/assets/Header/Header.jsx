

import React from 'react'
import './Header.css'
import About from '../About/About'
import Education from '../Education/Education'
import Services from '../Services/Services'
import Contact from '../Contact/Contact'
import Experience from '../Experience'

export default function Header() {
  return (
    <>
      {/* --- Home Section --- */}
      <div className='container'>
        <div className='cont1'>
          <h1>Hi, I'm <span>Minakshi</span></h1>
          {/* Typing Animation Span */}
          <h4>I'm a <span className='span'>Web Developer</span></h4>
          <p>I build responsive and dynamic web applications using both frontend and backend technologies, focusing on performance and user experience. 
I enjoy turning ideas into real-world projects with clean and efficient code. 
Always eager to learn new technologies and improve my development skills.</p>
          
          <div className='fafa'>
            <div className='size'><i className="fa-brands fa-linkedin"></i></div>
            <div className='size'><i className="fa-brands fa-github"></i></div>
            <div className='size'><i className="fa-brands fa-instagram"></i></div>
            <div className='size'><i className="fa-brands fa-twitter"></i></div>
          </div>
          
          <div className='btn1'>
            <button>Hire</button>
            <button>Contact</button>
          </div>
        </div>

        {/* Home Image - Tablet/Mobile pe hide ho jayegi */}
        <div className='img_border_1 header-img-hide'>
          <div className='img_border1'>
            <img className="img" src="/image/minakshi (1).png" alt="Minakshi Image" />
          </div>
        </div>
      </div>

      <About/>
      <Education/>
      <Experience/>
      <Services/>
      <Contact/>         
    </>
  )
}