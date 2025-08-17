import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {

const navigate =useNavigate()


  return (
    <div className='px-4 sm:px-100 xl:px-50 relative inline-flex flex-col w-full
     justify-center bg-[url(/gradientBackground.png)] bg-cover bg-no-repeat min-h-screen mt-7'>
      
<div className='text-center mb-4'> 
   <h1 className='text-2xl sm:text-5xl mt-4 md:text-6xl 2xl:text-7xl font-semibold mx-auto leading-[1.2]'>Generate exceptional content <br/>
   <span className='text-primary'>using AI tools</span></h1>
   <p className='mt-1 max-w-xs  sm:max-w-lg xl:max-w-xl mx-auto
    max-sm:text-xs text-gray-500'>Empower your creative process with cutting-edge AI utilities.
     Compose, visualize, and enhance your efficiency.</p>
</div>
<div className=' mt-0 flex flex-wrap justify-center  gap-3 text-xm max-sm:text-xs'>
    <button onClick={()=>navigate('/ai')} className='bg-primary text-white px-3 py-1.5 rounded-lg border
     border-gray-300 hover:scale-102 active:scale-95 transition cursor-pointer'>Create now</button>
    <button className='bg-white px-3 py-1.5 rounded-lg border
    border-gray-300 hover:scale-102 active:scale-95 transition cursor-pointer'>View demo</button>
</div>
<div className='flex items-center gap-2 mt-2 mx-auto text-gray-500'> 
    <img src={assets.user_group} alt='' className='h-5'/>Used by over 10k users
</div>

    </div>
  )
}

export default Hero
