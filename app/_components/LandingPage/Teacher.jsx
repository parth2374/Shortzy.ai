import React from "react";

const Teacher = () => {
  return (
    <div className="container mx-auto py-20">
      <p className="text-base lg:text-xl font-medium text-gray-500 uppercase">
        Why Choose Shortzy AI?
      </p>
      <p className="text-3xl lg:text-5xl font-semibold text-gray-500  mt-3">
        Powerful Features for AI Video Creation
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-16 py-10 lg:py-20">
        <div className="flex flex-col gap-5 ">
          <img src="/assets/t1.webp" alt="v1" className="rounded-[4rem]" />
          <p className="text-2xl font-semibold">AI-Powered Video Editing</p>
          <div className="flex items-center gap-2">
            <img src="/assets/blue.png" alt="itersfgjds" className="h-12 w-12 rounded-full" />
            <p className="text-gray-500">
              Let AI handle your video cuts, transitions, <br /> and enhancements in seconds.
            </p>
          </div>
       
        </div>
        <div className="flex flex-col gap-5 ">
          <img src="/assets/historyOfAI.webp" alt="v1" className="rounded-[4rem]" />
          <p className="text-2xl font-semibold">Text-to-Video Generation</p>
          <div className="flex items-center gap-2">
            <img src="/assets/pink.png" alt="itersfgjds" className="h-12 w-12 rounded-full" />
            <p className="text-gray-500">
              Turn your ideas into stunning short <br /> videos with simple text inputs.
            </p>
          </div>
       
        </div>
        <div className="flex flex-col gap-5 ">
          <img src="/assets/subtitle.webp" alt="v1" className="rounded-[4rem]" />
          <p className="text-2xl font-semibold">Automatic Subtitles & Captions</p>
          <div className="flex items-center gap-2">
            <img src="/assets/yellow.jpg" alt="itersfgjds" className="h-12 w-12 rounded-full" />
            <p className="text-gray-500">
              Instantly generate accurate subtitles <br /> to boost engagement and reach.
            </p>
          </div>
       
        </div>
      </div>
    </div>
  );
};

export default Teacher;
