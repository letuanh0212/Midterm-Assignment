import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../services/productService";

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

  if (error) return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>{error}</div>;
  if (!product) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '600px',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '30px', color: '#333' }}>Product Detail</h2>
        <img src={product.image} alt={product.name} style={{
          width: '300px',
          height: '300px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '20px'
        }} />
        <div style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto' }}>
          <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '10px 0', color: '#333' }}>{product.name}</p>
          <p style={{ margin: '10px 0', color: '#666' }}><strong>Category:</strong> {product.category}</p>
          <p style={{ margin: '10px 0', color: '#28a745', fontSize: '20px', fontWeight: 'bold' }}><strong>Price:</strong> ${product.price}</p>
          <p style={{ margin: '10px 0', color: '#666' }}><strong>Stock:</strong> {product.stock}</p>
        </div>
        <div style={{ marginTop: '30px' }}>
          <Link to="/products">
            <button style={{
              padding: '12px 24px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#5a6268'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#6c757d'}
            >Back to List</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;