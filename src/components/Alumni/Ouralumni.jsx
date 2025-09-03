import React from "react";
    
import data1 from "../../../public/AlumniData/Alumni2019-23/Alumni2019-23.json";
import data2 from "../../../public/AlumniData/Alumni2020-24/Alumni2020-24.json";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";




import AlumniCard from "../Common/AlumniCard";



const Ouralumni = () => {
  var settings = {
   
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,


       autoplay: true,
       autoplaySpeed: 2000,
       initialSlide: 0,



    responsive: [
     
      {
        breakpoint: 1024,
          settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },

       {
          breakpoint: 600,
          settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },


       {
          breakpoint: 480,
          settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
        }, 


    ],
  };
  return (
    <>

<div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10">

 
<h1 className="text-4xl text-center  text-pink-500 font-bold mt-16 py-5">
          Our Alumni 💖
        </h1>
        <hr /> 
        <h1 className="text-4xl  text-center   font-bold py-5">
          Alumni Batch <span className="text-pink-500">2020-24</span>
        </h1>
      

     
        
         <div className="px-2 ">
             <Slider  {...settings} >
{
  data2.map((value)=>{
return <AlumniCard value={value} key={value.id}/>
  })
}
             </Slider>
             
             </div>
             
            
{/* <br/> */}
<h1 className="text-4xl  text-center   font-bold py-8">
          Alumni Batch <span className="text-pink-500">2019-23</span>
        </h1>

             <div className="px-2" >
             <Slider  {...settings} >
{
  data1.map((value)=>{
return <AlumniCard value={value} key={value.id}/>
  })
}
             </Slider>
             
             </div>


       
        </div>

        
    
    </>
  );
};    

export default Ouralumni;
