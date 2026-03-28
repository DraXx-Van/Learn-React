import React from 'react'

const Button = (props) => {
  return (
    <>
        <button className='uppercase 
        bg-gray-200 
        px-4 py-2 
        rounded-full 
        text-xs mx-1
        font-semibold
        hover:cursor-pointer
        hover:bg-gray-300
        tracking-wider
        transition-all ease-linear duration-100'>{props.name}</button>
    </>
  )
}

export default Button
