import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import  '../styles/card.css'
import { MainButton } from '../custom/Button1';
import YourCart from '../components/YourCart';
import OrderSummary from '../components/OrderSummary';
//import CartProvider from '../components/Context/CartProvider';
import {useNavigate} from 'react-router-dom'

function Cart() {
  const navigate = useNavigate();
    const goShopping = () => {
    navigate('/shop');
  };
  return (
    <>
    {/* <CartProvider> */}
      <Container className='mt-5' style={{fontFamily: "Outfit",color:'rgb(75, 85, 99)'}}>
      <Row>
        <Col xs={8} >
           <YourCart></YourCart>
           <Container className='p-2 ms-3'>
           <span><Button className='bg-white border-light' onClick={goShopping}><img src='/arrow_right_icon_colored.4e96635b.svg'></img></Button></span>
           <span className='orange mb-2'>Continue Shopping</span>
           </Container>
        </Col>
        <Col></Col>
        <Col xs={3} className='bg-light'>
        <OrderSummary></OrderSummary>
        </Col>
      </Row>
      </Container>
      {/* </CartProvider> */}
    </>
  )
}

export default Cart
