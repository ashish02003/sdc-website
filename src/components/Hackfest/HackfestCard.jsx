import React from 'react'


const HackfestCard = ({value}) => {
  return (
    <>
 <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10">

<div className='flex justify-center items-center'>
<div className=" py-5 px-5 bg-sky-100 dark:bg-slate-900  shadow-slate-700 shadow-lg space-y-5  rounded-lg   md:w-[60%]   ">
<h1 className='text-pink-500  text-4xl   font-bold '>{value.EventName}</h1>
<hr/>
<p>{value.description}</p>
<p>{value.phases}</p>

<p><span className='text-pink-400 font-bold'> {value.firstPhase}</span>{value.firstPhaseContent}</p>

<p><span className='text-pink-400 font-bold'>{value.secondPhase} </span> {value.secondPhaseContent}</p>

<p><span className='text-pink-400 font-bold'>{value.thirdPhase} </span>{value.thirdPhaseContent}</p>



<p><span className='text-pink-300'>{value.Register}</span>{value.registerDate}</p>
<p><span  className='text-pink-300'>{value.ideaPitchs} </span>{value.ideaPitchsDate}</p>
<p><span  className='text-pink-300'>{value.finalRound}</span>{value.finalRoundDate}</p>


<div className='flex  flex-wrap gap-3 items-center'>
<button className='bg-pink-300 text-black px-3 py-2 rounded'  >{value.GuideLineBtn}</button>
<button className='bg-pink-300 text-black px-3 py-2 rounded' disabled>{value.RegisterBtn}</button>
<button className='bg-pink-300 text-black px-3 py-2 rounded' disabled>{value.TeamsBtn}</button>
<button className='bg-pink-300 text-black px-3 py-2 rounded' disabled>{value.SubmitIdeaBtn}</button>


</div>
  
   <img src={value.Image} alt="" className='md:w-[100%] md:h-[82vh] rounded-lg ' />
   </div>

   </div>
</div>

    </>
  )
}

export default HackfestCard