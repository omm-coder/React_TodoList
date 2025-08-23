
export const actions  = {
    ADD_TODO: "add_todo",
    REMOVE_TODO: "remove_todo",
    UPDATE_TODO: "update_todo",
    COMPLETE: "complete"
}

export const todoReducer = (initialState, action ) => {

    switch (action.type) {
        case actions.ADD_TODO: {
            const newTodo = action.payload;
            const allTods = [ ...initialState, newTodo ]
            localStorage.setItem("todos", JSON.stringify(allTods));
            return allTods
        }   
        case actions.COMPLETE: {
            const completingTodoInTodos = initialState.map(todo =>  todo.id === action.payload 
                    ? { ...todo, isComplete: !todo.isComplete} : todo
            )
            localStorage.setItem("todos", JSON.stringify(completingTodoInTodos));
            return completingTodoInTodos
        }
        case actions.REMOVE_TODO: {
            const filteredTodos = initialState.filter(todo => todo.id !== action.payload.id);
            localStorage.setItem("todos", JSON.stringify(filteredTodos));
            return filteredTodos;
        }
        case actions.UPDATE_TODO: {
            const updatedTodos = initialState.map(todo => todo.id == action.payload.id 
                    ? {...todo, task: action.payload.task, isComplete: action.payload.isComplete}
                    : todo
            )
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos; 
        } 
        default:
            return initialState;
    }
}

