import React from 'react'
import { IoIosArrowForward } from "react-icons/io";


interface SideMenuProps{
  text: string
}


const SideMenu = ({text}: SideMenuProps) => {
  return (
    <div className='flex justify-between text-gray-500 p-2'>
      <h1>{text}</h1>
      <span><IoIosArrowForward /></span>
    </div>
  )
}

export default SideMenu
