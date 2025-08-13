import { createContext, useReducer } from "react";
import { todoReducer } from "./reducer";


export const TodoContext = createContext();

export const TodoContextProvider = ({children}) => {

    const [todos, dispatch] = useReducer(todoReducer, []);

    return (
        <TodoContext.Provider value={{todos, dispatch}}>
            {children}
        </TodoContext.Provider>
    )
}


