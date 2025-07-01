import React, { useState } from 'react'
import { FaReact } from "react-icons/fa6";
import {Link} from 'react-router-dom'
import { FaBars } from 'react-icons/fa';
import {HiX} from 'react-icons/hi'
import './styles.scss';
import '../../App.scss';



const data=[
  {
    label:'HOME',
    to:'/'
  },
  {
    label:'ABOUT ME',
    to:'/about'
  },
  {
    label:'SKILLS',
    to:'/skills'
  },
  {
    label:'RESUME',
    to:'/resume'
  },
  {
    label:'PORTFOLIO',
    to:'/portfolio'
  },
  {
    label:'CONTACT',
    to:'/contact'
  }
];



export default function Navbar() {
  const [toggleIcon,setToggleIcon]=useState(false);
  const handleToggleIcon=()=>{
    setToggleIcon(!toggleIcon);

  }
  return (
    <div className='wrapper'>
      <nav className='navbar'>
        <div className='navbar__container'>
          <Link to={'/'} className='navbar__container__logo'>
            S.Y
          </Link>

        </div>
        <ul className={`navbar__container__menu ${toggleIcon? 'active':''}`}>
          {
          data.map((item, key)=> (
            <li key={key} className='navbar__container__menu__item'>
              <Link className="navbar__container__menu__item__links" to={item.to}>
                 {item.label}

              </Link>
            </li>
          ))
          }
        </ul>
        <div className='nav-icon' onClick={handleToggleIcon}>
          {
            toggleIcon? <HiX size={30}/>:<FaBars size={30}/>
          }

        </div>
      </nav>
    </div>
  )
}
