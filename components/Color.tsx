import React from 'react'



interface props{
  background: string
}

const Color = ({background}:props) => {
  return (
    <span className={`${background} p-4 rounded-full border border-black`}>

    </span>
  )
}

export default Color
