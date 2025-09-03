import React from 'react'


const EventCard = ({value}) => {
  return (
    <>
     <div className=" py-5 px-5 bg-sky-100 dark:bg-slate-900  shadow-slate-700 shadow-lg space-y-5  rounded-lg  cursor-pointer md:w-[60%]  mt-20">
         <h1 className='text-pink-500 font-bold'>{value.Eventname}</h1>
         <hr/>
            <h1>{value.description}</h1>
            <img src={value.image} alt="" className='md:w-[100%] md:h-[82vh] rounded-lg ' />
            </div>
    </>
  )
}

export default EventCard