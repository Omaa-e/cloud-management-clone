import React, {useState} from 'react'
import { Link, animateScroll as scroll } from 'react-scroll';
import { HiMenu, HiX } from "react-icons/hi";

const Nav=() => {
    const[nav, setNav]= useState(false)
    const handleClick =() => setNav(!nav)

    const handleClose = () => setNav(!nav)
  return (
    <div className='w-screen h-[80px] z-10 bg-zinc-200 fixed drop-shadow-lg '>
     <div className='px-2 flex justify-between items-center w-full h-full '>
        <div className='flex items-center '>
            <h1 className='text-3xl font-bold mr-4 sm:text-4xl'>Brand.</h1>
            
            <ul className='hidden md:flex'>
              <li className='p-4 cursor-default'>
              <Link  
                to="home" 
                smooth={true}  
                duration={500} 
              >Home</Link></li>
              <li className='p-4 cursor-default'>
                <Link  
                  to="about" 
                  smooth={true} 
                  offset={-200} 
                  duration={500} 
                >About</Link>
              </li>
              <li className='p-4 cursor-default'>
                <Link  
                  to="support" 
                  smooth={true} 
                  offset={-50} 
                  duration={500} 
                >Support</Link>
              </li>
              <li className='p-4 cursor-default'>
                <Link  
                  to="platforms" 
                  smooth={true} 
                  offset={-100} 
                  duration={500} 
                >Platforms</Link>
              </li>
              <li className='p-4 cursor-default'>
                <Link  
                  to="pricing" 
                  smooth={true} 
                  offset={-50} 
                  duration={500} 
                >Pricing</Link>
              </li>
            </ul>
        </div>
        <div className='hidden md:flex pr-4'>
            <button className='border-none bg-transparent text-black mr-4'>Sign in</button>
            <button className='bg-indigo-600 px-8 py-3 rounded text-white '>Sign Up</button>
        </div>
        <div className='md:hidden' onClick={handleClick}>
            {!nav ?<HiMenu className=' w-5 mr-4  '/>: <HiX className='w-5 mr-4'/>}
            
        </div>
      
     </div>
     
     <ul className= {!nav ? 'hidden' : 'absolute bg-zinc-200 w-full px-8 md:hidden'}>
      <li className='border-b-2 border-zinc-300 w-full py-2 cursor-default'>
              <Link onClick={handleClose}  
                to="home" 
                smooth={true}  
                duration={500} 
              >Home</Link></li>
              <li className='border-b-2 border-zinc-300 w-full py-2 cursor-default'>
                <Link onClick={handleClose}  
                  to="about" 
                  smooth={true} 
                  offset={-200} 
                  duration={500} 
                >About</Link>
              </li>
              <li className='border-b-2 border-zinc-300 w-full py-2 cursor-default'>
                <Link onClick={handleClose}  
                  to="support" 
                  smooth={true} 
                  offset={-50} 
                  duration={500} 
                >Support</Link>
              </li>
              <li className='border-b-2 border-zinc-300 w-full py-2 cursor-default'>
                <Link onClick={handleClose} 
                  to="platforms" 
                  smooth={true} 
                  offset={-100} 
                  duration={500} 
                >Platforms</Link>
              </li>
              <li className='border-b-2 border-zinc-300 w-full py-2 cursor-default'>
                <Link onClick={handleClose} 
                  to="pricing" 
                  smooth={true} 
                  offset={-50} 
                  duration={500} 
                >Pricing</Link>
              </li>
        
        <div className='flex flex-col'>
            <button className='text-indigo-600 px-8 py-3 mb-4 border rounded'>Sign In</button>
            <button className='px-8 py-3 bg-indigo-600 rounded'>Sign Up</button>
        </div>
     </ul>
      
    </div>
  )
}

export default Nav
