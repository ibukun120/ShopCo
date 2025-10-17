import Button from '@/components/Button';
import Color from '@/components/Color';
import Paginition from '@/components/Paginition';
import Pics from '@/components/Pics';
import SideMenu from '@/components/SideMenu';
import Image from 'next/image';
import Link from 'next/link'
import React from 'react'
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";

const page = () => {
  return (
    <div className='text-black px-4 md:px-12 w-full md:flex justify-center gap-6'>

<div className=' md:w-1/4'>
      <div className='flex items-center gap-4'>
        <div className='py-4'>
          <Link href='/' className='flex gap-4 text-gray-500 items-center'>
          <p>Home</p>
          <span><IoIosArrowForward /></span>
          </Link>
        </div>

        <p className='text-gray-900'>Casual</p>
      </div>



      {/* the big body */}
      <div className='rounded-2xl border border-black'>
        <div className='p-4 flex items-center justify-between'>
          <p>Filters</p>
          <span className='text-gray-500'><IoIosArrowForward /></span>
        </div>
        <hr/>

        <div className='p-4'>
          <SideMenu text={'T-shirts'}/>
          <SideMenu text={'Shorts'}/>
          <SideMenu text={'Shirts'}/>
          <SideMenu text={'Hoodies'}/>
          <SideMenu text={'Jeans'}/>
        </div>
        <hr/>


        <div className='p-4'>
          <div className='flex items-center justify-between'>
            <p className='text-2xl font-bold text-black'>Price</p>
            <span className='text-black'><IoIosArrowUp /></span>
          </div>

          <div className='flex flex-col justify-center items-center'>
            <Image src='/images/Group6.png' width={200} height={200} alt='image'/>
            <div className='flex gap-24'>
              <p>$50</p>
              <p>$200</p>
            </div>
          </div>
        </div>
        <hr/>


        <div className='p-4 space-y-8'>
            <div className='flex items-center justify-between'>
                <p className='text-2xl font-bold text-black'>Colors</p>
                <span className='text-black'><IoIosArrowUp /></span>
              </div>

              <div className='flex flex-col gap-4'>
                <div className='flex items-center justify-between w-full'>
                  <Color background={'bg-green-500'}/>
                  <Color background={'bg-red-500'}/>
                  <Color background={'bg-yellow-500'}/>
                  <Color background={'bg-orange-500'}/>
                  <Color background={'bg-blue-300'}/>
                </div>

                <div className='flex items-center justify-between w-full'>
                <Color background={'bg-blue-500'}/>
                <Color background={'bg-purple-500'}/>
                <Color background={'bg-pink-500'}/>
                <Color background={'bg-white-500'}/>
                <Color background={'bg-gray-800'}/>
                </div>
              </div>
        </div>
        <hr/>



        <div className='p-4'>
          <div className='flex items-center justify-between'>
            <p className='text-2xl font-bold text-black'>Size</p>
            <span className='text-black'><IoIosArrowUp /></span>
          </div>


          <div className='space-y-4'>
            <div className='flex gap-4'>
            <Button text={'XX-Small'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            <Button text={'X-Small'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            </div>
            <div className='flex gap-4'>
            <Button text={'Small'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            <Button text={'Mediun'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            </div>
            <div className='flex gap-4'>
            <Button text={'Large'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            <Button text={'X-Large'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            </div>
            <div className='flex gap-4'>
            <Button text={'XX-Large'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            <Button text={'3X-Large'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>
            </div>
            <Button text={'4X-Large'} textcolor={'text-gray-900 text-xs'} bgcolor={'bg-gray-100'}/>

          </div>



          
        </div>
        <hr/>




        <div className='p-4 space-y-4'>
          <div className='flex items-center justify-between'>
            <p className='text-2xl font-bold text-black'>DressStyle</p>
            <span className='text-black'><IoIosArrowUp /></span>
          </div>


          <div>
            <SideMenu text={'Casual'}/>
            <SideMenu text={'Formal'}/>
            <SideMenu text={'Party'}/>
            <SideMenu text={'Gym'}/>
          </div>

          <div className='flex items-center justify-center'>
          <Button bgcolor={'bg-gray-900'} text={'Apply Filter'} textcolor={'text-white font-bold'}/>
          </div>
        </div>



      </div>




    </div>


    <div className='md:w-3/4 py-12'>
      <div className='flex md:justify-between items-center gap-2 md:gap-0'>
        <h1 className='md:text-2xl font-bold'>Casual</h1>

      

        <div className='flex gap-2 items-center'>
          <h1 className='text-gray-500'>Showing 1 to 10 0f 100 Products <span className='hidden md:inline'>Sort by:</span></h1>
          <div className='flex items-center gap-2 '>
            <h4 className='hidden md:inline'>Most Popular</h4>
            <span className='hidden md:inline text-xl'><IoIosArrowDown /></span>
          </div>
        </div>
      </div>
      <hr/>



      <div className='grid grid-cols-2 md:grid-cols-3 gap-4 py-4'>
        <Pics imageLink='/images/Frame13.png' price={145}  title='Gradient Graphic T-Shirt'/>
        <Pics imageLink='/images/Frame14.png' price={180}  title='Polo with Tipping Details'/>
        <Pics imageLink='/images/Frame15.png' price={120}  title='Blacked Stripped T-Shirt'/>
        <Pics imageLink='/images/Frame16.png' price={240}  title='Skinny Fit Jean'/>
        <Pics imageLink='/images/Frame17.png' price={240}  title='Checkered Shirt'/>
        <Pics imageLink='/images/Frame18.png' price={130}  title='Sleeved Striped T-Shirt'/>
        <Pics imageLink='/images/Frame19.png' price={212}  title='Vertical Striped Shirt'/>
        <Pics imageLink='/images/Frame20.png' price={145}  title='Courage Graphic T-Shirt'/>
        <Pics imageLink='/images/Frame21.png' price={80}  title='Loose Fit Bermuda Short'/>
      </div>
      <hr/>

      <Paginition/>
    </div>
    


    </div>
  )
}

export default page
