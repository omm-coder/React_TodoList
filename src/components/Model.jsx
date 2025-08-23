import { useContext } from "react"
import { FaXmark } from "react-icons/fa6"
import { TodoContext } from "../context"
import { actions } from "../reducer";

function Model({obj, onCLose, children}) {
    const {dispatch} = useContext(TodoContext);
    const handleSave = () => {
        dispatch({type: actions.UPDATE_TODO, payload: obj});
        onCLose();
    }
  return (
    <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-4xl text-slate-700">
            <h1 className="font-semibold">Editing Todo</h1>
            <FaXmark className="hover:scale-105" onClick={() => onCLose()}/>
        </div>
        <div>
            {children}
        </div>
        <div className="mt-2.5 flex justify-between text-xl text-white">
            <button className="px-7 py-2 bg-slate-800 rounded-4xl hover:scale-105"
            onClick={() => onCLose()}>Cancel</button>
            <button className="px-7 py-2 bg-slate-800 rounded-4xl hover:scale-105"
            onClick={handleSave}>Save</button>
        </div>
    </div>
  )
}

export default Model