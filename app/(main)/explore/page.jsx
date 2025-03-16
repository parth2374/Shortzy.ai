'use client'

import { useConvex } from 'convex/react'
import { api } from '@/convex/_generated/api'
import moment from 'moment'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const Explore = () => {
  const [videoList, setVideoList] = useState([])
  const convex = useConvex()

  useEffect(() => {
    fetchCompletedVideos()
  }, [])

  const fetchCompletedVideos = async () => {
    // Fetch all videos regardless of user using the new GetAllVideos function
    const result = await convex.query(api.videoData.GetAllVideos)
    // Filter out only those videos that have been completed
    const completedVideos = result.filter(video => video.status === 'completed')
    setVideoList(completedVideos)
  }

  return (
    <div>
      {videoList?.length === 0 ? (
				<>
					<h2 className='font-bold text-3xl'>Explore Other Creator Videos</h2>
	        <div className='flex flex-col items-center justify-center mt-16 gap-5 p-5 border border-dashed bg-black rounded-xl py-16'>
						<video src='/assets/NotFound.mp4' autoPlay loop muted width={150} height={150} />
	          <h2 className='text-gray-400 text-lg'>No videos available.</h2>
	        </div>
				</>
      ) : (
				<>
					<h2 className='font-bold text-3xl'>Explore Other Creator Videos</h2>
	        <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mt-10'>
	          {videoList.map((video, index) => (
	            <Link key={index} href={'/play-video/' + video?._id}>
	              <div className='relative'>
	                <Image
	                  src={video?.images[0]}
	                  alt={video?.title}
	                  width={500}
	                  height={500}
	                  className='w-full object-cover rounded-xl aspect-[2/3]'
	                />
	                <div className='absolute bottom-3 px-5 w-full'>
	                  <h2>{video?.title}</h2>
	                  <h2 className='text-sm'>{moment(video?._creationTime).fromNow()}</h2>
	                </div>
	              </div>
	            </Link>
	          ))}
	        </div>
				</>
      )}
    </div>
  )
}

export default Explore