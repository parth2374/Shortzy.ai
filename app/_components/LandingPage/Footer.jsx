import Link from "next/link";
import React from "react";
import { BsFacebook, BsInstagram, BsTwitter } from "react-icons/bs";

const Footer = () => {
  return (
    <div className="container mx-auto my-10">
      <div className="bg-[#f8fafe] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-10 px-10 py-10 rounded-3xl items-center justify-center ">
        <div className="flex flex-col items-center lg:items-start gap-5">
          <img src="/ShortzyLogo.webp" alt="footer lgo" className="h-16 w-16 rounded-full" />
          <p className="text-center lg:text-start text-black font-bold">Shortzy AI</p>
        </div>
        <div className="flex flex-col items-center lg:items-start gap-5 text-black">
          <p className="text-xl font-medium">Company</p>
          <p className="text-base">Careers</p>
          <Link href={'#features'}><p className="text-base">Features</p></Link>
          <Link href={'#common'}><p className="text-base">Common Questions</p></Link>
          <Link href={'mailto:parthbansal2374@gmail.com'}><p className="text-base">Contact</p></Link>
        </div>
        <div className="flex flex-col items-center lg:items-start gap-5 text-black">
          <p className="text-xl font-medium">Product</p>
          <Link href={'#testimonial'}><p className="text-base">Testimonials</p></Link>
          <Link href={'/pricing'}><p className="text-base">Pricing</p></Link>
          <p className="text-base">Blog</p>
        </div>
        <div className="flex flex-col items-center lg:items-start gap-5 text-black">
          <p className="text-xl font-medium">Legal</p>
          <p className="text-base">Terms & Conditions</p>
          <p className="text-base">Privacy policy</p>
        </div>
        <div className="flex items-center gap-5">
          <Link href={'https://www.facebook.com/profile.php?id=100018411705957'}><BsFacebook className="text-3xl text-gray-500" /></Link>
          <Link href={'https://x.com/@Parth__Bansal'}><BsTwitter className="text-3xl text-gray-500" /></Link>
          <Link href={'https://instagram.com/parth._.2374'}><BsInstagram className="text-3xl text-gray-500" /></Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
