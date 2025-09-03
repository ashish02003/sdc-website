

import React from 'react'
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn,FaFacebookF } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import About from '../About/About';

const Footer = () => {
  return (
    <div>
    <hr></hr>
        <footer className="footer footer-center p-10  text-base-content rounded  dark:bg-slate-900 dark:text-white">
  <nav className="grid grid-flow-col gap-4">
    {/* <a className="link link-hover">About us</a> */}
    <NavLink to="/About" className="link link-hover">About </NavLink>
    <NavLink to="/contact" className="link link-hover">Contact</NavLink>
  
    <a >Quizzes</a>
    <a >Certificate</a>
  </nav> 
  <nav>
    <div className="grid grid-flow-col gap-4">
      
      
      <a href='https://www.linkedin.com/company/student-developer-club-rec-banda/'>      <FaLinkedinIn className="link  hover:text-blue-500" size={25} /></a>
      <a href='https://www.instagram.com/student_developer_club/'> <FaInstagram  className="link hover:text-pink-500" size={25}/></a>
      <a>   <FaFacebookF className="link  hover:text-blue-800" size={25}/></a>
     
    </div>
  </nav> 
  <aside>
    <p>Copyright © 2022 | SDC REC Banda | Developers❤️ 
Abinav
   
Vivek
   
Sangam </p>
  </aside>
</footer>
    </div>
  )
}

export default Footer