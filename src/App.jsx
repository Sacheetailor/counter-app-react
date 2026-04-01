import React, { useState,useRef, useEffect } from 'react'
import './App.css'

const App = () => {
  const [count , setCount] = useState(1);
  const inputRef = useRef(null)

  const Addition = ()=> {
    let value = Number(inputRef.current.value) || 1;
    let newcount = count + value;
    setCount(newcount);
    localStorage.setItem('count' , JSON.stringify(newcount));
  }

  const subtraction = ()=>{
    let value = Number(inputRef.current.value) || 1;
    let newcount = count > 1 ? count - value : 1;
    setCount(newcount);
    localStorage.setItem('count', JSON.stringify(newcount));
  }


  useEffect(() =>{
    let oldcount = JSON.parse(localStorage.getItem('count'))||1;
    setCount(oldcount);
  },[])
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-6">
            <div className='counter-app'>
              <h2 style={{ textAlign: "center", margin: "15px" }}>Counter Application</h2>
              <center>
                <input type="number" name='display' className='d-flex' ref={inputRef}/>
              </center>

             <div className="d-flex">
               <button onClick={Addition}>+</button>
                <span>{count}</span>
              <button onClick={subtraction}>-</button>
             </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App