import React from 'react'
import { useProductContext } from '../context/productContext'
import Row from 'react-bootstrap/Row';
import Product from './Product';

const FeatureProducts = () => {

    const {isLoading ,featureProducts} = useProductContext()
   console.log("feature products = ", featureProducts);
   if(isLoading){
     return (
    <div>...Loading</div>
  )
   }
   return(
    <div className='mb-4'>
      <h3 className='text-center'>Our Feature Product</h3>
      <Row className='p-4 w-100'>
        {
          featureProducts.map((curElem)=>(
            <Product key={curElem.id} {...curElem} />
          ))
        }
     
      </Row>
    </div>
   )
 
}

export default FeatureProducts