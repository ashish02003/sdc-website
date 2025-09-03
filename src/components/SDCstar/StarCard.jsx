import React from 'react'
import secondwinner from "../../../public/Images/Hacktech/2ndWinner.jpg"


const SdcstarCard = ({value}) => {
  return (
    <>
         <h1 className="text-2xl text-center  font-bold mt-16 pb-5">{value.Eventname}
        <span className='text-pink-500'>{value.TeamName}</span> 
        </h1>

        <hr/>
        <div className=' py-5  dark:bg-slate-900  flex flex-row justify-center   items-center '>
        <div className=" py-5 px-5  bg-sky-100 dark:bg-slate-900  shadow-slate-700 shadow-lg  rounded-lg cursor-pointer ">
            <img src={value.images} alt="" className='md:w-[100%] md:h-[82vh] rounded-lg ' />
            </div>
        </div>
      
    </>
  )
}

export default SdcstarCard