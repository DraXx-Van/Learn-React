import React from 'react'
import Navbar from './Navbar'
import 'remixicon/fonts/remixicon.css'
import Card from './Card'

const Hero = () => {
  return (
    <div className='h-screen flex flex-col'>
      <Navbar/>
      <div className='flex flex-col px-4 md:px-8 gap-2 flex-1 md:flex-row py-8'>
        <div className='flex flex-col justify-between gap-5 max-w-md'>
          <div className='flex flex-col gap-8'>
            <h1 className='text-5xl md:text-3xl font-bold lg:text-6xl'>Prospective <br />Costumer <br />Segmentation</h1>
            <p className='lg:text-lg'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id illum cum nostrum inventore, odit reiciendis quis sapiente excepturi eveniet aperiam.</p>
          </div>
          <i className="ri-arrow-right-up-line text-8xl border-t-2 border-t-neutral-900"></i>
        </div>
        <div className='flex-1 p-4 grid grid-cols-1 md:grid-cols-3 gap-4 h-full'>
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </div>
  )
}

export default Hero
