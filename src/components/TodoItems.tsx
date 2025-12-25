import React from 'react'
import type { Todo } from '../types/todoType'

type TodoItemProps = {
    todo : Todo,
    toggleChange : (id : number) => void
}

function TodoItems({todo ,toggleChange} : TodoItemProps) {
  return (
    <div className='text-sm font-semibold text-gray-400 shadow-md px-2 py-4 m-2 flex items-center'>
       <p className='flex flex-1'> {todo.body}</p>
       <p onClick={() => toggleChange(todo.id)} className='text-xl cursor-pointer'>{todo.isComplete ? "👌🏻" : "👎🏻"}</p>
    </div>
  )
}

export default TodoItems