import {useEffect, useState} from 'react'
import Navbar from "../components/Navbar"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Productspage = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(()=>{
    axios.get("http://localhost:3000/products")
      .then(response => setProducts(response.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false))
  },[])

  function handleNavigate(id){
    navigate(`/productdetail/${id}`)
  }
  return (
    <>
      <Navbar/>
      <main className="page-section">
        <header className="section-header">
          <h1>All Products</h1>
          <p>Choose your favorite items and place orders from our catalog.</p>
        </header>

        <div id="products" className="products-grid">
          {loading ? (
            <p className="status-message">Loading products...</p>
          ) : products.length ? (
            products.map((product) => (
              <div className='product-card' key={product.id}>
                <img src={product.img} alt={product.name} />
                <div className="card-body">
                  <h2>{product.name}</h2>
                  <p className="price">₹{product.price}</p>
                  <button className="btn btn-primary" onClick={() => handleNavigate(product.id)}>
                    View Product
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="status-message">No products found.</p>
          )}
        </div>
      </main>
    </>
  )
}

export default Productspage