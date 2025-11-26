import React,{useContext} from "react"
import './CartProduct.css'
import { CartContext } from "../process/CartProvider";

function CartProduct({product}) {
    const{cart,dispatch}=useContext(CartContext);

     const Increases=(id)=>{
        const Index=cart.findIndex(p=>p.id===id);
        if(cart[Index].quantity<10){
            dispatch({type:"Increase",id})
        }
     }
        const Decreases=(id)=>{
            const Index=cart.findIndex(p=>p.id===id);
            if(cart[Index].quantity>1){
                dispatch({type:"Decrease",id})
            }
        }

        return(
            <div className="cart-product">
                <img src={product.thumbnail} alt={product.title}/>
                <div className="cart-detail">
                    <h4>{product.title}</h4>
                    <h5>€  {product.price}</h5>
                    <div className="cart-buttons">
                        <button className="circle-btn" onClick={()=>Decreases(product.id)}>-</button>
                        <button className="qty-btn">{product.quantity}</button>
                        <button className="circle-btn" onClick={()=>Increases(product.id)}>+</button>
                    </div>
                    <button className='remove-btn' onClick={()=>dispatch({type:"Remove",id:product.id})}>Remove</button>
                </div>
            </div>
        )
}
export default CartProduct;

