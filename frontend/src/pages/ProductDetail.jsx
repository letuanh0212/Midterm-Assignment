import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../services/productService";
import Navbar from "../components/Navbar";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProduct(id);
        setProduct(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching product");
      }
    };
    fetchProduct();
  }, [id]);

  if (error) return (
    <>
      <Navbar />
      <div style={{ textAlign: 'center', padding: '50px', color: 'red', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>{error}</div>
    </>
  );
  if (!product) return (
    <>
      <Navbar />
      <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>Loading...</div>
    </>
  );

  return (
    <>
      <Navbar />
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#f8f9fa',
        fontFamily: 'Arial, sans-serif',
        padding: '40px 20px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '600px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{ marginBottom: '30px', color: '#333', fontSize: '28px', fontWeight: 'bold' }}>Product Detail</h2>
          <img src={product.image} alt={product.name} style={{
            width: '300px',
            height: '300px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '20px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }} />
          <div style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto' }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0', color: '#333' }}>{product.name}</p>
            <p style={{ margin: '10px 0', color: '#666', fontSize: '16px' }}><strong>Category:</strong> {product.category}</p>
            <p style={{ margin: '10px 0', color: '#28a745', fontSize: '22px', fontWeight: 'bold' }}><strong>Price:</strong> ${product.price}</p>
            <p style={{ margin: '10px 0', color: '#666', fontSize: '16px' }}><strong>Stock:</strong> {product.stock}</p>
          </div>
          <div style={{ marginTop: '30px' }}>
            <Link to="/products">
              <button style={{
                padding: '15px 30px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                fontWeight: 'bold'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
              >Back to List</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;