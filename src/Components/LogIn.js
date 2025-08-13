import React, { useState } from 'react'

import "./LogIn.css"
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function LogIn({setloggedIn}) {
  
  const[input,setInput] = useState({
          email:'',
          password:""

  });

  

  const navigate = useNavigate();

  function changeHandler(e){
      e.preventDefault();
    const{name,value} = e.target;
    
     setInput((prev)=>(
       {
        ...prev,
        [name]:value
       }
     ))
  }

  function submitHandler(event){
    event.preventDefault();

    if(input.email === '' || input.password === '')
    {
        toast.error("fill All the details");
        return;
    }else if(!input.email.endsWith("@gmail.com")){
            toast.error("Only gmail accepted")
            return;
    }else{
        
         const data ={
              email:input.email,
              password:input.password
         };

         login(data);
        
          setInput({
            email:"",
            password:""
          })

         
    }

  }


  async function login(data) {
    try{
       
      const response = await fetch("http://localhost:5000/api/v1/login",{
        method:"POST",
        credentials:"include",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
      } )

      const result = await response.json();

      if(result.success){
           toast.success(result.message);
           setloggedIn(true);
            navigate("/todolist");
      }else{
        toast.error(result.message);
      }

    }catch(err){
      console.error("Error message:",err.message);
    }
    
  }
  
  return (
    <div className='login_container'>
        <h1 className='login'>Log-In</h1>
            <form className='login_form' onSubmit={submitHandler}>
                <div className='login-input-container'>
                  <label htmlFor='login_email'>Email</label>
                  <input type='email' placeholder='enter your email'name='email'onChange={changeHandler} value={input.email}/>
                  </div>
                  <div className='login-input-container'>
                  <label htmlFor='login_password'>Password</label>
                  <input type='password' placeholder='enter your password' name='password' onChange={changeHandler} value={input.password}/>
                 
                  </div>
                  <button className='login-btn'>Log-In</button>
            </form>
    </div>
  )
}
