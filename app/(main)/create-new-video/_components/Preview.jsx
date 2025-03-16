import React from 'react'
import { options } from './VideoStyle'
import Image from 'next/image'

const Preview = ({ formData }) => {

	const selectVideoStyle = formData && options.find((item => item?.name == formData?.videoStyle))

	return (
		<div className='relative'>
			<h2 className='text-2xl mb-3'>Preview</h2>
			<Image src={selectVideoStyle?.image} alt={selectVideoStyle?.name} width={1000} height={300} className='w-full h-[90vh] object-cover rounded-xl' />
			<h2 className={`${formData?.caption?.style} absolute bottom-7 text-center w-full`}>{formData?.caption?.name}</h2>
		</div>
	)
}

export default Preview
