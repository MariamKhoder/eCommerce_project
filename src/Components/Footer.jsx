import React from 'react'

export default function Footer() {
  return (
    <div>
        <footer>
            <div className="container py-5 border-bottom border-secondary border-opacity-25 text-secondary">
                <div className="row g-5" style={{display:"flex",justifyContent:"space-between"}}>
                    <div className="col-12 col-md-5 col-lg-4">
                        <img className="w-25 mb-4" src="/logo.83ad3901.svg" alt="logo" />
                        <p className="small">
                            Lorem Ipsum is simply dummy text of the printing and typesetting
                            industry. Lorem Ipsum has been the industry's standard dummy text
                            ever since the 1500s, when an unknown printer took a galley of type
                            and scrambled it to make a type specimen book.
                        </p>
                    </div>
                    <div className="col-6 col-md-3 col-lg-2 left">
                        <h2 className="h6 fw-bold text-dark mb-4">Company</h2>
                        <ul className="list-unstyled small">
                            <li className="mb-2">
                                <a className="text-decoration-none text-secondary hover-underline-animation" href="#">Home</a>
                            </li>
                            <li className="mb-2">
                                <a className="text-decoration-none text-secondary hover-underline-animation" href="#">About us</a>
                            </li>
                            <li className="mb-2">
                                <a className="text-decoration-none text-secondary hover-underline-animation" href="#">Contact us</a>
                            </li>
                            <li className="mb-2">
                                <a className="text-decoration-none text-secondary hover-underline-animation" href="#">Privacy policy</a>
                            </li>
                        </ul>
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <h2 className="h6 fw-bold text-dark mb-4">Get in touch</h2>
                        <div className="small">
                            <p className="mb-2">+1-234-567-890</p>
                            <p className="mb-2">contact@iti.dev</p>
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-center py-4 small text-secondary">
                Copyright 2025 © ITI.dev All Right Reserved.
            </p>
        </footer>
      
    </div>
  )
}
