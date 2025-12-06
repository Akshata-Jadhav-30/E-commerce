import React, { useState } from 'react'
import CartAmountToggle from './CartAmountToggle'
import { NavLink } from 'react-router-dom'
import { useCartContext } from "../context/cartContext"
const AddToCart = ({product}) => {
  const {addToCart} = useCartContext()
    const [amount , setAmount] = useState(1)
     if (!product) return null; 
    const {id,stock,price} = product
    const setIncrease =()=>{
  amount < stock ? setAmount(amount+1) : setAmount(stock)
    }
    const setDecrease =()=>{
        amount > 1 ? setAmount(amount -1 ) : setAmount(1)

    }
  return (
    <div>
         <CartAmountToggle amount={amount} setIncrease={setIncrease} setDecrease={setDecrease} />
          <NavLink to="/Cart" onClick={() => addToCart(id, product, amount)} >
            <button className='mt-2 border-gray rounded btn-blue'>Add to Cart</button>
            </NavLink>

    </div>
  )
}

export default AddToCart