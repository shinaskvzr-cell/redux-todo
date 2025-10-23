import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addTasks, deleteTasks } from './redux/todoSlice';

function App() {

  const [taskInput, setTaskInput] = useState("");
  const tasks = useSelector((state) => state.todo.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!taskInput.trim() == "") {
      dispatch(addTasks(taskInput));
      setTaskInput("");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>redux todo</h1>
      <input type="text"
      value={taskInput}
      onChange={(e)=>setTaskInput(e.target.value)} 
      placeholder='enter tasks'/>

    <button onClick={handleAdd}>Add Item</button>

    <ul >
      {tasks.map((task)=>(
        <li key={task.id}>
          {task.text}

          <button onClick={()=>dispatch(deleteTasks(task.id))}>Delete Task</button>
        </li>
      ))}
    </ul>
    </div>
  )
}

export default App