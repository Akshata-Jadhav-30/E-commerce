import React from 'react'
import { NavLink } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import  "../style/ProductCard.scss";

const Product = (curElem) => {
    const { id, name, price, image } = curElem;
    return (
      
            <Col className='h-auot my-2 product-card' sm={6} md={6} lg={4} >

                <Card className='h-100'>
                    <NavLink to={`/SingleProduct/${id}`} className="single-product-link" >
                        <Card.Img src={`/src/assets/${image}`} />
                        <Card.Body>
                            <div><h6>{name}</h6>
                            <p>price:{price}</p></div>
                            
                        </Card.Body>


                    </NavLink>
                </Card>


            </Col>
      
    )
}

export default Product