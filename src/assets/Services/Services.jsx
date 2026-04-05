// import React from 'react'
// import './Services.css'
// export default function Services() {
//   return (
//     <div className='services1'>
//         <h1>Services</h1>
//         <div className='services2'>
//             <div className='ser_box'>
//                 <h3>UI Design</h3>
//                 <p>Our UI Design services are focused on creating visually appealing, intuitive, and user-friendly interfaces that provide an exceptional experience for your users. </p>
//             </div>
//             <div className='ser_box'>
//                 <h3>Frontend Development</h3>
//                 <p>We specialize in creating dynamic websites and applications using the latest technologies, such as HTML, CSS, JavaScript, and modern frameworks like React, </p>
//             </div>
//         </div>

//         <div className='services2'>
//             <div className='ser_box'>
//                 <h3>Backend Development</h3>
//                 <p>Our Backend Development services focus on creating robust, scalable, and secure server-side solutions that power your website or application. We specialize in building APIs, server infrastructures using technologies like Node.js.</p>
//             </div>
//             <div className='ser_box'>
//                 <h3>Testing</h3>
//                 <p>Our Testing services ensure that your application or website is free of bugs, and delivers a seamless user experience. We provide comprehensive testing across multiple stages, and usability testing.</p>
//             </div>
//         </div>
//     </div>
//   )
// }
import React from 'react'
import './Services.css'

export default function Services() {
  return (
    <div className='services1'>
        <h1>Services</h1>
        {/* Row 1 */}
        <div className='services2'>
            <div className='ser_box'>
                <h3>UI Design</h3>
                <p>Our UI Design services are focused on creating visually appealing, intuitive, and user-friendly interfaces that provide an exceptional experience for your users.</p>
            </div>
            <div className='ser_box'>
                <h3>Frontend Development</h3>
                <p>We specialize in creating dynamic websites and applications using the latest technologies, such as HTML, CSS, JavaScript, and modern frameworks like React.</p>
            </div>
        </div>

        {/* Row 2 */}
        <div className='services2'>
            <div className='ser_box'>
                <h3>Backend Development</h3>
                <p>Our Backend Development services focus on creating robust, scalable, and secure server-side solutions that power your website or application.</p>
            </div>
            <div className='ser_box'>
                <h3>Testing</h3>
                <p>Our Testing services ensure that your application or website is free of bugs, and delivers a seamless user experience.</p>
            </div>
        </div>
    </div>
  )
}