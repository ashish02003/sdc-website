import React from 'react'
// import firstwinner from "../../../public/Images/Hacktech/1stWinner.jpg"
// import secondwinner from "../../../public/Images/Hacktech/2ndWinner.jpg"
// import thirdwinner from "../../../public/Images/Hacktech/3rdWinner.jpg"

//  import SdcstarCard from './SdcstarCard';
import SdcstarCard from './StarCard';
import sdcstar from "../../../public/SDCstarData/sdcStarData.json"

const Sdcstar = () => {
  return (
    <>
    {/* <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10"> */}

    
        {/* <h1 className="text-2xl text-center  text-white font-bold mt-16 pb-5">Hacktech 2022 winner -
         <span className='text-pink-500'>Team Rockers </span>
        </h1>
         <hr/>
        <div className=' py-5 flex flex-row justify-center   items-center '>
        <div className=" py-5 px-5 shadow-slate-700 shadow-lg  rounded-lg  cursor-pointer">
            <img src={firstwinner} alt="" className='md:w-[100%] md:h-[82vh] rounded-lg ' />
            </div>
        </div> */}
<div className='flex  flex-col justify-center items-center'>
<div className="max-w-screen-2xl  container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10">

{
  sdcstar.map((value)=>{
return   <SdcstarCard value={value}  key={value.id}/>
  })
}
</div>

 </div>
        {/* <SdcstarCard/>
        <SdcstarCard/>
        <SdcstarCard/> */}

        

        {/* <h1 className="text-2xl text-center  text-white font-bold mt-16 pb-5">Hacktech 2022 winner (Second Position ) -
        <span className='text-pink-500'>Team The Boys</span> 
        </h1>

        <hr/>
        <div className=' py-5 flex flex-row justify-center   items-center '>
        <div className=" py-5 px-5 shadow-slate-700 shadow-lg  rounded-lg cursor-pointer ">
            <img src={secondwinner} alt="" className='md:w-[100%] md:h-[82vh] rounded-lg ' />
            </div>
        </div>
       */}

       
        {/* <h1 className="text-2xl text-center  text-white font-bold mt-16 pb-5">Hacktech 2022 winner (Third Position) - <span className='text-pink-500'> Team Error </span>
        </h1>
        <hr/>
        <div className=' py-5 flex flex-row justify-center   items-center '>
        <div className=" py-5 px-5 shadow-slate-700 shadow-lg  rounded-lg ">
            <img src={thirdwinner} alt="" className='md:w-[100%] md:h-[82vh] rounded-lg cursor-pointer ' />
            </div>
        </div> */}

       

        
      {/* </div> */}
    </>
  )
}

export default Sdcstar