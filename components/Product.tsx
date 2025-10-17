import React from 'react'
import { TbFiltersFilled } from "react-icons/tb";
import { IoIosArrowDown } from "react-icons/io";

const Product = () => {
  return (
    <div>
      <div>



        <div className='flex justify-between py-4'>
          <h1 className='text-xl font-bold'>All Reviews <span className='text-gray-500 text-sm'>(451)</span></h1>

          <div className='flex gap-2 justify-center items-center'>
            <p className='bg-gray-300 p-3 rounded-full'><TbFiltersFilled /></p>
            <div className='md:flex justify-center items-center hidden gap-2 px-4 py-2 rounded-full bg-gray-300'>
              <h2>Latest</h2>
              <h2><IoIosArrowDown /></h2>
            </div>
            <h2 className='py-2 px-4 rounded-full bg-black text-white text-sm'>Write a Review</h2>
          </div>
        </div>



      </div>
    </div>
  )
}

export default Product
