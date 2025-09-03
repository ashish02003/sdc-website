import React from "react";
import computer from "../../../public/Images/Computers.png";

const Banner1 = () => {
  return (
    <>
      <div className="max-w-screen-2xl  container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className=" order-2 md:order-1 w-full md:w-1/2  mt-12 md:mt-32">
          <div className="space-y-10">
            <h1 className="text-4xl   font-bold ">
              Hello,Welcomes here to learn something
              <span className="text-yellow-500"> new everyday!!!</span>
            </h1>
            <p className="text-xl">
              Are you passionate about coding and eager to expand your programming skills? Look no further! Our coding club<span className="text-yellow-500"> SDC</span> at [Rajkiya Engineering College, Banda] is the perfect place for you to learn, collaborate, and innovate with like-minded peers.
            </p>

          
            <h1 className="font-bold">Let's Start Journey with us!!</h1>
          </div>
          <button className="btn  mt-6">Try YourSelf!!</button>
        </div>
        <div className=" mt-20 md:mt-6 order-1 w-full md:w-1/2">
          <img src={computer} className="  w-92 h-92" alt="" />
        </div>
      </div>
    </>
  );
};

export default Banner1;

