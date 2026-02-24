import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex bg-violet-900 py-3 justify-around px-5'>
        <div><span className="logo text-white text-lg font-bold mx-8">Api's Task Manager</span></div>
        <ul className='flex gap-10 text-white'>
            <a href="/"><li className='cursor-pointer hover:font-bold transition-all'>Home</li></a>
            <a href="/"><li className='cursor-pointer hover:font-bold transition-all'>About</li></a>
            <a href="/"><li className='cursor-pointer hover:font-bold transition-all'>Contact Us</li></a>
        </ul>
    </nav>
  )
}

export default Navbar