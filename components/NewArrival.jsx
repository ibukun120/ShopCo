import Image from 'next/image'
import React from 'react'

const products = [
  {
    src: 'Frame32.png',
    id: 1,
    desc: 'T-shirt with Tape Details',
    price: '120'

  },
  {
    src: 'Frame33.png',
    id: 2,
    desc: 'Skinny Fit Jeans',
    price: '240'

  },
  {
    src: 'Frame34.png',
    id: 3,
    desc: 'Checkered Shirt',
    price: '180'

  },
  {
    src: 'Frame38.png',
    id: 4,
    desc: ' ',
    price: '120'

  }
]

const NewArrival = () => {
  return (
    <div className='w-[90vh] mx-auto'>
      {products.map((product)=>
      (<div key={product.id} className='w-/4 flex flex-row gap-6 overflow-auto'>
        <Image src={`/images/${product.src}`} alt='image' />
        <h1>{product.desc}</h1>
         <p>${product.price}</p> 
      </div>)
      )}
    </div>
  )
}

export default NewArrival
