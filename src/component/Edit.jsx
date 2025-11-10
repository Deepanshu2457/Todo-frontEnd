import React, { useEffect, useState } from 'react'
import { useNavigate, useParams} from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'



const Edit = () => {
  const[data,setData]=useState({})
  const {id}=useParams()
  const nav=useNavigate()

  useEffect(()=>{
    axios.get(import.meta.env.VITE_DOMAIN + `/todos/${id}`)
    .then((res)=>{
      setData(res.data.data)
      console.log(res)
    })
    .catch((error)=>{
      console.log(error.message)
    })
  })
  return (
   <div className="flex justify-center items-center h-[90vh] w-[90vw] bg-gray-100">
  <div className="bg-white h-[50%] w-[50%] rounded-2xl shadow-xl p-6 flex flex-col gap-4">
    <h2 className="text-2xl font-bold text-indigo-600 text-center mb-2">
      ✍️ Add a Task
    </h2>

    <input
    value={data.title}
    onChange={(e)=>{
      setData({...data,tittle:e.target.value})
    }}
      type="text"
      placeholder="Enter Task title"
      className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
    />

    <textarea
    onChange={(e)=>{
      setData({...data,desc:e.target.value})
    }}
    value={data.desc}
      placeholder="Enter Task description"
      rows="4"
      className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none shadow-sm"
    ></textarea>

    <button
    onClick={()=>{
      axios.patch(import.meta.env.VITE_DOMAIN+ `/todos/${id}` , data)
      .then(()=>{
        nav("/")
        toast.success("Task Edit Sucessfully")
      })
      .catch(()=>{
        toast.error(error.response.data.error || "Task Edit Failed")
      })

    }}
     className="mt-2 bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition">
      Add Task
    </button>
  </div>
</div>

  )
}

export default Edit