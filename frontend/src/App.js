import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import { productAPI } from './services/api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0
  });

  // Fetch products
  const fetchProducts = async (page = 1) => {
    try {
      setLoading(true);
      const response = await productAPI.getProducts(page, 10);
      setProducts(response.data);
      setPagination({
        page: response.page,
        pages: response.pages,
        total: response.total
      });
    } catch (error) {
      toast.error('Failed to fetch products');
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle create product
  const handleCreate = async (productData) => {
    try {
      await productAPI.createProduct(productData);
      toast.success('Product created successfully!');
      fetchProducts(); // Refresh the list
      setShowForm(false);
    } catch (error) {
      toast.error(error.error || 'Failed to create product');
      console.error('Error creating product:', error);
    }
  };

  // Handle update product
  const handleUpdate = async (id, productData) => {
    try {
      await productAPI.updateProduct(id, productData);
      toast.success('Product updated successfully!');
      fetchProducts(); // Refresh the list
      setEditingProduct(null);
      setShowForm(false);
    } catch (error) {
      toast.error(error.error || 'Failed to update product');
      console.error('Error updating product:', error);
    }
  };

  // Handle delete product
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.deleteProduct(id);
        toast.success('Product deleted successfully!');
        fetchProducts(); // Refresh the list
      } catch (error) {
        toast.error(error.error || 'Failed to delete product');
        console.error('Error deleting product:', error);
      }
    }
  };

  // Handle edit product
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Handle form close
  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Product Management System</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          Add New Product
        </button>
      </header>

      <main className="main-content">
        {showForm && (
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? handleUpdate : handleCreate}
            onClose={handleFormClose}
          />
        )}

        <ProductList
          products={products}
          loading={loading}
          pagination={pagination}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onPageChange={fetchProducts}
        />
      </main>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;