import React,{useState} from 'react'
import Data from '../Data.json';
import Product from '../components/Product'
import Navbar from '../components/Navbar'
import './Women.css';
import Footer from './Footer';



function Women() {
       const [products,setProducts]=useState(Data);
        return (
          <>
          <Navbar/>
           
      <div className='div-container'>
      <h2>Free UK shipping for orders of £95 or more | Add £6.00 to your order to qualify for free shipping within the UK.</h2>
     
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

export default Women
