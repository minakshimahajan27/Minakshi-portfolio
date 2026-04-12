
// import React from 'react'
// import './Services.css'

// export default function Services() {
//   return (
//     <div className='services1'>
//         <h1>Services</h1>
//         {/* Row 1 */}
//         <div className='services2'>
//             <div className='ser_box'>
//                 <h3>UI Design</h3>
//                 <p>Our UI Design services are focused on creating visually appealing, intuitive, and user-friendly interfaces that provide an exceptional experience for your users.</p>
//             </div>
//             <div className='ser_box'>
//                 <h3>Frontend Development</h3>
//                 <p>We specialize in creating dynamic websites and applications using the latest technologies, such as HTML, CSS, JavaScript, and modern frameworks like React.</p>
//             </div>
//         </div>

//         {/* Row 2 */}
//         <div className='services2'>
//             <div className='ser_box'>
//                 <h3>Backend Development</h3>
//                 <p>Our Backend Development services focus on creating robust, scalable, and secure server-side solutions that power your website or application.</p>
//             </div>
//             <div className='ser_box'>
//                 <h3>Testing</h3>
//                 <p>Our Testing services ensure that your application or website is free of bugs, and delivers a seamless user experience.</p>
//             </div>
//         </div>
//     </div>
//   )
// }

import React from 'react';
import './Services.css';

export default function Services() {
  const servicesData = [
    {
      title: "UI/UX Design",
      desc: "Creating clean, modern, and user-centric designs that focus on usability and brand identity."
    },
    {
      title: "Frontend Development",
      desc: "Developing fast, responsive, and interactive websites using React.js and modern CSS frameworks."
    },
    {
      title: "Backend Development",
      desc: "Building secure and scalable server-side logic and database structures with Node.js and MongoDB."
    },
    {
      title: "API Integration",
      desc: "Connecting third-party services and creating custom REST APIs for seamless data flow."
    },
    {
      title: "Full Stack Solutions",
      desc: "Providing end-to-end web development services, handling both the client-side and server-side logic efficiently."
    },
    {
      title: "Web Optimization",
      desc: "Improving website performance, loading speeds, and SEO rankings to ensure a smooth user experience."
    }
  ];
  return (
    <div className="services-container">
      <h1 className="services-title">My <span>Services</span></h1>
      
      <div className="services-wrapper">
        {servicesData.map((service, index) => (
          <div className="service-new-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}