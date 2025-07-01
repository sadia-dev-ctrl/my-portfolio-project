import React from 'react'
import styles from './Footer.module.css'
import { FaInstagram } from "react-icons/fa";
import { RiWhatsappLine } from "react-icons/ri";
import { FaPinterest } from "react-icons/fa6";

export default function Footer() {
  return (
    <div className={styles.footer}>
        <div className={styles.footer_logo}>
            <img src='/image/shopper-icon.jpg' alt=''/>

            <p>SHOPPER</p>
        </div>
        <ul className={styles.footer_links}>
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className={styles.footer_socials_icon}>
            <div className={styles.footer_icons_conatiner}>
            <FaInstagram />
            </div>
            <div className={styles.footer_icons_conatiner}>
            <FaPinterest />
            </div>
            <div className={styles.footer_icons_conatiner}>
                <RiWhatsappLine />
            </div>
        </div>
        <div className={styles.footer_copyright}>
            <hr/>
            <p>Copyright @ 20 2025 - All Right Reserved</p>

        </div>

        
   </div>
  )
}
