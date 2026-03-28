import React from 'react'
import Card from './Components/card'
import Section1 from './Components/Hero/Section1';

const App = () => {

    const arr = [{name:"draxx"},{name:"smith"},{name:"Yug"}];
  return (
    <div className='parent'>
        {arr.map((el)=>{
            return <Card name={el.name}/>
        })}
        <Section1 />
    </div>
  )
}

export default App
