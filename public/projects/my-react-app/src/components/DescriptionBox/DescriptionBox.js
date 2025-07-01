import React from 'react'
import styles from './DescriptionBox.module.css'

export default function DescriptionBox() {
  return (
    <div className={styles.descriptionbox}>
        <div className={styles.descriptionbox_navigator}>
            <div className={styles.descriptionbox_nav_box}>
                Decription
            </div>
            <div className={styles.descriptionbox_nav_box_fade}>
                Reviews (122)
            </div>
            </div>
            <div className={styles.descriptionbox_description}>
                <p>
                E-commerce refers to the buying and selling of goods or services online through websites or mobile applications. It enables businesses to reach a global audience, offering convenience, variety, and secure payment options for customers. With advancements in technology, e-commerce continues to grow.
            
                </p>
                <p>
                With advancements in technology, e-commerce continues to grow, transforming the way people shop and businesses operate. It has become an essential platform for startups and established brands to thrive in the digital world.

                </p>
            </div>
        
    </div>
  )
}
