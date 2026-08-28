import {useState, useEffect} from 'react'
import Navbar from '../components/Navbar'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
const Billing = () => {
  let {id} = useParams()
  const [product, setProduct] = useState({})
  const [quantity, setQuantity] = useState(1)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [loading, setLoading] = useState(true)
  let navigate = useNavigate()

  useEffect(()=>{
    axios.get(`http://localhost:3000/products/${id}`)
      .then(response => setProduct(response.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false))
  },[id])

  function increment(){
    setQuantity(prev => prev + 1)
  }

  function decrement(){
    setQuantity(prev => Math.max(1, prev - 1))
  }

  function order(e){
    e.preventDefault()
    if (!name || !email || !phone || !address) {
      toast.error('Please fill all fields before placing an order.')
      return
    }

    let orderData = {
      productId:product.id,
      productName:product.name,
      productPrice:product.price,
      productImage:product.img,
      productQuantity:quantity,
      totalPrice:product.price * quantity,
      customer:{
        name:name,
        email:email,
        phone:phone,
        address:address
      },
      date:new Date().toLocaleString(),
      status:"pending"
    }

    axios.post("http://localhost:3000/orders",orderData)
      .then(()=>{
        toast.success("Order placed successfully 🎉")
        navigate("/productspage")
      })
      .catch(err => {
        console.log(err)
        toast.error('Unable to place order. Please try again.')
      })
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="status-page">Loading billing details...</div>
      </>
    )
  }

  if (!product?.id) {
    return (
      <>
        <Navbar />
        <div className="status-page">Product not found.</div>
      </>
    )
  }

  return (
    <>
      <Navbar/>
      <main className="page-section billing-page">
        <div className="billing-grid">
          <div className="billing-card">
            <img src={product.img} alt={product.name} />
            <div className="billing-info">
              <h1>{product.name}</h1>
              <p className="price">₹{product.price}.00</p>
              <div className="quantity-controls">
                <button className="btn btn-secondary" onClick={decrement}>-</button>
                <span>{quantity}</span>
                <button className="btn btn-secondary" onClick={increment}>+</button>
              </div>
              <p className="total">Total: ₹{product.price * quantity}.00</p>
            </div>
          </div>

          <div className="order-form-card">
            <h2>Shipping Details</h2>
            <form onSubmit={order} className="order-form">
              <input type="text" placeholder='Enter Name' value={name} onChange={(e)=>{setName(e.target.value)}} />
              <input type="email" placeholder='Enter Email' value={email} onChange={(e)=>{setEmail(e.target.value)}} />
              <input type="tel" placeholder='Phone number' value={phone} onChange={(e)=>{setPhone(e.target.value)}} />
              <textarea placeholder='Enter address' value={address} onChange={(e)=>{setAddress(e.target.value)}} />
              <button className="btn btn-primary" type="submit">Place Order</button>
            </form>
          </div>
        </div>
      </main>
    </>
  )
}

export default Billing