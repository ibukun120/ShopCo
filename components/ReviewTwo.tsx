import React from 'react'



interface props {
  long: string
}

const ReviewTwo = ({long}: props) => {
  return (
    <div>
      <div className={`${long} p-8 space-y-4 border border-black text-gray-600 rounded-2xl`}>
            <div className='space-y-2'>
              <div>⭐⭐⭐⭐⭐</div>
              <h1 className='text-black font-bold'>Sarah M. ✅</h1>
              <p>&quot;I&apos;m blown away by the quality and style of the clothes i received from shop.co. From casual wear to elegant dresses, every piece I&apos;ve bought has exceeded my expectations.&quot;</p>
            </div>

            <p>Posted on August 15, 2023.</p>
      </div>
    </div>
  )
}

export default ReviewTwo
