import { Button } from '@/components/ui/button'
import { ArrowLeft, DownloadIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { toast } from 'sonner'

const VideoInfo = ({ videoData }) => {

	const handleDownload = () => {
		toast("For now the video can't be downloaded")
	}

	return (
		<div className='p-5 border rounded-xl'>
			<Link href={'/dashboard'}>
				<h2 className='flex gap-2 items-center'>
					<ArrowLeft />
					Back to Dashboard
				</h2>
			</Link>
			<div className='flex flex-col gap-3'>
				<h2 className='mt-5'>Project Name: {videoData?.title}</h2>
				<p className='text-gray-500'>Script: {videoData?.script}</p>
				<h2>Video Style: {videoData?.videoStyle}</h2>

				<Button onClick={handleDownload}><DownloadIcon /> Export and Download</Button>
			</div>
		</div>
	)
}

export default VideoInfo
