
import React, { useState, useEffect } from "react";
import Slider from "../Components/Slider";
import PopularProducts from "../Components/PopularProducts";
import '../css/index.css';
import '../css/promo.css';

const products = [
  {
    id: 1,
    title: "Unparalleled Sound",
    description: "Experience crystal-clear audio with premium headphones.",
    img: "/girl_with_headphone_image.8cdb8255.png",
  },
  {
    id: 2,
    title: "Stay Connected",
    description: "Compact and stylish earphones for every occasion.",
    img: "/girl_with_earphone_image.604badd7.png",
  },
  {
    id: 3,
    title: "Power in Every Pixel",
    description: "Shop the latest laptops for work, gaming, and more.",
    img: "/boy_with_laptop_image.19edbd3e.png",
  },
];

export default function Home() {
  return (
    <div>
    <Slider/>
    <PopularProducts/>  
    {/* featured product section */}
     <section className="featured-section container my-5">
      <h2 className="section-title text-center fw-bold mb-4">
        Featured <span>Products</span>
      </h2>
      <div className="featured-products">
        {products.map((p) => (
          <div className="featured-card" key={p.id}>
            <img src={p.img} alt={p.title} className="featured-img" />
            <div className="featured-overlay">
              <h5>{p.title}</h5>
              <p>{p.description}</p>
              <button className="featured-btn">Buy now </button>
            </div>
          </div>
        ))}
      </div>
    </section>
    {/* {level up section} */}
    <section className="promo-subscribe-wrapper">
        <div className="gaming-banner container rounded-3 my-5 py-5 px-4 d-flex flex-column flex-md-row align-items-center justify-content-between text-center text-md-start">
          <img
            src="/jbl_soundbox_image.c02bcfd7.png"
            alt="Gaming Speaker"
            className="gaming-img img-fluid mb-4 mb-md-0"
          />
          <div className="gaming-text mx-md-4">
            <h2>Level Up Your <br /> Gaming Experience</h2>
            <p className="text-muted">
              From immersive sound to precise controls—everything you need to win
            </p>
            <button className="start-button">Start Now</button>
          </div>
          <img
            src="/md_controller_image.036005e4.png"
            alt="Gamepad"
            className="gaming-img img-fluid mt-4 mt-md-0"
          />
        </div>

        <div className="subscribe-box text-center my-5 sub">
          <h2 className="fw-bold">Subscribe now &amp; get 20% off</h2>
          <p className="text-muted mb-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <div className="d-flex justify-content-center ">
            <input
              type="email"
              placeholder="Enter your email id"
              className="form-control subscribe-input"
            />
            <button className=" subscribe-btn">Subscribe</button>
          </div>
        </div>
      </section>
 
    </div>
  )
}