import React from 'react'
import {CheckIcon } from "@heroicons/react/outline";

const Pricing = () => {
  return (
    <div name='pricing' className='w-full text-white my-24'>
        <div className='w-full h-[800px] bg-slate-900 absolute mix-blend-overlay'></div>
        <div className='max-w-[1242px] mx-auto'>
            <div className='text-center py-8 text-slate-300'>
                <h2 className='font-3xl'>PRICING</h2>
                <h3 className='text-5xl font-bold text-white py-8'>The right price  for your research</h3>
                <p className='text-3xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati perferendis dolor sapiente adipisci, officia, nihil molestiae deserunt itaque consequatur dicta aliquam iure quos tenetur. Optio quas voluptate inventore ratione eum.</p>
            </div>

            <div className='grid md:grid-cols-2'>
                <div className='bg-white text-slate-900 m-4 p-8 rounded-xl shadow-2xl relative'>
                    <span className='uppercase px-3 py-1 bg-indigo-200 text-indigo-900 rounded-2xl text-sm'>Standard</span>
                    <div>
                        <p className='text-6xl font-bold py-4 flex '>$49 <span className='text-xl text-slate-500 flex flex-col justify-end'>/mo</span></p>
                    </div>
                    <p className='text-2xl py-8 text-slate-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <div className='text-2xl '>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor sit amet</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor sit</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor sit</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor</p>
                        <button className='w-full py-4 bg-indigo-600 px-6 rounded text-white :w-[60%] my-4'>Get Started</button>
                        
                    </div>
                </div>

                 <div className='bg-white text-slate-900 m-4 p-8 rounded-xl shadow-2xl relative'>
                    <span className='uppercase px-3 py-1 bg-indigo-200 text-indigo-900 rounded-2xl text-sm'>Premium</span>
                    <div>
                        <p className='text-6xl font-bold py-4 flex '>$99 <span className='text-xl text-slate-500 flex flex-col justify-end'>/mo</span></p>
                    </div>
                    <p className='text-2xl py-8 text-slate-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <div className='text-2xl '>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor sit amet</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor sit</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor sit</p>
                        <p className='flex py-4 '><CheckIcon className="w-8 mr-5 text-green-600"/>Lorem, ipsum dolor</p>
                        <button className='w-full py-4 bg-indigo-600 px-6 rounded text-white :w-[60%] my-4'>Get Started</button>
                        
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Pricing
