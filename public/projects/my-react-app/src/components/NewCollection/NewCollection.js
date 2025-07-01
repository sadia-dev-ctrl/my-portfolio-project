import React from 'react'
import styles from './NewCollection.module.css'
import {new_collection} from '../Asset/data'
import Item from '../Item/Item'

export default function NewCollection() {
  return (
    <div className={styles.new_collection}>
        <h1>NEW COLLECTIONS</h1>
        <hr/>
        <div className={styles.collections}>
            {new_collection.map((item,i)=>{
                return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            })}

        </div>

    </div>
  )
}
