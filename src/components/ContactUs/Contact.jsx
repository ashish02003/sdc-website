import React from "react";

const Contact = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10">
        <div className="mt-20 overflow-hidden ">
          <h1 className="text-center text-4xl font-bold pb-3">Contact US</h1>
          <hr></hr>
          <p className="pt-3">
            We’re excited to hear from you! Whether you have a question,
            suggestion, or just want to say hello, we’re here to help. Feel free
            to reach out to us using any of the methods below.
          </p>

          <h3 className="text-2xl font-bold py-3">General Inquiries :</h3>

          <p>
            For any general questions about our events, programs, or how to get
            involved, email us at:
          </p>
          <p className="text-pink-400">📧 Email: sdcrecbanda@gmail.com</p>

          <h3 className="text-2xl font-bold py-3">Address :</h3>
          <p>Computer Center</p>
          <p>REC Banda Campus</p>
           <p>Banda, Uttar Pradesh - 210201</p>
          <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-col my-10 justify-center items-center">
            <div className="">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d922003.5792933574!2d80.4118294!3d25.4858137!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39834c8003a76ddf%3A0xebec11574f084a77!2sRajkiya%20Engineering%20College%2C%20Banda!5e0!3m2!1sen!2sin!4v1726149340233!5m2!1sen!2sin"
                width="600"
                height="450"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
