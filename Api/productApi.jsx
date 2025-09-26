import axios from 'axios'
const BASE_URL = 'http://localhost:6010/products'

const getAllProducts = async ()=> axios.get(BASE_URL);
const deleteProducts = async(productId)=>axios.delete(`${BASE_URL}/${productId}`) ;
const getProductById = async(productId)=>axios.get(`${BASE_URL}/${productId}`)
export {getAllProducts,deleteProducts,getProductById}