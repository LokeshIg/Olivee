import React,{useState} from 'react'
import Data from '../Datam.json';
import Product from '../components/Product'
import Navbar from '../components/Navbar'

import Footer from './Footer';



function men() {
       const [products,setProducts]=useState(Data);
        return (
          <>
          <Navbar/>
           
      <div className='div-container'>
      <h2>Free UK shipping for orders of £95 or more | UK free return.</h2>
     
      <div className="product-container">
        {products.map((prod)=>(
          <Product key={prod.id} Product={prod}/>
        ))}
      </div>
    </div>
    <Footer/>
          </>
  )
}

export default men
