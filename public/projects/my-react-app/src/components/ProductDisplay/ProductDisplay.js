import React, { useContext } from 'react'
import styles from './ProductDisplay.module.css'
import { FaStar } from "react-icons/fa6";
import { MdOutlineStar } from "react-icons/md";
import { IoStarOutline } from "react-icons/io5";
import { ShopContext } from '../Context/ShopContext';

export default function ProductDisplay(props) {
  const {product}=props;
  const {addToCart}=useContext(ShopContext);
  return (
    <div className={styles.productdisplay}>
        <div className={styles.productdisplay_left}>
            <div className={styles.productdisplay_img_list}>
              <img src={product.image} alt=''/>
              <img src={product.image} alt=''/>
              <img src={product.image} alt=''/>
              <img src={product.image} alt=''/>

            </div>
            <div className={styles.ProductDisplay_img}>
              <img className={styles.productdisplay_main_img} src={product.image}/>
            </div>

        </div>
        <div className={styles.productdisplay_right}>
          <h1>{product.name}</h1>
          <div className={styles.productdisplay_right_stars}>
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <IoStarOutline />
            <p>(122)</p>
          </div>
          <div className={styles.productdisplay_right_prices}>
            <div className={styles.productdisplay_right_price_old}>
              ${product.old_price}
            </div>
            <div className={styles.productdisplay_right_price_new}>
              ${product.new_price}
            </div>
            </div>
            <div className={styles.productdisplay_right_description}>
            Experience elegance and comfort with our beautifully 
            crafted dresses, designed to suit every occasion.
            </div>
            <div className={styles.productdisplay_right_size}>
              <h1>Select Size</h1>
              <div className={styles.productdisplay_right_sizes}>
                <div>S</div>
                <div>M</div>
                <div>L</div>
                <div>XL</div>
                <div>XXL</div>
              </div>
            </div>
            <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
            <p className={styles.productdisplay_right_category}>
              <span>Category : </span>Women ,T-Shirt ,Frock
            </p>
            <p className={styles.productdisplay_right_category}>
              <span>Tags : </span>Modern ,Latest
            </p>
          


            
        </div>
    </div>
  )
}
