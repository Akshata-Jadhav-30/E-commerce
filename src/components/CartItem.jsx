import React from 'react'
import { useCartContext } from '../context/cartContext'
import { MdDelete } from "react-icons/md";
const CartItem = ({id, image,name,amount,price}) => {
    const {removeItem} = useCartContext()
  return (
   <tr className='cart-row align-middle text-center'>
    {/* className='className="d-flex justify-content-center"' */}
      <td  >
        <img 
          src={`/src/assets/${image}`} 
          alt={name} 
          style={{ width: "60px", height: "60px", objectFit: "cover" }} 
        />
      </td>

      <td className='text'><h6>{name}</h6></td>

      <td className='text'>₹{price}</td>

      <td className='text'>{amount}</td>

      <td className='text'>₹{price * amount}</td>
     
{/*  */}
      <td className="d-flex justify-content-center align-items-center">
        <button onClick={()=>removeItem(id)} className='border-gray d-flex align-item-center rounded '><MdDelete /></button>
        </td>
         <td>
        
      </td>
  </tr>
  )
}

export default CartItem