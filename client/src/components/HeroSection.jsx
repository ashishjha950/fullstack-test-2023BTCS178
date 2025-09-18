import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-white py-10 px-6 mt-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
        
        <div className="flex-1 space-y-4 text-center sm:text-left">
          <h2 className="text-5xl sm:text-7xl font-bold text-[#28a745]">
            Doctor and Nurses
          </h2>
          <h5 className="text-xl font-semibold text-[#28a745]">
            Our Super Heroes 
          </h5>
          <p className="text-gray-600 leading-relaxed">
            In an industry as complicated as healthcare, athenahealth plants a
            flag in the healthcare software and services sector with a website
            supporting its brand proposition of simplifying the care business.
          </p>
          <button className="bg-[#28a745] text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition cursor-pointer">
            See More
          </button>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src="./doctor.png"
            alt="Hero Doctor"
            className="max-w-xs sm:max-w-sm lg:max-w-md drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
