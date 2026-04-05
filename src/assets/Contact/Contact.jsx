// import React from 'react'
// import './Contact.css'
// export default function Contact() {
//   return (
// <section className="contact" id="contact">
//       <h1>Contact <span>Me</span></h1>
//       <div className='Main_box'>
//         <div className="input-box">
//           <input type="text" placeholder="Full Name" name="fullName" />
//           <input type="email" placeholder="Email Address" name="email" />
//           <input type="tel" placeholder="Mobile Number" name="phone" />
//           <input type="text" placeholder="Email Subject" name="subject" />
//         </div>
//         <div>
//         <textarea placeholder="Your Message" rows="6" name="message"></textarea>
//         <button type="submit" className="btn">Send Message</button>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from 'react'
import './Contact.css'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h1>Contact <span>Me</span></h1>
      <form className='Main_box'>
        <div className="input-box">
          <input type="text" placeholder="First Name" name="firstName" required />
          <input type="text" placeholder="Last Name" name="lastname" required />
          <input type="tel" placeholder="Mobile Number" name="phone" />
          <input type="email" placeholder="Email " name="email" />
        </div>
        <div className="message-box">
          <textarea placeholder="Your Message" rows="6" name="message" required></textarea>
          <button type="submit" className="btn">Send Message</button>
        </div>
      </form>
    </section>
  );
}