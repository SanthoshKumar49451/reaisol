"use client";
import React, { useState } from 'react';
import { Brain, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const Header = () => {
  const [menu, setMenu] = useState(false);
  const router=useRouter()
  
  return (
   <div className='relative' >
     < div className="absolute top-0 left-0 right-0 z-50 w-full">
      <div className="w-[80%] mx-auto p-5 mt-5 rounded-full bg-white/80 backdrop-blur-md shadow-lg">
        <div className='flex justify-between h-full items-center px-5'>
          <  motion.div className='flex items-center text-blue-500 font-semibold gap-2' whileHover={{
            scale: 1.1
          }}
            transition={{
              type: 'spring',
              ease: 'easeInOut'

            }}   >
            <Brain size={30} />
            <span className='font-extrabold' >ReAiSol</span>
          </motion.div>

          <div className="hidden md:flex gap-5">
            <Link
              href="/"
              className="px-3 py-1 hover:rounded-sm transition-all   duration-300 ease-in-out hover:bg-blue-100 hover:text-blue-600 hover:scale-105"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="px-3 py-1 rounded-sm transition-all duration-300 ease-in-out hover:bg-blue-100 hover:text-blue-600 hover:scale-105"
            >
              About
            </Link>
            <Link
              href="/service"
              className="px-3 py-1 rounded-sm transition-all duration-300 ease-in-out hover:bg-blue-100 hover:text-blue-600 hover:scale-105"
            >
              Services
            </Link>
            <Link
              href="/portfolio"
              className="px-3 py-1 rounded-sm transition-all duration-300 ease-in-out hover:bg-blue-100 hover:text-blue-600 hover:scale-105"
            >
              Portfolio
            </Link>
            <Link
              href="/contact"
              className="px-3 py-1 rounded-sm transition-all duration-300 ease-in-out hover:bg-blue-100 hover:text-blue-600 hover:scale-105"
            >
              Contact
            </Link>
          </div>

          <div className='hidden md:flex'>
            <button className="px-5 py-2 rounded-full text-white font-semibold bg-gradient-to-r from-blue-500 to-blue-200 hover:from-indigo-600 cursor-pointer transition-all duration-300" onClick={()=>router.push('/contact')} >
              Get Started
            </button>
          </div>

          <div className='block md:hidden' onClick={() => setMenu(true)}>
            <p className='text-blue-500 cursor-pointer'>
              <Menu size={30}   />
            </p>
          </div>
        </div>

        
      </div>
    </div>
    {menu && (
          <div className='fixed inset-0 z-50'>
            <div className='absolute top-0 left-0 w-full min-h-screen bg-white/90' onClick={() => setMenu(false)}></div>
            <div className='absolute top-0 right-0 w-full  min-h-screen  p-5'>
              <div className='flex justify-end'>
                <p className='text-blue-500 cursor-pointer' onClick={() => setMenu(false)}>
                  <X size={30} />
                </p>
              </div>
              <div className='flex flex-col gap-5 mt-10'>
                <a href="/" className='px-3 py-1 hover:text-blue-400 transition-all rounded-sm' onClick={() => setMenu(false)}>Home</a>
                <a href="/about" className='px-3 py-1 hover:text-blue-400 transition-all rounded-sm' onClick={() => setMenu(false)}>About</a>
                <a href="/service" className='px-3 py-1 hover:text-blue-400 transition-all rounded-sm' onClick={() => setMenu(false)}>Services</a>
                <a href="/portfolio" className='px-3 py-1 hover:text-blue-400 transition-all rounded-sm' onClick={() => setMenu(false)}>Portfolio</a>
                <a href="/contact" className='px-3 py-1 hover:text-blue-400 transition-all rounded-sm' onClick={() => setMenu(false)}>Contact</a>
              </div>
            </div>
          </div>
        )}

   </div>
  );
}

export default Header;