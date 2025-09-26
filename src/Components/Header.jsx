import React from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import { FaShoppingCart, FaHeart, FaUser } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import '../css/index.css';
import { useAppContext } from '../context/AppContext'; 

export default function Header() {
  const {favCount,totalQuantity } = useAppContext();
  return (
    <div>
      <Navbar bg="white" expand="lg" className="border-bottom border-secondary px-5 ">
        <Navbar.Brand href="/">
          <img src="/logo.83ad3901.svg" alt="" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto fw-medium text-dark">
            <NavLink to="/" className="nav-link">Home</NavLink>
            <NavLink to="shop" className="nav-link">Shop</NavLink>
            <NavLink to="#" className="nav-link">Login</NavLink>
          </Nav>
          
          <Nav className="d-flex align-items-center">
            <NavLink to="/cart" className="mx-2 fs-5 position-relative">
              <FaShoppingCart color='#595959' />
              {totalQuantity() > 0 && (
                <span className="badge  rounded-pill position-absolute top-2 start-100 translate-middle">
                  {totalQuantity()}
                </span>
              )}
            </NavLink>
            <Nav.Link href="#" className="mx-2 fs-5 position-relative">
              <FaHeart />
              {favCount > 0 && (
                <span className="badge  rounded-pill position-absolute top-2 start-100 translate-middle">
                  {favCount}
                </span>
              )}
            </Nav.Link>
            <Nav.Link href="#" className="mx-2 fs-5 userIcon"><FaUser /></Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </div>
  )
}