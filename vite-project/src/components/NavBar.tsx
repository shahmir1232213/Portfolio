import React from 'react'
import { FiAlignJustify } from "react-icons/fi";
import { IoIosCall } from "react-icons/io";
import './NavBar.css'

function NavBar() {
  const navList = ['Home','Certificates','About','Contact']
  return (
    <nav className='NavBarBody'>
        <div className='nav1'>
          <img src='https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png'/>
            <h4 className='head'>Muhammad<br/>Shahmir Siddiqui</h4>
        </div>
        <div className='nav2'>
            {
                navList.map((item)=><h4 className='head'>{item}</h4>)
            }
        </div>
        <div className='nav3'>
            <h4 className='head'><IoIosCall /></h4>
            <h4 className='head'><FiAlignJustify /></h4>
        </div>
    </nav>
  )
}

export default NavBar