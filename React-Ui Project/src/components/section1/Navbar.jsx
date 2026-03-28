import React from 'react'
import Button from './Button'

const Navbar = () => {
  return (
    <div className='bg-neutral-900 flex px-8 py-4 justify-between items-center '>
      <a href="" className='text-m uppercase bg-gray-400 text-white rounded-full px-4 py-2 tracking-wider '>Target audience</a>
      <div>
        <Button name="Contact"/>
        <Button name="Login" />
      </div>
    </div>
  )
}

export default Navbar
