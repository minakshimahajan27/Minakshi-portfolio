import React from 'react';
import './Experience.css';
import { SiMongodb, SiExpress, SiReact, SiNodedotjs, SiBootstrap } from 'react-icons/si';

export default function Experience() {
  return (
    <div className='exp-section'>
        
         <h1>Work <span>Experience</span></h1>
        
        {/* Row 1 */}
        <div className='exp-grid'>
            <div className='exp-card'>
                <h3>MERN Stack Developer</h3>
                <p>
                    <strong>Aasmo Digital Pvt Ltd, Indore</strong> <br />
                    July 2025 - Dec 2025 <br /><br />
                    Working on full-stack web applications. Creating responsive UIs and robust backend APIs using modern technologies.
                </p>
                <div className='icon-box'>
                    <SiMongodb style={{color: '#47A248'}} />
                    <SiExpress style={{color: '#fff'}} />
                    <SiReact style={{color: '#61DAFB'}} />
                    <SiNodedotjs style={{color: '#339933'}} />
                </div>
            </div>

           

             <div className='exp-card'>
                <h3>Freelance Developer</h3>
                <p>
                    <strong>Self-Employed</strong> <br />
                    March 2026  - Present <br /><br />
                    Developed custom web solutions for clients, including Admin Dashboards and secure Authentication Systems.
                </p>
                <br/>
            </div>

        </div>

        {/* Row 2 */}
        <div className='exp-grid'>
            <div className='exp-card'>
                <h3>Technical Expertise</h3>
                <p>
                    Expertise in building scalable MERN solutions. Focused on clean code architecture, performance optimization, and seamless user experiences.
                </p>
            
                <div className='icon-box'>
                   <SiBootstrap style={{color: '#7952B3'}} />
                   <SiReact style={{color: '#61DAFB'}} />
                   <SiNodedotjs style={{color: '#339933'}} />
                </div>
            </div>

            <div className='exp-card'>
                <h3>Key Projects</h3>
                <p>
                    Successfully delivered projects like a full-featured E-commerce App, Portfolio websites, and an LMS Portal with a focus on usability.
                </p>
                <br/>
            </div>
        </div>
    </div>
  )
}