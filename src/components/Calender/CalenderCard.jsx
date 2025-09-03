import React from 'react'

const CalenderCard = ({value}) => {
  return (
    <>
        <div className="mt-20 ">
          <h1 className="text-center text-2xl pb-2">{value.month}</h1>
        </div>
        <hr />
        <br />
        <div className=" flex flex-row md:h-[25vh] justify-center  mt-15 md:mt-10  border rounded-2xl md:border-none ">
          <div className="flex justify-center items-center px-10 rounded shadow-lg shadow-slate-700">
            <h1 className="text-lg">
              {value.day}
            </h1>
          </div>
          <div className="  md:w-[50%] md:py-2 md:px-5 rounded  shadow-lg shadow-slate-700">
            <h1 className="py-2 text-xl text-pink-500">
              {value.topic}
            </h1>
            <p>
              {value.content}
            </p>
            <button className="bg-pink-500  py-1 px-2 rounded">{value.time}</button>
          </div>
        </div>

    </>
  )
}

export default CalenderCard