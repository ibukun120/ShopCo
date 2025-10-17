import Product from '@/components/Product';
import Image from 'next/image';
import Link from 'next/link'
import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
import Button from '@/components/Button'
import ReviewTwo from '@/components/ReviewTwo';
import Pics from '@/components/Pics';
// import SideMenu from '@/components/SideMenu';

const page = () => {
  return (
    <section className='bg-white text-black px-8 w-full'>
      <div>
        <div className='flex  space-x-8 py-8 text-gray-600'>
          <div className='flex justify-center items-center space-x-2'><Link href='/'>Home</Link> <span><IoIosArrowForward /></span></div>
          <div className='flex justify-center items-center space-x-2'><Link href='/'>Shop</Link> <span><IoIosArrowForward /></span></div>
          <div className='flex justify-center items-center space-x-2'><Link href='/'>Men</Link> <span><IoIosArrowForward /></span></div>
          <div className='flex justify-center items-center space-x-2'><Link href='/'>T-shirt</Link> <span><IoIosArrowForward /></span></div>
        </div>

        <div className=' md:flex justify-center items-center mb-24 place-content-evenly w-full'>
            <div className= 'md:flex justify-center  md:w-1/2'>
          <div className='flex justify-center items-center'>
            <Image src='/images/image1.png' alt='top' width={400} height={200} className='md:h-[30rem] md:w-[28rem]'/>
          </div>

          <div className='flex space-x-6 my-8 md:flex-col justify-center items-center md:gap-4'>
          <Image src='/images/image2.png' alt='top' width={250} height={200} className='md:h-36 md:w-40'/>
          <Image src='/images/image5.png' alt='top' width={250} height={200} className='md:h-36 md:w-40'/>
          <Image src='/images/image6.png' alt='top' width={250} height={200} className='md:h-36 md:w-40'/>
          </div>
        </div>



        <div className='md:w-1/2'>
          <div className='space-y-2'>
            <h1 className='text-4xl uppercase font-bold'>one life graphic t-shirt</h1>
            
            <div className='flex gap-5 items-center'>
              <h3 className='text-2xl font-bold '>$230</h3>
              <h3 className='text-2xl font-bold text-gray-400'>$300</h3>
              <span className='bg-red-100 py-1 px-4 rounded-full text-xl text-red-400'>-40%</span>
            </div>

            <p className='text-gray-600 text-sm border border-b-black border-r-0 border-l-0 border-t-0 pb-6'>This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and styles.</p>

            <div className='border border-b-black border-r-0 border-l-0 border-t-0 py-6 space-y-3'>
              <p className='text-gray-600 text-2xl'>Select color</p>
              <div className='flex gap-6'>
                <span className='w-10 h-10 flex items-center justify-center text-2xl rounded-full bg-pink-800'>x</span>
                <span className='w-10 h-10 flex items-center justify-center text-2xl rounded-full bg-green-800'>x</span>
                <span className='w-10 h-10 flex items-center justify-center text-2xl rounded-full bg-blue-800'>x</span>
              </div>
            </div>

            <div className='border border-b-black border-r-0 border-l-0 border-t-0 py-6 space-y-3'>
              <p className='text-gray-600 text-2xl'>choose Size</p>
              <div className='flex gap-3 justify-between md:justify-start'>
                <button className='bg-gray-300 text-gray-600 py-2 px-3 md:px-6 rounded-full'>Small</button>
                <button className='bg-gray-300 text-gray-600 py-2 px-3 md:px-6 rounded-full'>Medium</button>
                <button className='bg-black text-white py-2 px-3 md:px-6 rounded-full'>Large</button>
                <button className='bg-gray-300 text-gray-600 py-2 px-3 md:px-6 rounded-full'>X-Large</button>
              </div>
            </div>

            <div className='flex items-center justify-between gap-6 pt-3'>
              <div className='flex bg-gray-300 text-xl px-4 rounded-full gap-6'>
                <button>+</button>
                <button>1</button>
                <button>-</button>
              </div>

              <button className='flex flex-1 py-2 rounded-full  bg-black text-white items-center justify-center'>Add to Cart</button>
            </div>
          </div>
        </div>

            </div>



            <Product/>
            
            <div className='md:space-y-8'>
              <div className='flex flex-col md:flex-row gap-6'>
                <ReviewTwo long={'1/2'}/>
                <ReviewTwo long={'1/2'}/>
              </div>

              <div className='flex flex-col md:flex-row gap-6 space-y-6 md:space-y-0'>
                <ReviewTwo long={'1/2'}/>
                <ReviewTwo long={'1/2'}/>
              </div>

              <div className='flex flex-col md:flex-row gap-6'>
                <ReviewTwo long={'1/2'}/>
                <ReviewTwo long={'1/2'}/>
              </div>

              <div className='flex justify-center items-center'>
                <Button bgcolor={'bg-white'} text={'Learn More Review'} textcolor={'text-black'}/>
              </div>
            </div>


            <div>
              <div className='flex overflow-auto justify-center items-start gap-6'>
                <Pics imageLink='/images/Frame12.png' title='Polo with Contrast Trim' price={212}/>
                <Pics imageLink='/images/Frame11.png' title='Polo with Contrast Trim' price={212}/>
                <Pics imageLink='/images/Frame10.png' title='Polo with Contrast Trim' price={212}/>
                <Pics imageLink='/images/Frame9.png' title='Polo with Contrast Trim' price={212}/>
              </div>
            </div>

          
        </div>
    </section>
  )
}

export default page
