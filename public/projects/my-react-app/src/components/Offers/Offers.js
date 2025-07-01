import React from 'react'
import styles from './Offers.module.css'

export default function Offers() {
  return (
    <div className={styles.offers}>
        <div className={styles.offers_left}>
            <h1>Exclusives</h1>
            <h1>Offers For You</h1>
            <p>ONLY ON BEST SELLERS PRODUCTS</p>
            <button>Check Now</button>


        </div>
        <div className={styles.offers_right}>
            <img src='/image/exculsive image.jpg' alt=''/>
        </div>

    </div>
  )
}
