// import React, { useState } from 'react';
// import './Navbar.css';
// import { Link } from 'react-router-dom';

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   const closeMenu = () => {
//     setIsMenuOpen(false);
//   };

//   return (
//     <div className='navbar-container'>
//       <div className='header'>
//         <div className='header1'>
//           <h2>Minakshi <span>Mahajan</span></h2>
//         </div>

//         {/* Hamburger icon */}
//         <div className="menu-icon" onClick={toggleMenu}>
//           <i className={`fa ${isMenuOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true"></i>
//         </div>
      

//       {/* Menu items that push content when open */}
//       <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
//         <Link to="/" onClick={closeMenu}>Home</Link>
//         <Link to="/about" onClick={closeMenu}>About</Link>
//         <Link to="/education" onClick={closeMenu}>Education</Link>
//         <Link to="/service" onClick={closeMenu}>Services</Link>
//         <Link to="/contact" onClick={closeMenu}>Contact</Link>
//       </div>
//     </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className='navbar-container'>
      <div className='header'>
        {/* Logo Section */}
        <div className='header1'>
          <h2>Minakshi <span>Mahajan</span></h2>
        </div>

        {/* Navigation links - Ab ye header ke andar hai */}
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/education" onClick={closeMenu}>Education</Link>
          <Link to="/service" onClick={closeMenu}>Services</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </div>

        {/* Hamburger icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          <i className={`fa ${isMenuOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true"></i>
        </div>
      </div>
    </nav>
  );
}