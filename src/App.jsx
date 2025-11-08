import React, { useState } from 'react'

const App = () => {
  const [color, setColor]=useState("#000000ff");
  const[label, setlabel]=useState("#ffff")
  function handleColor(e){
        setColor(e.target.value)
  }

  return (
    <div className='color-pick'  style={{background:color}}>
      <h1>Color Picker</h1>
      <div className="color-display" >
        <p>Select Color: {color}</p>
        <label> Select a Color: </label>
        <input type="color" value={color} onChange={handleColor} />
      </div>
    </div>
  )
}

export default App
