import React, { useState, useEffect } from "react";

export default function Slider() {
    const sliderData = [
    {
      id: 1,
      title: "Experience Pure Sound - Your Perfect Headphones Awaits!",
      offer: "Limited Time Offer 30% Off",
      buttonText1: "Buy now",
      buttonText2: "Find more",
      imgSrc: "/header_playstation_image.f40d654c.png",
    },
    {
      id: 2,
      title: "Next-Level Gaming Starts Here - Discover PlayStation 5 Today!",
      offer: "Hurry up only a few lefts!",
      buttonText1: "Shop Now",
      buttonText2: "Explore Deals",
      imgSrc: "/header_macbook_image.2135a26c.png",
    },
    {
      id: 3,
      title: "Power Meets Elegance - Apple MacBook Pro is Here for you!",
      offer: "Exclusive Deal 40% Off",
      buttonText1: "Order Now",
      buttonText2: "Learn More",
      imgSrc: "/header_headphone_image.cb07f9d4.png",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [sliderData.length]);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="overflow-hidden position-relative div-slider">
      <div
    className="d-flex"
      style={{
      transform: `translateX(-${currentSlide * 100}%)`,
      transition: 'transform 0.7s ease-in-out', 
  }}
>
        {sliderData.map((slide, index) => (
          <div
            key={slide.id}
            className="d-flex flex-column flex-md-row align-items-center justify-content-between  py-4 px-3 px-md-5 mt-4 rounded-3 w-100 flex-shrink-0 slider"
          >
            <div className="md:ps-5 mt-4 mt-md-0 slider-content">
              <p className=" pb-1">{slide.offer}</p>
              <h1 className="h4 h1-md-responsive font-weight-bold" style={{ maxWidth: '500px' }}>
                {slide.title}
              </h1>
              <div className="d-flex align-items-center mt-3 mt-md-4">
                <button className="btn rounded-pill text-white font-weight-bold me-3 px-4 py-2 button-1">
                  {slide.buttonText1}
                </button>
                <button className="btn d-flex align-items-center font-weight-bold button-2">
                  {slide.buttonText2}
                  <img src="/arrow_icon.d7b7908f.svg" alt="arrow_icon" className="ms-2" style={{ width: '15px' }} />
                </button>
              </div>
            </div>
            <div className="d-flex align-items-center flex-grow-1 justify-content-center">
              <img
                className="img-fluid"
                src={slide.imgSrc}
                alt={`Slide ${index + 1}`}
                style={{ width: '300px' }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center gap-2 mt-4">
        {sliderData.map((_, index) => (
          <div
            key={index}
            onClick={() => handleSlideChange(index)}
            className={`rounded-circle cursor-pointer ${
              currentSlide === index ? "circle" : "bg-secondary opacity-25"
            }`}
            style={{ width: '7px', height: '7px' }}
          ></div>
        ))}
      </div>
    </div>
  );
  
}
