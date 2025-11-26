import React, {useContext} from 'react'
import './Product.css'
import { CartContext } from '../process/CartProvider'


function Product({Product}) {
    const {dispatch} = useContext(CartContext)
  return (
    <div className='product-card'>
        <img src={Product.thumbnail} className='product-img' alt={Product.title} />
        <div className="product-body">
            <h5 className="product-title"> {Product.title}</h5>
            <h5 className="product-price">€ {Product.price}</h5>
            
            <button className="product-btn" onClick={()=>dispatch({type:"Add",Product})}>Add to Cart</button>
        </div>
      
    </div>
  ) 
}

export default Product;
