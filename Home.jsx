import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-20">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
          <p className="text-lg mb-6">
            Explore amazing products and enjoy the best shopping experience!
          </p>
          <Link 
            to="/products" 
            className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200"
          >
            View Products
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
            <p className="text-gray-600">We deliver products quickly and safely.</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold mb-3">Best Quality</h3>
            <p className="text-gray-600">Top-quality items you will love.</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold mb-3">Easy Returns</h3>
            <p className="text-gray-600">Hassle-free returns and support.</p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Start Shopping Now</h2>
          <p className="text-gray-600 mb-6">Click below to explore our product collection.</p>
          <Link 
            to="/products"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            Shop Now
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Home
