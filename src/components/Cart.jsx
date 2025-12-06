import React from 'react'
import { useCartContext } from '../context/cartContext'
import Table from 'react-bootstrap/Table';
import CartItem from './CartItem';

const Cart = () => {
  const {cart,subtotal, shipping_fee} = useCartContext()
   const grandTotal = subtotal + shipping_fee;

    if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <h2>Your Cart is Empty</h2>
        <p>Add items to proceed</p>
      </div>
    );
  }
  return (
    <div className='pt-4'>
      <Table responsive className='cart-table'>
        <thead>
          <tr>
            <th>Images</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
             <th>Total</th>
            <th>Remove</th>
          </tr>

        </thead>
        <tbody>
        {cart.map((curElem)=>{
          return(
         <CartItem key={curElem.id} {...curElem} />
          )
        })}
        </tbody>
      </Table>
       <div className="cart-totals">
        <p>Total: <strong>₹{subtotal}</strong></p>
        <p>Delivery Fee: <strong>₹{shipping_fee}</strong></p>
        <h3>Total Amount: <strong>₹{grandTotal}</strong></h3>
      </div>
    </div>
  )
}

export default Cart