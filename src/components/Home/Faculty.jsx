import React from "react";
import { FaLinkedinIn,FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import mypic from "../../../public/Images/Faculty/abhijeet_sir.jpeg";

const Faculty = () => {
  return (
    <>
    

     <div className="max-w-screen-2xl    mx-auto  md:px-20 px-4  my-10  ">
     <h1 className="text-4xl text-center pb-10  text-pink-500 font-bold">Faculty Coordinator</h1>

    <div className=" flex  justify-center items-center">

    <div className="card w-60  h-[412px] md:h-[392px] flex justify-center  bg-base-100 border shadow-xl hover:scale-105 duration-300 dark:bg-slate-900 dark:text-white dark:border  dark:shadow-slate-700 cursor-pointer overflow-hidden ">
          <figure className=" mt-5 md:mt-4 ">
            <img
              className="w-40 h-40 md:w-32 md:h-32 rounded-full border "
              src={mypic}
              alt="Shoes"
            />
          </figure>
          <div className="card-body  ">
            <h1 className="text-xl  font-semibold text-center mt-5 md:mt-1">Abhijeet Sir</h1>
            <h1 className="text-center font-semibold text-pink-500 ">
            Assistant Professor
            </h1>
            <p className="text-center">REC Banda</p>

            <div className="card-actions flex  gap-7">
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] hover:text-blue-500">
                
                <FaLinkedinIn />
              </div>
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px]  hover:text-blue-800   duration-200">
             
              <FaFacebookF />
              </div>
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] hover:text-pink-500  duration-200">
              <FaInstagram />
             
              </div>
            </div>
          </div>
        </div>

    </div>

     </div>
    
    </>
  );
};

export default Faculty;
