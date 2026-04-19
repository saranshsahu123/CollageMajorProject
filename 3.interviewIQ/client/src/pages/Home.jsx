import React from 'react'
import Navbar from '../components/Navbar'
import { motion } from "framer-motion"
import { useSelector } from 'react-redux'
import {
  BsRobot,
  BsMic,
  BsClock,
  BsBarChart,
  BsFileEarmarkText
} from "react-icons/hi"
import { HiSparkles } from 'react-icons/hi'

function Home() {
  const { userData } = useSelector((state) => state.user)
  return (
    <div className='min-h-screen bg-[#f3f3f3] flex flex-col '>
      <Navbar />
      <div className='flex-1 px-6 py-20'>
        <div className='flex justify-center mb-6'>
          <div className='bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-full flex items-center gap-2'>
            <HiSparkles size={16} className='bg-green-50 text-green-600' />
            AI Powerd Smart InterView Platform
          </div>

          <div className='text-center mb-28'>
<motion.h1 className='text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mx-auto'> 

  Practice Interviews with
  <span className='relative inline-block'>
    <span className=''>

    </span>
  </span>
</motion.h1>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Home
