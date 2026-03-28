import React from 'react'

const Card = () => {
  return (
    <div className='h-full flex flex-col items-start justify-end gap-8 rounded-4xl relative'>
        
        <img src="https://i.pinimg.com/736x/6e/a0/28/6ea028aaa40ea0f63fa5675f2e5edc69.jpg" alt="" className='w-full h-full object-cover rounded-4xl'/>
        <div className='bg-white rounded-[50%] w-8 h-8 flex items-center justify-center text-lg font-bold absolute top-10 left-5'>1</div>
        <div className="absolute bottom-4 left-4 right-4 
                  bg-white/10 backdrop-blur-md 
                  border border-white/20 
                  rounded-xl p-4 text-white"> 
            <h2 className="font-semibold">Orbit V3</h2>
            <p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, quidem?</p>

        </div>
        
    </div>
  )
}

export default Card
