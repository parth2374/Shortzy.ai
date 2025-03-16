'use client'

import React from 'react'
import Authentication from '../Authentication'
import { useAuthContext } from '@/app/provider'
import Image from 'next/image'
import Link from 'next/link'

const LandingNavbar = () => {

  const { user } = useAuthContext()

  return (
    <div className=''>
        <div className="flex flex-col lg:flex-row justify-center  lg:justify-between items-center gap-5">
            <div className='flex items-center gap-2'>
							<img src="/ShortzyLogo.webp" alt="logo" className='h-16 w-16 rounded-full' />
							<p className='text-black text-2xl font-bold justify-center'>Shortzy AI</p>
						</div>
            <div className="flex flex-row justify-center  lg:justify-between items-center gap-5 text-black">
                <Link href={'/dashboard'}><p>Dashboard</p></Link>
                <Link href={'https://3d-pb.vercel.app'}><p>About Us</p></Link>
                <Link href={'mailto:parthbansal2374@gmail.com'}><p>Contact</p></Link>
                <Link href={'/billing'}><p>Pricing</p></Link>
            </div>
            {!user ?
              <Authentication>
                <button className='btn bg-[#7270dd] p-3 text-[#fff] border-none hover:bg-[#000] hover:text-[#fff] capitalize rounded-full'>
                    Get Started
                </button>
              </Authentication>
              :
              <div className='flex items-center gap-3'>
                <Link href={'/dashboard'}>
                  <button className='btn bg-[#7270dd] p-3 text-[#fff] border-none hover:bg-[#000] hover:text-[#fff] capitalize rounded-full'>
                    Dashboard
                  </button>
                </Link>
                {user?.pictureURL && <Image src={user?.pictureURL} alt='userImage' width={40} height={40} className='rounded-full' />}
              </div>}
        </div>
    </div>
  )
}

export default LandingNavbar