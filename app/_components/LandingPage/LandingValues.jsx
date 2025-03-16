import React from "react";

const LandingValues = () => {
  return (
    <section id='features'>
      <div className="container mx-auto py-20">
        <p className="text-base lg:text-xl font-medium text-gray-500 text-center">
          WHY CHOOSE US
        </p>
        <p className=" text-3xl lg:text-5xl font-semibold text-gray-500 text-center mt-3">
          Our Values
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-16 py-20">
          <div className="flex flex-col gap-5 items-center">
            <img src="/assets/v1.svg" alt="v1" />
            <p className="text-2xl font-semibold">Instant Video Creation</p>
            <p className="text-gray-500 text-center">
              Generate high-quality <br /> short videos effortlessly with <br /> AI-powered tools.
            </p>
          </div>
          <div className="flex flex-col gap-5 items-center">
            <img src="/assets/v2.svg" alt="v1" />
            <p className="text-2xl font-semibold">Smart Quality Control</p>
            <p className="text-gray-500 text-center">
              Our AI ensures every video <br /> is polished, professional, and <br /> ready to impress!
            </p>
          </div> <div className="flex flex-col gap-5 items-center">
            <img src="/assets/v3.svg" alt="v1" />
            <p className="text-2xl font-semibold">Performance Insights</p>
            <p className="text-gray-500 text-center">
              Track your progress with <br /> AI-driven analytics and improve <br /> your content creation skills effortlessly!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingValues;
