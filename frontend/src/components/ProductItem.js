import React from 'react';

const ProductItem = ({ product, onEdit, onDelete }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <h3 className="product-name">{product.name}</h3>
        <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-stock'}`}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
      
      <div className="product-details">
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <span className="price">{formatPrice(product.price)}</span>
          <span className="category">{product.category}</span>
        </div>
        <div className="product-info">
          <span>Quantity: {product.quantity}</span>
          <span>Added: {formatDate(product.createdAt)}</span>
        </div>
      </div>
      
      <div className="product-actions">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => onEdit(product)}
        >
          Edit
        </button>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(product._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductItem;