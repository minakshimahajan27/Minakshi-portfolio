// import React from 'react'
// import "./Education.css"
// export default function Education() {
//   return (
//     <>
//        <div className='education1'>
//         <h1>Education</h1>
//        </div>

//        <div className='education2'>
//        <div>
//        <div className='box1'>
//        <h3>2017</h3>  
//         <div className='item1'>
//           <h3>SSC</h3>
//           <div className='h6'>
//           <h6>School - Abhinav Bal Vidya Mandir Bambhada</h6>
//           <h6>Percentage - 84.33%</h6>
//           </div>
//         </div>
//         </div>

//         <div className='box3'>
//        <h3>2022</h3>  
//         <div className='item1'>
//           <h3>B.SC(CS)</h3>
//           <div className='h6'>
//           <h6>Seva Sadan Burhanpur</h6>
//           <h6>Percentage - 75.33%</h6>
//           </div>
//         </div>
//         </div>
//         </div>
//         <div className='line'>
//           <div className='dot'></div>
//           <div className='dot'></div>
//           <div className='dot'></div>
//           <div className='dot'></div>
//         </div>
//         <div>
//         <div className='box2'>
//        <h3 className='h3'>2019</h3>  
//         <div className='item2'>
//           <h3 className='h3'>HSC</h3>
//           <div className='h6'>
//           <h6>School - Abhinav Bal Vidya Mandir Bambhada</h6>
//           <h6>Percentage - 70.2%</h6>
//           </div>
//         </div>
//         </div>
//         <div className='box4'>
//        <h3 className='h3'>2025</h3>  
//         <div className='item2'>
//           <h3 className='h3'>MCA</h3>
//           <div className='h6'>
//           <h6>LNCT, Bhopal</h6>
//           <h6>Percentage - 84.33%</h6>
//           </div>
//         </div>
//         </div>
//         </div>
//        </div>
//     </>
//   )
// }
import React from 'react'
import "./Education.css"

export default function Education() {
  return (
    <section className='education-section'>
      <div className='education-header'>
        <h1>Education</h1>
      </div>

      <div className='timeline-container'>
        {/* Yeh line Desktop pe center aur Mobile pe left rahegi */}
        <div className='timeline-line'>
          <div className='timeline-dot'></div>
          <div className='timeline-dot'></div>
          <div className='timeline-dot'></div>
          <div className='timeline-dot'></div>
        </div>

        <div className='timeline-items'>
          {/* Item 1: 2017 - SSC */}
          <div className='timeline-item left'>
            <div className='item-content'>
              <h3 className='year'>2017</h3>
              <div className='card'>
                <h3>SSC</h3>
                <p>School - Abhinav Bal Vidya Mandir Bambhada</p>
                <p>Percentage - 84.33%</p>
              </div>
            </div>
          </div>

          {/* Item 2: 2019 - HSC */}
          <div className='timeline-item right'>
            <div className='item-content'>
              <h3 className='year'>2019</h3>
              <div className='card'>
                <h3>HSC</h3>
                <p>School - Abhinav Bal Vidya Mandir Bambhada</p>
                <p>Percentage - 70.2%</p>
              </div>
            </div>
          </div>

          {/* Item 3: 2022 - B.SC */}
          <div className='timeline-item left'>
            <div className='item-content'>
              <h3 className='year'>2022</h3>
              <div className='card'>
                <h3>B.SC(CS)</h3>
                <p>Seva Sadan Burhanpur</p>
                <p>Percentage - 75.33%</p>
              </div>
            </div>
          </div>

          {/* Item 4: 2025 - MCA */}
          <div className='timeline-item right'>
            <div className='item-content'>
              <h3 className='year'>2025</h3>
              <div className='card'>
                <h3>MCA</h3>
                <p>LNCT, Bhopal</p>
                <p>CGPA - 8.27</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}