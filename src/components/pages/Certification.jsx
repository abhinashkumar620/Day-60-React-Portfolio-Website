import React from "react";
import { Carousel } from "antd";

import aws from "../image/Screenshot 2025-10-23 150919.png";
import python from "../image/python.jpg";
import awse from "../image/awsen.jpg";

const Certification = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white py-16">
      <div className="max-w-5xl mx-auto px-4 mt-12">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-sky-400 mb-6">
          <span className="text-white">My</span> Certifications
        </h2>

        <p className="text-center text-gray-300 max-w-2xl mx-auto mb-12">
          These certifications showcase my continuous growth and technical skills 
          across cloud, programming, and backend technologies.
        </p>

        {/* Carousel Section */}
        <div className=" p-6 rounded-xl ">
          <Carousel autoplay autoplaySpeed={4000} dotPosition="bottom">
            
            {/* Slide 1 */}
            <div className="flex flex-col items-center justify-center">
              <img
                src={aws}
                alt="AWS Certification"
                className="w-full h-64 object-contain rounded-sm"
              />
              <h3 className="text-xl text-center mt-4 text-sky-300 font-semibold">
                
              </h3>
            </div>

            {/* Slide 2 */}
            <div className="flex flex-col items-center justify-center">
              <img
                src={python}
                alt="Python Certificate"
                className="w-full h-64 object-contain rounded-sm"
              />
              <h3 className="text-xl text-center mt-4 text-yellow-300 font-semibold">
              
                
              </h3>
            </div>

            {/* Slide 3 */}
            <div className="flex flex-col items-center justify-center">
              <img
                src={awse}
                alt="AWS Advance"
                className="w-full h-64 object-contain rounded-sm"
              />
              <h3 className="text-xl text-center mt-4 text-green-300 font-semibold mb-9">
              
              </h3>
            </div>

          </Carousel>
        </div>

      

      </div>
    </div>
  );
};

export default Certification;
