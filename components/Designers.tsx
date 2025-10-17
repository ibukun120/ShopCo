import Image from 'next/image'
import React from 'react'

const logos = [
  {
    id: 1,
    src: 'calvin.png'
  },
  {
    id: 2,
    src: 'gucci.png'
  },
  {
    id: 3,
    src: 'prada.png'
  },
  {
    id: 3,
    src: 'vector.png'
  },
  {
    id: 4,
    src: 'versace.png'
  },
  {
    id: 5,
    src: 'zara.png'
  }
]

const Designers = () => {
  return (
    <div>
      {logos.map((logo)=>
        <div className='flex gap-8' key={logo.id}>
          <Image
          src={`/images/${logo.src}`}
          width={200}
          height={33}
          key={logo.id}
          alt='design'
          />
        </div>
      )}
    </div>
  )
}

export default Designers
