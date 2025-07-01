import React, { useContext } from 'react'
import styles from './ShopCategory.module.css'
import { ShopContext } from '../components/Context/ShopContext'
import Item from '../components/Item/Item';
import all_product from '../components/Asset/all_product';
import { MdOutlineArrowDropDown } from "react-icons/md";
export default function ShopCategory(props) {
  const {all_product}=useContext(ShopContext);
  console.log(all_product);
  return (
    <div className={styles.shop_category}>
      <img className={styles.shopcategory_banner} src={props.banner} alt=''/>
      <div className={styles.shopcategory_indexSort}>
        <p>
          <span>Showing 1-8</span>out of 36 products
        </p>
        <div className={styles.shopcategory_sort}>
          Sort by <MdOutlineArrowDropDown />

        </div>
      </div>
      <div className={styles.shopcategory_products}>
        {all_product.map((item,i)=>{
          if(props.category===item.category){
            return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>

          }
          else{
            return null;
          }
        })}
      </div>
      <div className={styles.shopcategory_loadmore}>
        Explore More
      </div>

    </div>
  )
}
