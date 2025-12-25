import React, { useState, type FormEvent } from 'react'
import type { Todo } from './types/todoType';
import TodoList from './components/todoList';

function App() {
  const [todos,setTodos] = useState<Todo[]>([]);
  const [newTodo,setNewTodo] = useState<string>("");
  const [isComplete,setIsComplete] = useState<boolean>(false);

  const submitHandlar = (e : FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(newTodo.trim() === "") return;
    const newTask : Todo = {
      id : Date.now(),
      body : newTodo,
      isComplete : false
    };

    setTodos([...todos,newTask]);
    setNewTodo("");  
  };

  const toggleChange = (id : number) => {
    setTodos(todos.map((todo) => todo.id === id ? {...todo,isComplete : !todo.isComplete} : todo))
  }

  return (
    <div className='max-w-md m-auto h-screen'>
      <h2 className='font-bold text-red-500 text-xl m-4 text-center'>Todo App With Mutineer-92</h2>

      <div className=''>
        <form onSubmit={submitHandlar} className='flex gap-2'>
          <input type="text" className='border-2 w-full p-2 rounded-md' value={newTodo} onChange={(e) => setNewTodo(e.target.value)}/>
          <button type='submit' className='bg-black text-white px-3 py-2 rounded-md hover:bg-white border-black border-2'>Add</button>
        </form>
      </div>
      
      <div>
        <TodoList todos={todos} toggleChange={toggleChange}/>
      </div>
    </div>
  )
}

export default App