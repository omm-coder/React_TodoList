import React, { useContext, useRef } from 'react'
import { TodoContext } from '../context';
import { actions } from '../reducer';


function CreateTodo() {

  const {dispatch} = useContext(TodoContext);
  const inputRef = useRef();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!inputRef.current.value.trim()) return;
    const newTodo = {
      id: Date.now(),
      task: inputRef.current.value,
      isComplete: false, 
    }    
    dispatch({type: actions.ADD_TODO, payload: newTodo})
    inputRef.current.value = ''
  }
  return (
    <div className='grid place-items-center p-3'>
        <h1 className='text-4xl font-bold text-slate-700 mb-5'>TODO</h1>
        <form onSubmit={handleSubmit}>
            <input className='px-7 py-2.5 rounded-4xl text-xl font-bold 
            border-2 border-slate-700 shadow-lg'
            type="text"  placeholder='Enter Task '
            ref={inputRef}/>
            <button className=' ml-2 px-6 py-1.5 rounded-3xl text-xl 
            bg-slate-700 text-white hover:scale-105 hover:bg-slate-500'
            >Save</button>
        </form>
    </div>
  )
}

export default CreateTodo