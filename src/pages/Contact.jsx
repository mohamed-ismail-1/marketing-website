import React from 'react'
import { useNavigate } from 'react-router-dom'


function Contact() {
  const navigate = useNavigate();
  const login = true;

  function handle(){
       if(login){
          navigate("/")
        }else{
          navigate("/about")
        }
  }
  return (
    <div>
        <h1>Contact</h1>
        <button onClick={handle}>click</button>
    </div>
  )
}

export default Contact