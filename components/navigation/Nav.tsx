import React from 'react'
import { IoMdSearch } from "react-icons/io";
import { LuShoppingCart } from "react-icons/lu";
import { FaRegCircleUser } from "react-icons/fa6";
import { IoMenu } from "react-icons/io5";
import Link from 'next/link';

const Nav = () => {
  return (
    <div className='bg-white w-full shadow-lg text-black p-6 md:py-6 md:px-12  flex justify-between items-center'>
      <div className='flex justify-center items-center gap-4'>

      <div className='flex items-center gap-3'>
      <span className='text-4xl md:hidden'><IoMenu /></span>
        <h1 className='text-2xl font-extrabold '> SHOP.CO</h1>
      </div>


      <div className='hidden md:block'>
        <ul className='flex gap-2'>
          <li><Link href="/carts" className='hover:bg-gray-200 px-3 py-1 rounded-md transition duration-500'>Shop</Link></li>
          <li><Link href="/Category" className='hover:bg-gray-200 px-3 py-1 rounded-md transition duration-500'>On Sale</Link></li>
          <li><Link href="/product" className='hover:bg-gray-200 px-3 py-1 rounded-md transition duration-500'>New Arrivals</Link></li>
          <li><Link href="/" className='hover:bg-gray-200 px-3 py-1 rounded-md transition duration-500'>Brands</Link></li>
        </ul>
      </div>
      </div>


      <div className='hidden md:block bg-gray-200 rounded-full flex flex-1 mx-8 '>
        <div className='flex justify-center items-center gap-3 py-3 px-6'>
          <span className='text-xl text-gray-500'><IoMdSearch /></span>
          <input type="text" placeholder='Search for products...' className='bg-gray-200 w-full outline-none' />
        </div>
      </div>

      <div className='flex gap-3'> 
        <span className='text-2xl md:hidden'>
        <IoMdSearch />
        </span>
        <span className='text-2xl'>
        <LuShoppingCart />
        </span>
        <span className='text-2xl'>
        <FaRegCircleUser />
        </span>
      </div>
    </div>
  )
}

export default Nav
