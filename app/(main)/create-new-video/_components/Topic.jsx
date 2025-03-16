'use client'

import { Input } from '@/components/ui/input'
import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Loader2Icon, SparkleIcon } from 'lucide-react'
import axios from 'axios'
import { useAuthContext } from '@/app/provider'

const suggestions = [
	'Historic Story',
	'Kids Story',
	'Movies Story',
	'AI Innovations',
	'Space Mysteries',
	'Horror Stories',
	'Mythological Tales',
	'Tech Breakthroughs',
	'True Crime Stories',
	'Fantasy Adventures',
	'Science Experiments',
	'Motivational Stories'
]

const Topic = ({ onHandleChangeInput }) => {

	const [selectedTopic, setSelectedTopic] = useState()
	const [selectedScriptIndex, setSelectedScriptIndex] = useState()
	const [scripts, setScripts] = useState()
	const [loading, setLoading] = useState(false)
	const { user } = useAuthContext()

	const GenerateScript = async () => {
		if (user?.credits <= 0) {
			toast('Please add more credits!')
			return;
		}

		setLoading(true)
		setSelectedScriptIndex(null)
		try {
			const result = await axios.post('api/generate-script', {
				topic: selectedTopic
			})
			console.log(result?.data)
			setScripts(result?.data?.scripts)
		} catch (e) {
			console.log(e)
		}
		setLoading(false)
	}

	return (
		<div>
			<h2 className='mb-1'>Project Title</h2>
			<Input placeholder='Enter project title' onChange={(event) => onHandleChangeInput('title', event?.target.value)} />

			<div className='mt-5'>
				<h2>Video Topic</h2>
				<p className='text-sm text-gray-600'>Select topic for the video</p>

				<Tabs defaultValue="suggestion" className="w-full mt-2">
				  <TabsList>
				    <TabsTrigger value="suggestion">Suggestions</TabsTrigger>
				    <TabsTrigger value="your_topic">Your Topic</TabsTrigger>
				  </TabsList>
				  <TabsContent value="suggestion">
						<div>
							{suggestions.map((suggestion, index) => (
								<Button
									onClick={() => {
										setSelectedTopic(suggestion)
										onHandleChangeInput('topic', suggestion)
									}}
									variant='outline'
									key={index}
									className={`m-1 ${suggestion == selectedTopic && 'bg-secondary'}`}
								>
									{suggestion}
								</Button>
							))}
						</div>
					</TabsContent>
				  <TabsContent value="your_topic">
						<div>
							<h2 className='mb-1'>Enter your own topic</h2>
							<Textarea placeholder='Enter your own topic' onChange={(event) => onHandleChangeInput('topic', event.target.value)} />
						</div>
					</TabsContent>
				</Tabs>

				{scripts?.length > 0 &&
					<div className='mt-3'>
						<h2>Select the script</h2>
						<div className='grid grid-cols-2 gap-5 mt-1'>
							{scripts?.map((item, index) => (
								<div key={index} className={`p-3 border rounded-lg cursor-pointer ${selectedScriptIndex == index && 'border-white bg-secondary'}`} onClick={() => {setSelectedScriptIndex(index); onHandleChangeInput('script', item?.content)}}>
									<h2 className='line-clamp-4 text-sm text-gray-300'>{item?.content}</h2>
								</div>
							))}
						</div>
					</div>
				}
			</div>

			{!scripts && <Button className='mt-3' onClick={GenerateScript} size='sm' disabled={loading}>
				{loading ? <Loader2Icon className='animate-spin' /> : <SparkleIcon />} Generate Script
			</Button>}
		</div>
	)
}

export default Topic
