import Image from 'next/image'
import React from 'react'
import { RiDeleteBinFill } from "react-icons/ri";





interface props{
  link: string,
  title:string,
  size:string,
  color: string,
  price: number
}

const Cart = ({link, title, size, color, price}:props) => {
  return (
    <div>
      <div className='flex flex-row justify-between items-center'>
        <div className='flex gap-3'>
          <Image src={link} alt='picture' width={140} height={80}/>
          <div className='space-y-2'>
            <h1 className='font-bold'>{title}</h1>
            <p className='font-xs text-gray-500'>Size:{size}</p>
            <p className='font-xs text-gray-500'>Color:{color}</p>
            <h2 className='font-bold text-xl'>${price}</h2>
          </div>
        </div>


        <div className='space-y-16'>
          <p className='text-2xl text-red-500 flex items-center justify-end'><RiDeleteBinFill /></p>

          <div className='flex bg-gray-200 rounded-xl'>
            <button className='md:py-2 md:px-4 px-2 py-1'>-</button>
            <button className='md:py-2 md:px-4 px-2 py-1'>1</button>
            <button className='md:py-2 md:px-4 px-2 py-1'>+</button>
          </div>
        </div>
      </div>

      
    </div>
  )
}

export default Cart