import React from "react";

const Student = () => {
  return (
    <section id='testimonial'>
      <div className="container mx-auto ">
        <p className="text-gray-500 text-base lg:text-xl font-medium uppercase">
          Customer Feedback
        </p>
        <p className="text-gray-800 text-3xl lg:text-5xl font-medium capitalize">
          What our customers say
        </p>
        <div className="flex flex-col lg:flex-row justify-center  lg:justify-between items-center gap-5 py-10 lg:py-20">
          <img src="/assets/review.webp" className="w-[80vh] h-[100vh] rounded-[4rem]" alt="" />
          <div className="flex flex-col gap-5 items-start">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold">Sagar Srivastava</p>
            <div className="flex items-center gap-2">
              <img src="/assets/uk.svg" alt="itersfgjds" />
              <p className="text-gray-500">Product Manager</p>
            </div>
            <p className=" text-base sm:text-lg md:text-2xl lg:text-3xl">
              This platform has completely transformed the way I manage my work.
              <br /> The intuitive design and powerful features make it a game-changer.
              <br /> I highly recommend it to anyone looking for efficiency and ease of use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Student;
