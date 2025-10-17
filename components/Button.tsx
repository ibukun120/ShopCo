import React from 'react'

interface ButtonProps{
  bgcolor: string,
  textcolor: string,
  text: string
}

const Button = ({bgcolor, textcolor, text}: ButtonProps) => {
  return (
    <button 
    className={`${bgcolor} ${textcolor} rounded-full flex justify-center items-center border border-black px-6 py-2`}>
      {text}
    </button>
  )
}

export default Button
