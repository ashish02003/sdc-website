import React, { useEffect } from 'react'
import {
  BrowserRouter, Routes, Route,
} from 'react-router-dom';

import { useState, CSSProperties } from "react";

import   Navbar from  "./components/Common/Navbar";
import Home from './components/Home/Home';
import Footer from './components/Common/Footer'
import Current_Member from './components/OurTeam/Current_Member';
import Sdcstar from './components/SDCstar/Sdcstar';
import Calender from './components/Calender/Calender';
import Events from './components/Events/Events';
import Hackfest from './components/Hackfest/Hackfest';
import Ouralumni from './components/Alumni/Ouralumni';
import About from './components/About/About';
import Contact from './components/ContactUs/Contact';

import ClipLoader from "react-spinners/ClipLoader";

const override= {
  // display: "block",
 
  display: "block",
 
  margin: "0 auto",
  borderColor: "red",
  
};






const App = () => {
  let [loading, setLoading] = useState(false);

  useEffect(()=>{
    setLoading(true)
    setTimeout(()=>{
      setLoading(false)
    },3000)
  },[])
  return (
    <>
    <div className='app'>
    {
      loading?<ClipLoader
        color={ " #5B7C99"}
        loading={loading}
        cssOverride={override}
        size={50}
        aria-label="Loading Spinner"
        data-testid="loader"
      />:<BrowserRouter> 
       <Navbar/>

        <Routes>
          <Route exact path="/"  element={<Home/>} />
          <Route exact path="/hackfest"  element={<Hackfest/>} /> 
          <Route exact path="/event" element={<Events/>}/>  
          <Route exact path="/sdcstar"  element={<Sdcstar/>} /> 
          <Route exact path="/currentmember" element={<Current_Member/>}/>
          <Route exact path="/ouralumni" element={<Ouralumni/>}/>
          <Route exact path="/calender" element={<Calender/>}/>
          <Route exact path="/about" element={<About/>}/>
          <Route exact path="/contact" element={<Contact/>}/>
        </Routes>

        <Footer/>
      </BrowserRouter>

    }

    </div>

      {/* <BrowserRouter> 
       <Navbar/>

        <Routes>
          <Route exact path="/"  element={<Home/>} />
          <Route exact path="/hackfest"  element={<Hackfest/>} /> 
          <Route exact path="/event" element={<Events/>}/>  
          <Route exact path="/sdcstar"  element={<Sdcstar/>} /> 
          <Route exact path="/currentmember" element={<Current_Member/>}/>
          <Route exact path="/ouralumni" element={<Ouralumni/>}/>
          <Route exact path="/calender" element={<Calender/>}/>
          <Route exact path="/about" element={<About/>}/>
          <Route exact path="/contact" element={<Contact/>}/>
        </Routes>

        <Footer/>
      </BrowserRouter> */}
    </>
  )
}

export default App