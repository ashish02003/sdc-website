import React from 'react'

import founder from "../../../public/FounderData/Founder.json" 
import AlumniCard from '../Common/AlumniCard'



const Banner5 = () => {
  return (
    <>
    
    <div className="max-w-screen-2xl    mx-auto  md:px-20 px-4  my-10 ">
    <h1 className="text-4xl text-center pb-10  text-pink-500 font-bold">Founder Teams</h1>

    <div className="max-w-[300px] md:max-w-screen-2xl  mx-auto grid grid-col-1 md:grid-cols-4 gap-5  px-[20px]">
 
   {
   founder.map((value)=>{
    return <AlumniCard value={value} key={value.id}/>
   })
   } 




</div>

 </div> 

    </>
  )
}

export default Banner5