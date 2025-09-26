import React from 'react'
import Lottie from 'lottie-react';
import successAnim from '../assets/Success.json';
function OrderPlaced() {
  return (
    <>
    <div style={{ textAlign: 'center', marginTop: '200px' }}>
      <div style={{ width: 150, margin: '0 auto' }}>
        <Lottie animationData={successAnim} loop={false} />
      </div>
      <h3 style={{ fontWeight: 'bold', color: '#1f2937' }}>Order Placed Successfully</h3>
    </div>
    </>
  )
}

export default OrderPlaced
