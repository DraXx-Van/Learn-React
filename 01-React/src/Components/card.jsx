import React from 'react'

const card = (props) => {
    let {name,age} = props;
    console.log(name,age);
  return (
    <div className='card'>
        <h1>{name}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, veniam?</p>
        <button>Follow</button>
    </div>
  )
}

export default card
