import React from 'react'
import Image from "next/image";


interface props{
  imageLink: string,
  title: string,
  price: number,
}

// discount?: number,
  // pers?: number

const Pics = ({imageLink, title, price}:props) => {
  return (
    <div>
      <div className="mt-8 space-y-4 px-6 md:px-0 text-gray-900 w-full">
        <Image src={imageLink} alt='image' width={400} height={350} className="w-full" />
        <h1 className="font-bold">{title}</h1>


        <div className='flex items-center gap-2'>
        <h1>⭐⭐⭐⭐⭐</h1>
        <span className='text-sm'>4.5/5</span>
        </div>


        <div className='flex gap-3'>
          <p className="text-xl font-bold">${price}</p>
          <span className='text-gray-500 font-bold text-xl'>$34</span>
          <span className='text-sm text-red-500 bg-red-200 py-1 px-4 rounded-full'>-24%</span>
        </div>
        

        {/* Vertical Striped Shirt
        /images/Frame3.png
        $212 */}
        </div>
    </div>
  )
}

export default Pics;
