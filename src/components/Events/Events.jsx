import React, { useState } from 'react'

import EventCard from './EventCard'
import eventData from "../../../public/EventsData/eventData.json"
import Upcoming from './Upcoming'

const Events = () => {


    const[recent,setRecent] = useState(true);
    const[upcoming,setUpcoming] = useState(false);


    const recentlyFun = ()=>{
      setRecent(true);
      setUpcoming(false);
    }

    const upcomingFun = ()=>{
      setRecent(false);
      setUpcoming(true);
    }
    
  return (
    <>
        
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10">
         <div className= ' bg-slate-100 dark:bg-slate-900  pt-20 fixed top-0 left-0 right-0 z-30'>
        <div className='flex justify-center items-center gap-5 pb-5 '>
        <button className={`py-2  px-2 rounded ${recent?"border-b-4 border-black dark:border-white":""} `} onClick={recentlyFun}>Recent</button>
        <button className={`py-2 px-2 rounded  ${upcoming?"border-b-4  border-black dark:border-white":""}`} onClick={upcomingFun}>Upcoming</button>
      
       </div>
      
       </div>
          

          
            {/* Recent */}
        { recent &&
        <div className=' py-5 flex flex-col justify-center   items-center '>
     
            {
              eventData.map((data)=>{
                return <EventCard value={data} key={data.id}/>
              })
            }
         
            </div>}


         {upcoming && <Upcoming/>}

        
        </div>
      
    </>
  )
}

export default Events