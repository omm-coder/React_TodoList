import { createContext, useReducer } from "react";
import { todoReducer } from "./reducer";


export const TodoContext = createContext();

export const TodoContextProvider = ({children}) => {

    const intialTodos = JSON.parse(localStorage.getItem("todos")) || []
    const [todos, dispatch] = useReducer(todoReducer, intialTodos);

    return (
        <TodoContext.Provider value={{todos, dispatch}}>
            {children}
        </TodoContext.Provider>
    )
}


