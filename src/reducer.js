
export const todoReducer = (initialState, action ) => {

    switch (action.type) {
        case "ADD_TODO":
            const newTodo = action.payload;
            return [ ...initialState, newTodo ]
        case "COMPLETE":
            return initialState.map(todo => {
                return todo.id === action.payload 
                    ? { ...todo, isComplete: !todo.isComplete} 
                    : todo;
           })
        case "REMOVE_TODO":
            return initialState.filter(todo => todo.id !== action.payload.id)
        case "UPDATE_TODO":
            return initialState.map(todo => {
                return todo.id == action.payload.id 
                    ? {...todo, task: action.payload.task, isComplete: action.payload.isComplete}
                    : todo;
            })  
        default:
            return initialState;
    }
}

