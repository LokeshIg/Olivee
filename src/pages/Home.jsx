import React,{useState} from 'react'
import Banner from '../components/Banner'
import { FaPaperPlane, FaLock, FaUndoAlt, FaFacebookF, FaInstagram, FaPinterestP, FaTwitter } from "react-icons/fa";
import Navbar from '../components/Navbar'
import'./Home.css';
import Footer from './Footer';

function Home() {
 
  return (
    <>
    <Navbar/>
    <Banner/>
      <div className='home-image'>
        <img src="./homeimage/h1.png" alt="dd" />
         <img src="./homeimage/h2.png" alt="dd" />
          <img src="./homeimage/h3.png" alt="dd" />
           <img src="./homeimage/h4.png" alt="dd" />
            <img src="./homeimage/h5.png" alt="dd" />
             <img src="./homeimage/h6.png" alt="dd" />
              <img src="./homeimage/h7.png" alt="dd" />
              

      </div>
      <div className="footer-section">

      <h3 className="title">OLIVE | CONTEMPORARY LIFESTYLE</h3>
      <p className="subtitle">
        Official site of the contemporary lifestyle brand from the United Kingdom.
      </p>

      <div className="info-container">
        
        <div className="info-box">
          <FaPaperPlane className="icon" />
          <h4>WORLDWIDE DELIVERY</h4>
          <p>See our Delivery page for details</p>
        </div>

        <div className="info-box">
          <FaLock className="icon" />
          <h4>SECURE PAYMENTS</h4>
          <p>PCI DSS Compliant Checkout</p>
        </div>

        <div className="info-box">
          <FaUndoAlt className="icon" />
          <h4>SIMPLE RETURNS</h4>
          <p>Free returns for UK orders</p>
        </div>

      </div>

      <div className="social-icons">
        <FaFacebookF />
        <FaInstagram />
        <FaPinterestP />
        <FaTwitter />
      </div>

    </div>
    
    <Footer/>
   
    </>
  )
}

export default Home
