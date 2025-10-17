import React from 'react'
import Cart from '@/components/Cart';
import { IoIosArrowForward } from "react-icons/io";
import Link from 'next/link'

const page = () => {
  return (
    <div className='text-black px-3 md:px-12 space-y-8'>
      <div className='flex items-center gap-4'>
        <div className='py-4'>
          <Link href='/' className='flex gap-4 text-gray-500 items-center'>
          <p>Home</p>
          <span><IoIosArrowForward /></span>
          </Link>
        </div>
        <p className='text-black'>Cart</p>
      </div>

      <h1 className='text-4xl uppercase font-extrabold '>your cart</h1>


      <div className='flex flex-col md:flex-row md:space-x-10'>
      <div className='space-y-4 p-2 border border-gray-400 rounded-xl w-full md:w-3/5'>
      
      <div className='p-3'>
      <Cart
      title={'Gradient Graphic T-Shirt'}
      size={'Large'}
      color={'White'}
      link={'/images/Frame13.png'}
      price={145}
      />
      </div>
      <hr/>

      
      <div className='p-3'>
      <Cart
      title={'Checkered Shirt'}
      size={'Medium'}
      color={'Red'}
      link={'/images/Frame17.png'}
      price={180}
      />
      </div>
      <hr/>



      <div className='p-3'>
      <Cart
      title={'Skinny Fit Jeans'}
      size={'Large'}
      color={'Blue'}
      link={'/images/Frame16.png'}
      price={240}
      />
      </div>
      



      </div>

      
      <div className='p-4 space-y-6 md:w-2/5 border border-gray-400 rounded-xl'>
        <div className='space-y-6'>
          <h1 className='font-bold text-3xl'>Order Summary</h1>
          <div className='text-gray-500 text-xl flex justify-between items-center'>
            <p>Subtotal</p>
            <span className='font-bold text-black'>$565</span>
          </div>
          <div className='text-gray-500 text-xl flex justify-between items-center'>
            <p>Discount (-20%)</p>
            <span className='text-red-600 text-xl font-bold'>-$113</span>
          </div>
          
          <div className='text-gray-500 text-xl flex justify-between items-center'>
            <p>Delivery Fee</p>
            <span className='font-bold text-black'>$15</span>
          </div>
          <hr/>


          <div className='text-gray-500 text-xl flex justify-between items-center'>
            <p>Total</p>
            <span className='font-bold text-black'>$467</span>
          </div>
        </div>




        <div className='flex justify-between items-center space-x-4'>
          <input type="text" placeholder='Add Promo Code' className='flex-1 py-3 outline-none px-4 bg-gray-200 rounded-full'/>
          <button className='px-8 py-3 rounded-full bg-black text-white'>Apply</button>
        </div>

        <div>
          <button className='w-full bg-black text-white py-4 rounded-full'>Go to Checkout</button>
        </div>
      </div>
      
      </div>

      
    </div>
  )
}

export default page
