import React from 'react';
import ProductItem from './ProductItem';

const ProductList = ({ 
  products, 
  loading, 
  pagination, 
  onEdit, 
  onDelete, 
  onPageChange 
}) => {
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products found</h3>
        <p>Start by adding your first product!</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="products-header">
        <h2>Products ({pagination.total})</h2>
      </div>
      
      <div className="products-grid">
        {products.map(product => (
          <ProductItem
            key={product._id}
            product={product}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            onClick={() => onPageChange(pagination.page - 1)}
            disabled={pagination.page <= 1}
            className="btn btn-secondary"
          >
            Previous
          </button>
          
          <span className="page-info">
            Page {pagination.page} of {pagination.pages}
          </span>
          
          <button
            onClick={() => onPageChange(pagination.page + 1)}
            disabled={pagination.page >= pagination.pages}
            className="btn btn-secondary"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;