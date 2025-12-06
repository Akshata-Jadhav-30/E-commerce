import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ProductList from './ProductList';
import { useFilterContext } from '../context/filterContext';
import Sort from './Sort';
import CategoryFilter from './CategoryFilter';
const Products = () => {
  const {filter_products} = useFilterContext()
  console.log("filter data",filter_products)
  return (
    <div className='pt-4'>
        <Row>
            <Col  md={12} lg={4} className='pt-4' >
            <CategoryFilter />
            </Col>

            <Col sm={12} md={12} lg={8}>
             <div className='d-flex'>
          <Sort />
        </div>
            <ProductList />
            </Col>
        </Row>
    </div>
  )
}

export default Products;