'use client'

import React from "react";
import LandingNavbar from "./LandingNavbar";
import Authentication from "../Authentication";
import { useAuthContext } from "@/app/provider";

const LandingHero = () => {

  const { user } = useAuthContext()

  return (
    <div className="container mx-auto my-10 ">
      <div className="bg-[#fff5f1] px-6 lg:px-16 py-10 rounded-3xl">
        <LandingNavbar />
        <div className="flex flex-col lg:flex-row justify-center  lg:justify-between items-center gap-5">
          <div className="flex flex-col gap-5 lg:gap-10">
            <p className=" text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-black">
							A Smarter Approach <br className='lg:flex hidden'/> to Creating Stunning <br className='lg:flex hidden'/> Short Videos with AI
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-gray-500">
							Create at Your Own Pace, with Lifetime <br className='lg:flex hidden'/> Access on Mobile and Desktop 🚀🎬
            </p>
            {user ?
              <button className="btn btn-sm p-5 lg:btn-lg bg-[#524fd5] text-white rounded-full border-none w-36 lg:w-44 capitalize">Continue to Dashboard</button>
              :
              <Authentication><button className="btn btn-sm p-5 lg:btn-lg bg-[#524fd5] text-white rounded-full border-none w-36 lg:w-44 capitalize">Get Started</button></Authentication>
            }
          </div>
          <img src="/assets/PB.png" className="rounded-3xl" alt="" />
        </div>
      </div>
    </div>
  );
};

export default LandingHero;
