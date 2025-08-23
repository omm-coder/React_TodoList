import { useContext, useEffect } from "react"
import { FaXmark } from "react-icons/fa6"
import { MdEdit } from "react-icons/md"
import { TodoContext } from "../context"
import { actions } from "../reducer"

const Todo = ({id, task, isComplete, openModel}) => {
    const {dispatch} = useContext(TodoContext)
    useEffect(() => {}, [])

  return (
    <div className="text-xl font-bold text-slate-900 bg-slate-100 p-3
    flex justify-between items-center gap-5 w-md rounded-lg shadow 
    hover:bg-slate-400">
        <div className="flex items-center gap-2">
            <input 
            type="checkBox" checked={isComplete}
            onChange={() => dispatch({type: actions.COMPLETE, payload: id})}
            />
            <h1 className={`text-pretty ${isComplete && "line-through" }`}>{task}</h1>
        </div>
        <div className="flex gap-2 items-center">
            <span onClick={() => openModel(id, task, isComplete)}><MdEdit /></span>
            <span 
            onClick={() => dispatch({type: actions.REMOVE_TODO, payload: {id, task, isComplete}})}>
            <FaXmark color="red"/>
            </span>
        </div>
    </div>
  )
}

export default Todo