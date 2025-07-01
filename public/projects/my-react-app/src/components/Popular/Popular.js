import React from 'react'
import styles from './Popular.module.css'
import data_product from '../Asset/data'
import Item from '../Item/Item'

export default function Popular() {
  return (
    <div className={styles.popular}>
        <h1>POPULAR IN WOMEN</h1>
        <hr/>
        <div className={styles.popular_item}>
            {data_product.map((item,i)=>{
                return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            })}
        </div>
    </div>
  )
}
