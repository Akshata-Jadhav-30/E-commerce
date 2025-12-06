import React from 'react'
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import Button from 'react-bootstrap/Button';
const CartAmountToggle = ({amount,setIncrease,setDecrease}) => {
  return (
    <div>

         <Button variant="light" onClick={()=>setIncrease()} className='me-2 border-gray rounded'>
          <p className='mb-0 d-flex'><FaPlus /></p></Button>
        <span>{amount}</span>
        <Button  variant="light" onClick={()=>setDecrease()} className='ms-2 border-gray rounded'>
          <p className='mb-0 d-flex'><FaMinus /></p></Button>

    </div>
  )
}

export default CartAmountToggle