import {useState,useEffect} from 'react'
import Navbar from "../components/Navbar"
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Productdetail = () => {
  let {id} = useParams()
  let navigate = useNavigate()
  const [product,setProduct] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    axios.get(`http://localhost:3000/products/${id}`)
      .then(response => setProduct(response.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false))
  },[id])

  function handleNavigate(productId){
    navigate(`/billing/${productId}`)
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="status-page">Loading product details...</div>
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
      <main className="page-section product-detail">
        <div className="detail-card">
          <img src={product.img} alt={product.name} />
          <div className="detail-body">
            <h1>{product.name}</h1>
            <p className="price">₹{product.price}.00</p>
            <p className="description">{product.description}</p>
            <p className="rating">Ratings: ⭐{product.ratings}/5</p>
            <button className="btn btn-primary" onClick={() => handleNavigate(product.id)}>
              Place Order
            </button>
          </div>
        </div>
      </main>
    </>
  )
}

export default Productdetail