import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import  '../styles/card.css'
import { MainButton } from '../custom/Button1';
import { useNavigate } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

function OrderSummary() {
     const [show, setShow] = useState(false);
    const {totalPrice,tax,cart} = useAppContext();
    const navigate = useNavigate();
    const goToCart = () => {
    if(cart.length) navigate('/cart/orders');
    else setShow(true);
  };
  const handleClick=(e)=>{
    e.preventDefault();
  }
  return (
    <>
        {show && (
            alert("Cart is empty")
      )}   
                <Container className='d-flex justify-content-between mt-3 mb-3 pb-4 border-bottom border-secondary-subtle color-secondary'>
            <span style={{fontSize:'24px',fontWeight:'500'}}>Order Summary</span>
            </Container>
            <Container className='border-bottom border-secondary-subtle pb-4'>
                <Form>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>SELECT ADDRESS</Form.Label>
                    <Form.Control type="text" placeholder="Enter Address" className='pt-3 pb-3'/>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>PROMO CODE</Form.Label>
                    <Form.Control type="text" placeholder="Enter promo code"  className='pt-3 pb-3'/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formBasicCheckbox">
                    </Form.Group>
                    <MainButton onClick={handleClick}>Apply</MainButton>
                </Form>
            </Container>
            <Container className='mt-3 border-bottom border-secondary-subtle'>
                <Container className='d-flex justify-content-between pb-3'>
                <span className='text-color'>Price</span>
                <span className='order-summary'>${totalPrice()}</span>
                </Container>
                <Container className='d-flex justify-content-between pb-3'>
                <span className='text-color'>Shipping Fee</span>
                <span className='order-summary'>free</span>
                </Container>
                <Container className='d-flex justify-content-between pb-3'>
                <span className='text-color'>Tax (2%)</span>
                <span className='order-summary'>${tax()}</span>
                </Container>
            </Container>
            <Container className='mt-3 mb-3'>
                <Container className='d-flex justify-content-between pb-3'>
                <span className='order-summary fs-5'>Total</span>
                <span className='order-summary fs-5'>${totalPrice()+tax()}</span>
                </Container>
                <MainButton style={{width:'200px'}} onClick={goToCart}>Place Order</MainButton>
            </Container>
    </>
  )
}

export default OrderSummary
