import React from 'react'
import { AiToolsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'

const AiTools = () => {
    const navigate = useNavigate()
    const { user } = useUser()
    
    return (
        <div className='px-3 sm:px-20 xl:px-32 my-14'>
            <div className='text-center'>
                <h2 className='text-slate-700 text-2xl sm:text-3xl font-semibold'>Powerful AI Tools</h2>
                <p className='text-gray-500 max-w-md mx-auto text-sm mt-2'>
                    Everything you need to create, enhance, and optimize 
                    your content with cutting-edge AI-technology
                </p>
            </div>
            <div className='flex flex-wrap mt-4 justify-center gap-3'>
                {AiToolsData.map((tool, index) => (
                    <div 
                        key={index} 
                        className='p-2 max-w-[160px] rounded-sm bg-white shadow-xs border border-gray-100 hover:translate-y-0.5 transition-all duration-200 cursor-pointer' 
                        onClick={() => user && navigate(tool.path)}
                    >
                        <tool.Icon 
                            className='w-8 h-8 p-1.5 text-white rounded-lg' 
                            style={{ background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})` }} 
                        />
                        <h3 className='mt-3 mb-1.5 text-sm font-semibold'>{tool.title}</h3>
                        <p className='text-gray-400 text-xs'>{tool.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AiTools