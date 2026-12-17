import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Product.css';

function Product() {
  const { id, name } = useParams();
  const navigate = useNavigate();

  const [productId, setProductId] = useState(id || '');
  const [productName, setProductName] = useState(name || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productId.trim() || !productName.trim()) return;

    // Encode values to safely handle spaces or special characters in the URL
    navigate(`/product/${encodeURIComponent(productId)}/${encodeURIComponent(productName)}`);
  };

  return (
    <div className="product-page">
      <div className="product-card">
        <h2>Find or Add Product</h2>
        <p className="product-subtitle">
          Enter the product details below to update the URL parameters.
        </p>

        {/* Form to capture ID and Name */}
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="productId">Product ID</label>
            <input
              id="productId"
              type="text"
              placeholder="e.g. 101"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="productName">Product Name</label>
            <input
              id="productName"
              type="text"
              placeholder="e.g. SEO Audit Package"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary full-width">
            Submit to URL
          </button>
        </form>

        {/* Display URL Params after submission */}
        {id && name && (
          <div className="param-result">
            <h3>Active URL Parameters</h3>
            <p>
              <strong>Product ID:</strong> {id}
            </p>
            <p>
              <strong>Product Name:</strong> {name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Product;
