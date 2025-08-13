import CreateTodo from "./components/CreateTodo";
import TodoList from "./components/TodoList";

function App() {

  return (
    <div className="max-w-6xl h-screen mx-auto p-5 relative">
      <CreateTodo />
      <TodoList />
     
    </div>
  );
}

export default App;
