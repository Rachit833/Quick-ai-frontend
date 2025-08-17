
import React from 'react'
import { PricingTable } from '@clerk/clerk-react'

const Plan = () => {
  return (
    <div className='max-w-4xl mx-auto mt-8 px-4 sm:px-6 lg:px-8'>
      <div className='text-center mb-8'>
        <h2 className='text-slate-700 text-2xl sm:text-3xl font-semibold'>
          Choose Your Plan
        </h2>
        <p className='text-gray-500 mt-3 max-w-lg mx-auto text-base'>
          Start for free and scale up as you grow. Find the perfect plan for your content creation needs.
        </p>
      </div>

      <div className="mt-6">
        <div className="max-sm:mx-55 flex flex-col gap-3">
          <PricingTable />
        </div>
      </div>
    </div>
  )
}

export default Plan