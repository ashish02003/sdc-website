import React from "react";

import Card2 from "../Common/Card2";
import list1 from "../../../public/FinalYearData/FinalYear.json";
import list2 from "../../../public/Pre-FinalYearData/PreFinalYear.json";


const Current_Member = () => {
  return (
    <>
      <div className="max-w-screen-2xl  container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10 ">
        <div className=" mt-20">
          <h1 className="text-4xl text-center  text-pink-500 font-bold pb-6">
            Our Team
          </h1>
          <hr />
          <br />

         
       
          <h1 className="text-4xl  text-center  text-pink-500 font-bold">
            SDC Members
          </h1>
          <br />
          <p className=" text-xl pb-5 text-center  font-bold underline">
            FinalYear
          </p>

         

          <div className="max-w-[300px] md:max-w-screen-2xl  mx-auto grid grid-col-1 md:grid-cols-4 gap-5  px-[20px]">
            {list1.map((value) => {
              return <Card2 value={value} key={value.id} />;
            })}
          </div>


       {/* Pre-Final Year */}

         <br/><br/>
          <h1 className="text-4xl  text-center  text-pink-500 font-bold">
            SDC Members
          </h1>
          <br />
          <p className=" text-xl  text-center pb-5  font-bold underline">
            Pre-FinalYear
          </p>

        
          <div className="max-w-[300px] md:max-w-screen-2xl  mx-auto grid grid-col-1 md:grid-cols-4 gap-5  px-[20px]">
            {list2.map((value) => {
              return <Card2 value={value} key={value.id} />;
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Current_Member;
