import React, { useState } from 'react'
import { US } from 'country-flag-icons/react/3x2'
import { GB } from 'country-flag-icons/react/3x2'
import { FR } from 'country-flag-icons/react/3x2'
import { IN } from 'country-flag-icons/react/3x2'

const voiceOptions = [
	{
		"value": "af_alloy",
		"name": "Alloy (Female)",
		"code": "US"
	},
	{
		"value": "af_aoede",
		"name": "Aoede (Female)",
		"code": "US"
	},
	{
		"value": "af_bella",
		"name": "Bella (Female)",
		"code": "US"
	},
	{
		"value": "af_jessica",
		"name": "Jessica (Female)",
		"code": "US"
	},
	{
		"value": "af_kore",
		"name": "Kore (Female)",
		"code": "US"
	},
	{
		"value": "af_nicole",
		"name": "Nicole (Female)",
		"code": "US"
	},
	{
		"value": "af_nova",
		"name": "Nova (Female)",
		"code": "US"
	},
	{
		"value": "af_river",
		"name": "River (Female)",
		"code": "US"
	},
	{
		"value": "af_sarah",
		"name": "Sarah (Female)",
		"code": "US"
	},
	{
		"value": "af_sky",
		"name": "Sky (Female)",
		"code": "US"
	},
	{
		"value": "af_adam",
		"name": "Adam (Male)",
		"code": "US"
	},
	{
		"value": "bm_george",
		"name": "George (Male)",
		"code": "GB"
	},
	{
		"value": "af_lewis",
		"name": "Lewis (Male)",
		"code": "GB"
	},
	{
		"value": "ff_siwis",
		"name": "Siwis (Female)",
		"code": "FR"
	},
	{
		"value": "hf_alpha",
		"name": "Alpha (Female)",
		"code": "IN"
	},
	{
		"value": "hf_beta",
		"name": "Beta (Female)",
		"code": "IN"
	},
	{
		"value": "hm_omega",
		"name": "Omega (Male)",
		"code": "IN"
	},
	{
		"value": "hm_psi",
		"name": "Psi (Male)",
		"code": "IN"
	}
]

const Voice = ({ onHandleChangeInput }) => {

	const [selectedVoice, setSelectedVoice] = useState()

	return (
		<div className='mt-5'>
			<h2>Video Voice</h2>
			<p className='text-sm text-gray-400'>Select voice for your video</p>
			
			<div className='grid grid-cols-2 gap-3 mt-2'>
				{voiceOptions.map((voice, index) => (
					<div
						onClick={() => {
							setSelectedVoice(voice?.name);
							onHandleChangeInput('voice', voice?.value)
						}}
						className={`flex items-center gap-2 cursor-pointer p-3 dark:bg-slate-900 dark:border-white rounded-lg hover:border ${voice?.name == selectedVoice && 'border'}`}
						key={index}
					>
						{voice?.code == 'US' && <US title="United States" className="... h-5 w-5"/>}
						{voice?.code == 'GB' && <GB title="United Kingdom" className="... h-5 w-5"/>}
						{voice?.code == 'FR' && <FR title="France" className="... h-5 w-5"/>}
						{voice?.code == 'IN' && <IN title="India" className="... h-5 w-5"/>}
						<h2>{voice?.name}</h2>
					</div>
				))}
			</div>
		</div>
	)
}

export default Voice
