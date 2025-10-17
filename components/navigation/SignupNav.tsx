import Link from 'next/link'
import React from 'react'

const SignupNav = () => {
  return (
    <div className='w-full bg-black text-white py-4 text-sm flex items-center justify-center md:text-lg'>
      <h1 className=''>Sign up and get 20% off to your first order.
        <span className='underline'>
          <Link href='/'>Sign Up Now</Link>
        </span>
      </h1>

      <h2 className='text-xl absolute right-24 hidden md:block'>X</h2>
      
    </div>
  )
}

export default SignupNav
