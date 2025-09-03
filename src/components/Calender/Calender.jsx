import React from "react";
import CalenderCard from "./CalenderCard";
import data from "../../../public/CalenderData/calender.json"

const Calender = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10">
        {data.map((value)=>{
          return <CalenderCard value={value} key={value.id}/>
        })}
       </div>
    </>
  );
};

export default Calender;
