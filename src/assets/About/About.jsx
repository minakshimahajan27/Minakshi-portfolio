// import React from 'react'
// import './About.css'
// export default function About() {
//   return (
//     <>
//       <div className='container'>
//         <div className='img_border_1'>
//           <div className='img_border1'>
//             <img className="img" src="/image/minakshi (1).png" alt="Minakshi Image" />
//           </div>
//         </div>
//         <div className='cont1'>
//           <div className='about'>
//  <h1>About <span>Me</span></h1>
//             <h3>Web developer!</h3>
//           </div>
//           <p>We work with modern tools and technologies that are industry standards. For frontend development, we use HTML5, CSS3, JavaScript, and popular frameworks like React or Vue.js to build dynamic and engaging user interfaces. On the backend, we’re experienced with platforms such as Node.js, PHP, Python, and databases like MySQL and MongoDB.
//             <br /><br />
//             But what truly sets us apart is our commitment to quality and user-centric design. Every project we work on is optimized for performance, accessibility, and scalability.</p>
        
//         </div>
//       </div>
//     </>
//   )
// }
import React from 'react'
import './About.css'

export default function About() {
  return (
    <section className='about-section'>
      <div className='container'>
        {/* Image Border Wrapper - Ye mobile/tablet pe hide hoga */}
        <div className='img_border_1'>
          <div className='img_border1'>
            <img className="img" src="/image/minakshi (1).png" alt="Minakshi Image" />
          </div>
        </div>

        {/* Text Content Area */}
        <div className='cont1'>
          <div className='about'>
            <h1>About <span>Me</span></h1>
            <h3>Web developer!</h3>
          </div>
          <p>
            We work with modern tools and technologies that are industry standards. 
            For frontend development, we use HTML5, CSS3, JavaScript, and popular 
            frameworks like React or Vue.js to build dynamic and engaging user interfaces. 
            On the backend, we’re experienced with platforms such as Node.js, PHP, 
            Python, and databases like MySQL and MongoDB.
            <br /><br />
            But what truly sets us apart is our commitment to quality and user-centric 
            design. Every project we work on is optimized for performance, 
            accessibility, and scalability.
          </p>
        </div>
      </div>
    </section>
  )
}