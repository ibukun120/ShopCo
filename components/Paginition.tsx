import React from 'react'
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

{/* <FaArrowRight /> */}
const Paginition = () => {
  return (
    <div className='py-4'>
      <div className='flex md:justify-between text-xs'>
        <button className='flex justify-center items-center py-2 px-4 rounded-xl gap-2 border border-gray-900'>
          <span><FaArrowLeft /></span>
          <span>Previous</span>
        </button>

        <div className='flex justify-center items-center gap-2'>
          <button className='py-2 px-4 bg-slate-200 rounded-lg'>1</button>
          <button className='py-2 px-4 bg-slate-200 rounded-lg'>2</button>
          <button className='py-2 px-4 bg-slate-200 rounded-lg hidden md:block'>3</button>
          <button className='py-2 px-4 bg-slate-200 rounded-lg'>..</button>
          <button className='py-2 px-4 bg-slate-200 rounded-lg hidden md:block'>8</button>
          <button className='py-2 px-4 bg-slate-200 rounded-lg'>9</button>
          <button className='py-2 px-4 bg-slate-200 rounded-lg'>10</button>
        </div>


        <button className='flex justify-center items-center py-2 px-4 rounded-xl gap-2 border border-gray-900'>
          <span>Next</span>
          <span><FaArrowRight /></span>
        </button>

      </div>
    </div>
  )
}

export default Paginition
