import React from "react";




const Banner2 = () => {
  return (
    <>
      <div className="max-w-screen-2xl  container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        
        <div className="space-y-3">
        <h1 className="text-4xl  text-pink-500 font-bold">What we offer</h1>
        <div className="text-xl  ">
         <span className="dark:text-blue-100 text-3xl "> Coding Challenges: </span>Put your skills to the test with coding
            challenges and competitions. Challenge yourself, learn new
            techniques, and win prizes!
          </div>

          <div className="text-xl">
           <span className="dark:text-blue-100 text-3xl">Workshops:</span>  Dive deep into programming languages, frameworks, and
            tools through hands-on workshops led by experienced mentors.
          </div>
        

          <div  className="text-xl">
         <span className="dark:text-blue-100 text-3xl">Project Groups:</span> Join project groups to collaborate on exciting coding projects. Whether it's building a website, creating a mobile app, or developing a game, there's a project for you.
          </div>

          <div className="text-xl" >
         <span className="dark:text-blue-100 text-3xl">Tech Talks:</span> Stay updated with the latest advancements in technology with our tech talk sessions. From AI and blockchain to cybersecurity and cloud computing, explore a wide range of topics.
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner2;
