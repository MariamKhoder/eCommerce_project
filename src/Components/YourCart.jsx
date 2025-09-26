import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import  '../styles/card.css'
import { MainButton } from '../custom/Button1';
import Container from 'react-bootstrap/Container';
import { useAppContext } from '../context/AppContext';

function YourCart() {
    const {deleteHandler,increase,decrease,cart,totalQuantity} = useAppContext();
    console.log(cart);
  return (
    <>
       <Container className='d-flex justify-content-between mt-3 mb-3 pb-3 border-bottom border-secondary-subtle'>
            <span style={{fontSize:'30px'}}>Your <span className='orange'>Cart</span></span>
            <span style={{fontSize:'20px'}}>{totalQuantity()} Items</span>
            </Container>
        <table className="table table-borderless text-color">
            <thead>
                <tr>
                <th scope="col" className='text-color'>Product Details</th>
                <th scope="col"className='text-color'>Price</th>
                <th scope="col"className='text-color'>Quantity</th>
                <th scope="col"className='text-color'>Subtotal</th>
                </tr>
                <tr>
                <td colSpan={4} style={{ height: '20px' }}></td> 
                </tr>
            </thead>
            <tbody>
                {cart.map((product)=>(
                    <tr key={product.id}>
                <td className='d-flex'>
                    <div><img src={product.img} style={{width:'80px', height:'80px'}}></img></div>
                    <div className='ms-2 mt-3 color-dark' style={{fontSize:'14px',fontWeight:'400'}}>
                        <div>{product.name}</div>
                        <Button size='sm' variant='white' style={{fontSize:'12px' , paddingLeft:'1px',fontWeight:'600',color:'rgb(234, 88, 12)'}} onClick={()=>deleteHandler(product.id)}>Remove</Button>
                    </div>
                </td>
                <td className='pt-4 text-color'>${product.price}</td>
                <td className='pt-4 ps-3 text-color'>
                    <span><button className='border border-light bg-white'onClick={()=>decrease(product.id)}><img src='/decrease_arrow.49ede825.svg'></img></button></span>
                    <span className='ms-2 me-2'>{product.quantity}</span>
                    <span><button className='border border-light bg-white' onClick={()=>increase(product.id)}><img src='/increase_arrow.debd242b.svg'></img></button></span>
                    </td>
                <td className='pt-4 text-color'>${product.price*product.quantity}</td>
                </tr>
                ))}
            </tbody>
        </table>
    </>
  )
}

export default YourCart
