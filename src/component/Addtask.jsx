import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
const Addtask = () => {
  const [title,setTitle]=useState("")
  const [description,setDescription]=useState("")
  const nav=useNavigate()
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          ➕ Add New Task
        </h2>

        <div className="flex flex-col gap-4">
          <input
          onChange={(e)=>{
            setTitle(e.target.value)

          }}
            type="text"
            placeholder="Enter Task title"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <textarea
          onChange={(e)=>{
            setDescription(e.target.value)

          }}
            placeholder="Enter Task description"
            rows="4"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          ></textarea>

          <button
          
          onClick={()=>{
            if(!title.length || !description.length){
              toast.error("Please enter the fields")
              return 
            }
            if(title.length < 10 || description.length<10){
               toast.error(" enter minimum 10 charactor ")
               return 
            }
            axios.post(import.meta.env.VITE_DOMAIN + "/todos",{ title:title,desc:description})
            .then(()=>{
              toast.success("todo add succesfully")
              nav("/")
            })
            .catch((error)=>{
              
              toast.error(error.response.data.error)
            })
          }}
            className="bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add Task
          </button>
        </div>
      </div>
    </div>
  )
}

export default Addtask
