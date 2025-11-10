import React, { useEffect, useState } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
const Home = () => {
    const[todos,setTodos]=useState([])
    const nav=useNavigate()
    console.log(todos);
    // const nav=useNavigate()

    useEffect(()=>{
        axios.get(import.meta.env.VITE_DOMAIN + "/todos")
        .then((res)=>{
            setTodos(res.data.data)
        }        
    ) .catch(()=>{
        toast.error("failed to fetch todos")

        })

    },[])
// todos.length > 0 ? 
  return(
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10">
      <div className="bg-white rounded-2xl shadow-lg w-[80vw] max-w-md p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
          📝 My Todo List
        </h1>

        <div className="space-y-7">
          {todos.map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-4 rounded-xl border transition 
              ${item.isCompleted ? "bg-green-50 border-green-400" : "bg-gray-50 border-gray-200 hover:bg-indigo-50"}`}
            >
              <div>
                <h2
                  className={`text-lg font-semibold ${
                    item.isCompleted ? "line-through text-gray-500" : "text-gray-800"
                  }`}
                >
                  {item.title}
                </h2>
                <p
                  className={`text-sm ${
                    item.isCompleted ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {item.desc}
                </p>
              </div>
                <div className='flex space-x-5 '>
                    <button 
                    onClick={()=>{
                        axios.delete(import.meta.env.VITE_DOMAIN + `/todos/${item._id}`)
                        .then(()=>{
                            const filterdTodo= todos.filter((val)=>{
                                return val._id!=item._id
                            })

                            setTodos(filterdTodo)
                            toast.success("task has been deleted")
                        })
                        .catch(()=>{
                            toast.error("failed delete todo")

                        })

                    }}
                    className='cursor-pointer border-0 h-6 rounded-[5px] hover:bg-yellow-500 '>Delete</button>

                    <button 
                    onClick={()=>{
                        nav(`/edit/${item._id}`)
                        
                    }}
                     className='cursor-pointer border-0 h-6 rounded-[5px] hover:bg-yellow-500 '>Edit</button>
              <input
                // checked={item.isCompleted}
                type="checkbox"
                className="h-5 w-5 accent-indigo-600 cursor-pointer"
              />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
//   : (<h1>no task found<h1/>)
}



export default Home