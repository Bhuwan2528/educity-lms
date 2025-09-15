import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../Components/Educator/Navbar'
import Sidebar from '../../Components/Educator/Sidebar'

const Educator = () => {
  return (
    <div> <Navbar/>
        <div className='flex'>
          
          <Sidebar/>

          <div className='flex-1'>
            {<Outlet/>}
          </div>

        </div>
    </div>
  )
}

export default Educator