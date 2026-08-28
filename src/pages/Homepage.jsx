import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'

const Homepage = () => {
  let navigate = useNavigate()
  return (
    <>
      <Navbar/>
      <section className="hero-section">
        <div className="hero-copy">
          <h1>Welcome to <span className="accent-text">Cartify</span> 🛒</h1>
          <h2>Discover the best products at unbeatable prices.</h2>
          <button className="btn btn-primary" onClick={()=>navigate("/productspage")}>Shop Now</button>
        </div>
      </section>

      <main className="page-section">
        <header className="section-header">
          <h1>Shop by Category</h1>
          <p>Explore trending categories curated for your needs.</p>
        </header>

        <div className="category-grid">
          <div className="category-card">
            <img src="https://5.imimg.com/data5/SELLER/Default/2022/1/QZ/AO/RT/142262681/istockphoto-1301394040-170667a.jpg" alt="Electronics" />
            <h3>Electronics</h3>
          </div>
          <div className="category-card">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/068/733/167/small/the-apple-products-that-are-on-the-table-uniquely-crafted-for-your-design-needs-photo.jpg" alt="Gadgets" />
            <h3>Gadgets</h3>
          </div>
          <div className="category-card">
            <img src="https://dalpl.co.in/wp-content/uploads/2024/05/bigstock-Wicker-Basket-With-Assorted-Or-56073449.jpg" alt="Fashion" />
            <h3>Fashion</h3>
          </div>
        </div>
      </main>
    </>
  )
}

export default Homepage