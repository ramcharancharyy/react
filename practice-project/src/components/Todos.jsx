
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, updateMode } from '../features/todo/todoSlice'

function Todos() {
   const todos = useSelector(state => state.todos.todos)
    const dispatch = useDispatch()

    return (
        <>
            <div className="text-xl font-bold">Todos</div>

            <ul className="list-none">
                {todos.map((todo) => (
                    <li
                        key={todo.id}
                        className={`mt-4 flex justify-between items-center px-4 py-2 rounded ${
                            todo.darkMode
                                ? 'bg-zinc-900 text-white'
                                : 'bg-gray-200 text-black'
                        }`}
                    >
                        <div>{todo.text}</div>

                        <div className="flex gap-2">

                            {/* Dark Mode Toggle */}
                            <button
                                onClick={() => dispatch(updateMode(todo.id))}
                                className="bg-blue-500 text-white px-3 py-1 rounded"
                            >
                                {todo.darkMode ? 'Light' : 'Dark'}
                            </button>

                            {/* Delete Todo */}
                            <button
                                onClick={() => dispatch(removeTodo(todo.id))}
                                className="text-white bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                            >
                                Delete
                            </button>

                        </div>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default Todos
