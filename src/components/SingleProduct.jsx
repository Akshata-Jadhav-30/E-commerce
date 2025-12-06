import React, { useEffect } from 'react'
import { NavLink, useParams } from 'react-router-dom';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import products from "../data/productsjson.json"
import { useProductContext } from '../context/productContext';
import AddToCart from './AddToCart';

const SingleProduct = () => {

    const {getSingleProduct, isSingleLoading, singleProducts} = useProductContext()

     // STOP error: singleProducts may be undefined at first render
 if (isSingleLoading) {
    return <h2>Loading...</h2>;
  }

  if (!singleProducts) {
    return <h2>No product found</h2>;
  }
         const { id: alias, name, company, price,category,image,} = singleProducts;
    const {id} = useParams()
console.log("single product",singleProducts)

    useEffect(()=>{
getSingleProduct(id)
    },[id])


  return (
    <div className='pt-4'>
      <Row>
        <Col>
    <img src={`/src/assets/${image}`} className='single-image' ></img>
    </Col>
    <Col className='text-start'>
    <h3>{name}</h3>
    <p className='mb-0'>Category: <b>{category}</b></p>
    <p className='mb-0'>Brandy: <b>{company}</b></p>
    <hr />
   
    <h4>{price}</h4>
   <AddToCart  product={singleProducts}/>
  
</Col>
    </Row>
    </div>
  )
}

export default SingleProduct;