import React from 'react'

import HackfestCard from './HackfestCard'
import hackfestdata from "../../../public/HackFestData/HackFest.json";

const Hackfest = () => {
  return (
    <>
       

       
<div className='flex flex-col py-12 items-center justify-center'>


{hackfestdata.map((value)=>{

return <HackfestCard value={value} key={value.id}/>
})}


 </div>
    
    </>
  )
}

export default Hackfest