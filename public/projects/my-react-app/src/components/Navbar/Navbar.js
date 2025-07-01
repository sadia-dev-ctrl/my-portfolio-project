import React, { useContext, useState } from 'react'
import styles from './Navbar.module.css'
import { IoCartOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';

export default function Navbar() {
    const[menu,setMenu]=useState('shop');
    const { getTotalCartItems}= useContext(ShopContext);
  return (
    <div className={styles.navbar}>
        <div className={styles.nav_logo}>
            <img src='/image/logoo.jpg' alt='logo'/>
        </div>
        <ul className={styles.nav_manu}>
            <li onClick={()=>setMenu('shop')}><Link style={{textDecoration:'none'}} to='/'>Shop</Link>  {menu=='shop'?<hr/>:<></>}</li>
            <li onClick={()=>setMenu('mens')}> <Link style={{textDecoration:'none'}} to='/mens'>Mens</Link> {menu=='mens'?<hr/>:<></>}</li>
            <li onClick={()=>setMenu('women')}><Link style={{textDecoration:'none'}} to='/womens'>Women</Link> {menu=='women'?<hr/>:<></>}</li>
            <li onClick={()=>setMenu('kids')}><Link style={{textDecoration:'none'}} to='/kids'>Kids</Link> {menu=='kids'?<hr/>:<></>}</li>
        </ul>
        <div className={styles.nav_login_cart}>
           <Link to='/login'> <button>Login</button></Link>
            <Link to='/cart'><IoCartOutline style={{fontSize:'45px'}}/></Link>
            <div className={styles.nav_car_count}>{ getTotalCartItems()}</div>

        </div>
    </div>
  )
}
