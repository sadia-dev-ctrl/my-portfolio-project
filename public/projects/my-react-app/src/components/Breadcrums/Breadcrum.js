import React from 'react'
import styles from './Breadcrum.module.css'
import { IoIosArrowForward } from "react-icons/io";

export default function Breadcrum(props) {
    const {product}=props
  return (
    <div className={styles.breadcrum}>
        HOME <IoIosArrowForward /> SHOP <IoIosArrowForward /> {product.category} <IoIosArrowForward /> {product.name}
        
    </div>
  )
}
