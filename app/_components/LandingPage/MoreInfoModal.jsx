'use client'

import React from 'react'
import { Disclosure } from '@headlessui/react'
import { BsFillPlusCircleFill } from 'react-icons/bs'
const MoreInfoModal = () => {
  const info = [
    {
      title: "How does Shortzy AI generate videos?",
      des: "Shortzy AI uses advanced AI models to convert text into engaging short videos. Just provide a script or input, and our AI takes care of editing, visuals, and transitions automatically."
    },
    {
      title: "Can I edit AI-generated videos?",
      des: "Yes! After generating a video, you can make manual adjustments to visuals, text overlays, and animations before exporting your final video."
    },
    {
      title: "What kind of videos can I create?",
      des: "Shortzy AI is perfect for social media content, educational clips, promotional ads, and engaging storytelling. It supports various formats and styles tailored to your needs."
    },
    {
      title: "Do I need video editing experience?",
      des: "Not at all! Shortzy AI is designed for beginners and professionals alike. With our AI-driven editing, you can create high-quality videos without any prior experience."
    },
    {
      title: "Is there a limit to video length?",
      des: "Shortzy AI is optimized for short-form videos, typically between 15 to 90 seconds. However, premium users may access extended-duration options."
    },
    {
      title: "Can I add my own branding?",
      des: "Absolutely! You can customize your videos with your logo, colors, and fonts to match your brand identity."
    }
  ];

  return (
    <section id='common'>
      <div className="container mx-auto py-20">
        <p className="text-gray-500 text-2xl font-medium uppercase my-3">
          MORE INFO
        </p>
        <p className="text-gray-800 text-4xl font-medium capitalize mb-10">
          Common questions
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-10">
          {info.map((inf, i) => {
            return (

              <Disclosure key={i} >
                {({ open }) => (
                  <div className='group'>
                    <Disclosure.Button className="flex flex-col group-hover:bg-[#524fd5] group-focus:bg-[#524fd5] w-full justify-between rounded-lg lg:rounded-full border border-gray-200 px-8 py-10 text-left text-sm font-medium  focus:outline-none ">
                      <div className="flex justify-between items-center w-full">
                        <span className='group-hover:text-white  group-focus:text-white'>{inf.title}</span>
                        <BsFillPlusCircleFill
                          className={`${open ? 'rotate-180 transform' : ''
                            }  text-[#524fd5] text-2xl group-hover:text-white  group-focus:text-white `}
                        />
                      </div>

                      <Disclosure.Panel className="px-4 pt-4 pb-2 text-sm text-gray-500 group-focus:text-white group-hover:text-white">
                        {inf.des}
                      </Disclosure.Panel>
                    </Disclosure.Button>

                  </div>
                )}
              </Disclosure>

            )
          })}


        </div>
      </div>
    </section>
  )
}

export default MoreInfoModal