import { Routes, Route } from 'react-router-dom'
import Task from "./pages/task"
import './App.css'

 function App(){
  return (
    <>
    <Routes>
      <Route path ="/" element={<h1>Home Page</h1>}/>
      <Route path ="/task" element={<Task/>}/>
    </Routes>
    </>
  )
}

export default App
