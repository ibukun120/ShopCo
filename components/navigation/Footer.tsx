import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import Link from 'next/link';

const Footer = () => {
  return (
    <div className=''>
      <div className='bg-white px-4 md:px-0 relative'>
        <div className='bg-black text-white p-4 md:w-3/4 mx-auto rounded-lg flex md:flex-row flex-col items-center justify-between space-y-8  '>
          <div className='md:w-2/5'>
             <h1 className='text-4xl md:text-5xl uppercase font-bold'>stay upto date about our latest offers</h1>
          </div>

          <div className='md:w-1/2 flex flex-col space-y-6 items-center'>
            <input type="text" className='w-full px-6 py-4 rounded-full md:w-1/2' placeholder='Enter your email address' />
            <button className='w-full text-center bg-white text-black font-bold py-4 rounded-full md:w-1/2'>Subscribe to Newsletter</button>
          </div>
        </div>
      </div>


      <div className='w-full h-[60vh] bg-slate-200 flex justify-center items-center text-black'>
        <div className='container  p-4 md:flex md:space-x-12 justify-center items-center'>

          <div className='md:w-1/5'>
            <h1 className='text-4xl font-extrabold uppercase mb-4'>shop.co</h1>
            <p className='text-gray-500'>We have clothes that suits your style and which you&apos;re proud to wear. From woman to man.</p>

            <div className='flex space-x-6 mt-4'>
            <Link href='/' className='bg-white border border-black p-2 flex items-center justify-center rounded-full text-xl'><FaTwitter /></Link>
            <Link href='/' className='bg-white border border-black p-2 flex items-center justify-center rounded-full text-xl'><FaFacebookF /></Link>
            <Link href='/' className='bg-white border border-black p-2 flex items-center justify-center rounded-full text-xl'><FaInstagram /></Link>
            <Link href='/' className='bg-white border border-black p-2 flex items-center justify-center rounded-full text-xl'><FaGithub /></Link>
          </div>
          </div>
          
          

          <div className='w-4/5'>

          <div className='mt-4 md:flex'>
            {/* overall */}

            <div className='flex md:w-1/2'>
                <div className='space-y-2 w-1/2'>
                    <p className='text-2xl uppercase font-medium'>company</p>
                    <ul className='text-gray-500 space-y-2'>
                      <Link href='/' className='hover:underline'><li>About</li></Link>
                      <Link href='/' className='hover:underline'><li>Features</li></Link>
                      <Link href='/' className='hover:underline'><li>career</li></Link>
                      <Link href='/' className='hover:underline'><li>career</li></Link>
                    </ul>
                </div>


                <div className='space-y-2 w-1/2'>
                    <p className='text-2xl uppercase font-medium'>company</p>
                    <ul className='text-gray-500 space-y-2'>
                      <Link href='/' className='hover:underline'><li>About</li></Link>
                      <Link href='/' className='hover:underline'><li>Features</li></Link>
                      <Link href='/' className='hover:underline'><li>Works</li></Link>
                      <Link href='/' className='hover:underline'><li>career</li></Link>
                    </ul>
                </div>
            </div>

            <div className='flex md:w-1/2'>
              {/* second */}

              <div className='space-y-2 w-1/2'>
                    <p className='text-2xl uppercase font-medium'>company</p>
                    <ul className='text-gray-500 space-y-2'>
                      <Link href='/' className='hover:underline'><li>About</li></Link>
                      <Link href='/' className='hover:underline'><li>Features</li></Link>
                      <Link href='/' className='hover:underline'><li>Works</li></Link>
                      <Link href='/' className='hover:underline'><li>career</li></Link>
                    </ul>
                </div>


                <div className='space-y-2 w-1/2'>
                    <p className='text-2xl uppercase font-medium'>company</p>
                    <ul className='text-gray-500 space-y-2'>
                      <Link href='/' className='hover:underline'><li>About</li></Link>
                      <Link href='/' className='hover:underline'><li>Features</li></Link>
                      <Link href='/' className='hover:underline'><li>Works</li></Link>
                      <Link href='/' className='hover:underline'><li>career</li></Link>
                    </ul>
                </div>

            </div>

          </div>

          </div>
        </div>

      </div>

      
    </div>
  )
}

export default Footer
