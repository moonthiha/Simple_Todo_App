import React from 'react'
import type { Todo } from '../types/todoType'
import TodoItems from './TodoItems'

type TodoListProps = {
    todos : Todo[],
    toggleChange : (id : number) => void
}
function TodoList({todos , toggleChange} : TodoListProps) {
  return (
    <div>
        {
            todos.map((todo) => <TodoItems todo={todo} toggleChange={toggleChange}/>)
        }
    </div>
  )
}

export default TodoList