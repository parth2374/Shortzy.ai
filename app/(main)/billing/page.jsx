'use client'

import { useAuthContext } from '@/app/provider'
import { Button } from '@/components/ui/button'
import { CircleDollarSign } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { toast } from 'sonner'

export const creditsPlans = [
	{
		credits: 10,
		cost: 1
	},
	{
		credits: 50,
		cost: 5
	},
	{
		credits: 100,
		cost: 9
	},
	{
		credits: 200,
		cost: 15
	},
	{
		credits: 500,
		cost: 30
	}
]

const Billing = () => {

	const { user } = useAuthContext()
	const router = useRouter()

	useEffect(() => {
		if (!user) {
			router.push('/')
		}
	}, [user])

	const handlePayment = () => {
		toast('Payment integration is not done yet! Please wait for the latest updates.')
	}

	return (
		<div>
			<h2 className='font-bold text-3xl'>Credits</h2>

			<div className='p-4 border rounded-xl flex justify-between max-w-2xl items-center mt-5'>
				<div>
					<h2 className='font-bold text-xl'>Total Credits Left</h2>
					<h2 className='text-sm'>1 Credit = 1 Video</h2>
				</div>
				<h2 className='font-bold text-3xl'>{user?.credits} Credits</h2>
			</div>
			<p className='text-sm p-5 text-gray-500 max-w-2xl'>When your credit balance reaches $0, your video generation will stop working. Add credits balance topped up.</p>
			<div className='mt-5'>
				<h2 className='font-bold text-2xl'>Buy More Credits</h2>

				<div className=''>
					{creditsPlans.map((plan, index) => (
						<div key={index} className='p-5 mt-3 border rounded-xl max-w-2xl flex justify-between items-center'>
							<h2 className='text-xl flex gap-2 items-center'>
								<CircleDollarSign /> <strong>{plan?.credits} Credits</strong>
							</h2>
							<div className='flex gap-2 items-center'>
								<h2 className='font-medium text-xl'>{plan?.cost} $</h2>

								<Button onClick={handlePayment}>Buy Now</Button>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Billing
