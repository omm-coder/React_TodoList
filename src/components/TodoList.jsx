import React, { useContext, useState } from 'react'
import Todo from './Todo';
import { TodoContext } from '../context';
import Model from './Model';

function TodoList() {

    const {todos} = useContext(TodoContext);
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [todo, setTodo] = useState({
        id: 0,
        task: '',
        isComplete: false
    });

    const openModel = (id, task, isComplete) => {
        setTodo({id, task, isComplete});
        setIsModelOpen(true)
    };
    const closeModel = () => setIsModelOpen(false);

  return (
    <div className='grid place-items-center mt-5 gap-y-4'>
        
        {
            todos.length > 0 ? (
                todos.map(todo => (
                    <Todo key={todo.id} {...todo} openModel={openModel}/>
                ))
            ) 
            : <h1 className='text-4xl text-font-bol text-slate-700'>Empty List </h1>
        }
        {
        isModelOpen && (
          <div className="bg-white/40 backdrop-blur-2xl  
            absolute top-32 left-80 w-[40%] p-4 rounded-3xl shadow-2xl"> 
            <Model obj={todo}  onCLose={closeModel}>
              <div className="my-2.5 flex flex-col gap-3">
                <h3 className="italic font-semibold text-slate-600">Editing task: {todo.id}</h3>
                <div>
                    <input className="px-7 py-3 border-2 border-slate-700 font-bold 
                    text-xl rounded-2xl"
                    type="text" placeholder="task" value={todo.task} 
                    onChange={(e) => setTodo({...todo, task: e.target.value})}/>
                </div>
                <div className="mt-1 flex gap-2 items-center text-2xl"> 
                    <input className="w-4 h-4 hover:border-2 border-blue-500 p-2"
                    type="checkBox"  checked={todo.isComplete}
                    onChange={() => setTodo({...todo, isComplete: !todo.isComplete})}/> 
                    <label htmlFor="">isComplete</label>
                </div>
              </div>
            </Model>
          </div>
        )
       }
    </div>
  )
}

export default TodoList