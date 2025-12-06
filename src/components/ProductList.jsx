import React from 'react'
import Product from './Product'
import Row from 'react-bootstrap/Row';
import { useFilterContext } from '../context/filterContext';
const ProductList = () => {
  const{filter_products} = useFilterContext()
  return (
    <div>
        <Row className='w-100 product-list'>
      {/* {filter_products.map((curElem,id) =>(
        <>
        <Product key={id} {...curElem} />
        </>
      ))} */}

      {(filter_products ?? []).map((curElem, id) => (
  <Product key={id} {...curElem} />
))}
      
      </Row>
    </div>
  )
}

export default ProductList