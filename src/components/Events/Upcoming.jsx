import React from 'react'
import firstwinner from "../../../public/Images/Hacktech/HackFest23.jpg";


const Upcoming = () => {
  return (
    <>
    <div className='flex justify-center items-center mt-5 '>
         <div className=" py-5 px-5 bg-sky-100 dark:bg-slate-900  shadow-slate-700 shadow-lg space-y-5  rounded-lg  cursor-pointer md:w-[60%]  mt-20">
          <h1 className='text-pink-500 font-bold'> Hackfest, a Technical Event</h1>
          <hr/>
           <h1>🚀 Get ready for an extraordinary experience at Hackfest, a Technical Event brought to you by the dynamic collaboration of the Student Developer Club and IoTVerse Club with the Incubation Center! 🌐</h1>
            <img src={firstwinner} alt="" className='md:w-[100%] md:h-[82vh] rounded-lg ' />
            </div>
            </div>
    </>
  )
}

export default Upcoming