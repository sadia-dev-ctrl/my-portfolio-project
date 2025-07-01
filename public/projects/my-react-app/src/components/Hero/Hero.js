import React from 'react'
import styles from './Hero.module.css'
import { FaArrowRight } from "react-icons/fa6";

export default function Hero() {
  return (
    <div className={styles.hero}>
        <div className={styles.hero_left}>
            <h2>NEW ARRIVAL ONLY</h2>
            <div>
                <div className={styles.hero_hand_icon}>
                    <p>new</p>
                    <img src='/image/hand icon.jpg' alt='hand icon'/>

                </div>
                <p>collection</p>
                <p>for everyone</p>
            </div>
            <div className={styles.hero_latest_btn}>
                <div>Latest collection</div>
                <FaArrowRight />

            </div>

        </div>
        <div className={styles.hero_right}>
            <img src='/image/hero image.jpg' alt='hero image'/>

        </div>
    </div>
  )
}
