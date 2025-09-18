import React from "react";

const AboutSection = () => {
  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        <div className="flex-1 flex justify-center">
          <img
            src="https://img.freepik.com/premium-photo/doctor-team-concept-with-white-background_488220-61882.jpg?w=600"
            alt="About Us"
            className="rounded-xl shadow-lg max-w-sm mx-2"
          />
        </div>

        <div className="flex flex-col space-y-4 text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-800">About Us</h2>
          <p className="text-[#28a745] font-semibold">
            Caring for health, simplifying lives
          </p>
          <p className="text-gray-600 ">
            We are dedicated to making healthcare simpler, more efficient, and 
            more human. Our team of doctors, nurses, and support staff work 
            tirelessly to ensure that every patient receives the best care possible.  
          </p>
          <p className="text-gray-600 ">
            With innovative solutions and compassionate care, we aim to bridge 
            the gap between technology and healthcare to create a healthier 
            tomorrow.
          </p>
          <button className="bg-[#28a745] text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition cursor-pointer">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
