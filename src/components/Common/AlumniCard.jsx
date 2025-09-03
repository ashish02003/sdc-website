import React from 'react'



import { FaLinkedinIn,FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

const AlumniCard = ({value}) => {
  return (
    <>
         
        <div className="card w-92   h-[422px] md:h-[395px] flex items-center   bg-base-100 border shadow-xl hover:scale-105 duration-300 dark:bg-slate-900 dark:text-white dark:border  dark:shadow-slate-700 cursor-pointer overflow-hidden ">
          <figure className=" mt-5 md:mt-4 ">
            <img
              className="w-40 h-40 md:w-32 md:h-32 rounded-full border "
              src={value.image}
              alt="Shoes"
            />
          </figure>
          <div className="card-body  ">
            <h1 className="text-xl font-semibold text-center mt-5 md:mt-1">{value.name}</h1>
            <h1 className="text-center font-semibold text-pink-500">
              {value.position}
            </h1>
            <p className="text-center">{value.batch}</p>

            <div className="card-actions flex  gap-6 justify-evenly ">
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] hover:text-blue-500">
                
                <FaLinkedinIn />
              </div>
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] hover:text-blue-800  duration-200">
                <FaFacebookF/>
              </div>
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] hover:text-pink-500 duration-200">
                <FaInstagram/>
              </div>
            </div>
          </div>
        </div>
    
    </>
  )
}

export default AlumniCard