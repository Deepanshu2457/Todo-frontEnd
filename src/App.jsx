import { useState } from 'react'
import { Route ,Routes } from 'react-router-dom'
import './App.css'
import Navbar from './component/Navbar'
import Home from './component/Home'
import Edit from './component/Edit'
import Addtask from './component/Addtask'
function App() {
 

  return (
    <>
      <Navbar/>

      <Routes>
        <Route  element={<Home/>} path={"/"}/>
        <Route element={<Home/>} path={"/home"}/>
        <Route element={<Addtask/>} path={"/addtask"}/>
        <Route element={<Edit/>} path={"/edit/:id"}/>
      </Routes>
    
    </>
  )
}

export default App
