
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState } from 'react'
import { MdDeleteForever } from "react-icons/md"
import { useDispatch, useSelector } from 'react-redux'
import { addTask, deleteTask } from './features/tasks/taskSlice.jsx'

function App() {
  const [userTask, setUserTask] = useState("")
  const tasks = useSelector((state) => state.taskReducer.task)
  const dispatch = useDispatch()

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (userTask.trim() === "") return
    dispatch(addTask(userTask))
    setUserTask("")
  }

  const handleDelete = (index) => {
    dispatch(deleteTask(index))
  }

  return (
    <div className="container">
      <div className="todo-app">
        <h1>To-do List:</h1>

        <div className="row">
          {/* ✅ Fixed onSubmit */}
          <form onSubmit={handleFormSubmit}>
            <input
              type="text"
              id="input-box"
              placeholder="Add a new task"
              value={userTask}
              onChange={(e) => setUserTask(e.target.value)}
            />
            <button type="submit">Add Task</button>
          </form>
        </div>

        <ol id="list-container">
          {/* ✅ Fixed map parameters */}
          {tasks?.map((curTask, index) => (
            <li key={index}>
              
              <span>{curTask}</span>
              
                {/* ✅ Fixed className capitalization */}
                <MdDeleteForever
                  className="icon-style"
                  onClick={() => handleDelete(index)}
                />
                
              
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export default App
