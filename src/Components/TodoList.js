import React, { useState } from 'react'
import { toast } from 'react-toastify';

import './TodoList.css'

export default function TodoList() {

    const [input,setInput]= useState({
        task:"",
        TaskDate:""
    });

    

    
   
    function changeHandler(e){
        e.preventDefault();

      const  {name,value} = e.target ;

        setInput((prev)=>(
            {
                ...prev,
                [name]:value
            }
        ))

    }
 
    function submitHandler(event){
          event.preventDefault();
          
          if(input.task === '' || input.TaskDate === ''){
               toast.error("Fill the task and date");
               return;
          }else{

            const data = {
                 todoTask:input.task,
                 dueDate:input.TaskDate
            }

            task(data);
                
            setInput({
                    task:'',
                    TaskDate:''
                })
          }

            };

            async function task(data) {

                try{

                
                const response = await fetch("http://localhost:5000/api/v1/createtask",{
                    method:"POST",
                    credentials:"include",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(data)
                })

                const result = await response.json();

                if(result.success)
                {
                    toast.success(result.message);
                }else{
                    toast.error(result.message);
                }
            }catch(err){

                console.log(err.message);

            }
            }
      


  return (
    <div className='main_todo'>
            <form className='form_todo' onSubmit={submitHandler}>
                 <input type='text' className='task_input' placeholder='write task' name='task'value={input.task} onChange={changeHandler}/>
                 <input type='date' className='task_date' name='TaskDate' value={input.TaskDate} onChange={changeHandler}/>
                 <button className='task_btn'>Add</button>
                  </form>

            {/* <div className='ShowTask'>
                {
                     todolist.length === 0 ?(<p>No task</p>):(
                         
                             todolist.map((task)=>(
                                <div key={task.id} className='show_container'>
                                      <div className='show_task'>{task.task}</div>
                                 <div className='show_date'>{task.date}</div>
                                 </div>
                                
                                
                          )

                          )
                         
                     )
                }
            </div> */}
           
    </div>
  )
}

