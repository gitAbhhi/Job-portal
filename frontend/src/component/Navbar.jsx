import React from 'react'
import {  Header } from 'antd/es/layout/layout'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';

const Navbar = () => {
    
    return (
        <Header className='flex items-center p-0 m-0 justify-between'>
            <h1 className='text-white text-xl font-bold mr-[20px] md:text-2xl'>JOB-BOARD</h1>

            <div className="flex items-center gap-2 text-xl">
            
                <Link to="/" ><span className="text-amber-400 text-[14px] md:text-2xl  hover:underline">Home</span></Link>
                <Link to="/bookmark" className='w-[50px] md:w-[150px]'><span className=' text-amber-400 text-[14px]  md:text-2xl hover:underline'>Bookmark</span></Link>
            </div>
            
        </Header>
        
    )
}

export default Navbar
