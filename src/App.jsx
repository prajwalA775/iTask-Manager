import { useState,useEffect } from 'react'
// import './App.css'
import Navbar from './Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished,setshowFinished]=useState(true)

  useEffect(() => {
    let todoString=localStorage.getItem("todos")
    if(todoString){
      let todos=JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])
  
  const toggleFinished=(params) => {
    setshowFinished(!showFinished)
  }

  const saveToLS=(params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
  const handleEdit=(e,id)=>{
    let t=todos.filter(i=>i.id===id);
    let newTodos=todos.filter(item=>{
      return item.id!=id
    });
    setTodos(newTodos)
    setTodo(t[0].todo)
    saveToLS()
  }
  
  const handleDelete=(e,id)=>{
    let newTodos=todos.filter(item=>{
      return item.id!=id
    });
    setTodos(newTodos)
    saveToLS()
  }

  const handleAdd=()=>{
    setTodos([...todos,{id:uuidv4(),todo,isCompleted:false}])
    setTodo("")
    console.log(todos)
    saveToLS()
  }

  const handleChange=(e)=>{
    setTodo(e.target.value)
  }

  const handleCheckBox=(e) => {
    let id=e.target.name
    let index=todos.findIndex(item=>{
      return item.id==id;
    })
    let newTodos=[...todos];
    newTodos[index].isCompleted=!newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  } 
  
  
  

  return (
    <>
      <Navbar/>
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl bg-violet-400 p-5 min-h-[80vh] md:w-1/2">
      <h1 className='font-bold text-white text-xl text-center p-1'>iTask - Manage your todos at one place...</h1>
        <div className="addTodo gap-4 flex flex-col my-5">
          <h2 className='text-2xl font-bold my-2'>Add Your Todos</h2>
          <div className="flex">
            <input type="text" onChange={handleChange} value={todo} className='w-full rounded-lg py-1' placeholder='  Add a todo...' />
            <button onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-800 hover:bg-violet-950 p-2 mx-2 py-1 font-bold text-sm text-white rounded-lg disabled:bg-violet-700 hover:cursor-pointer'>Save</button>
          </div>
        </div>
        <input type="checkbox" id='show' checked={showFinished} onChange={toggleFinished}/>
        <label htmlFor="show"><span className='p-2 font-bold text-lg m-2 hover:cursor-pointer'>Show Finished Todos</span></label>
        <div className="mx-auto h-[2px] bg-black w-[90%] opacity-15 my-2"></div>
        <h2 className="text-white font-bold my-4 text-2xl">Your's Todos</h2>
        <div className="todos">
          {todos.length===0 && <div className='font-bold m-4'>No Todos to display</div>}
          {todos.map(item=>{
          return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex my-3 justify-between">
            <div className='flex gap-5'>
              <input name={item.id} onClick={handleCheckBox} type="checkbox" checked={item.isCompleted}/>
            </div>
            <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
            <div className="buttons flex h-full">
              <button onClick={(e)=>{handleEdit(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 font-bold text-sm text-white rounded-md mx-1'><FaEdit/></button>
              <button onClick={(e)=>{handleDelete(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 font-bold text-sm text-white rounded-md mx-1'><MdDelete/></button>
            </div>
          </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
