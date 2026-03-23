import React, { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../services/productService";
import { Link, useSearchParams } from "react-router-dom";
import { parseToken } from "../services/userService";

const SearchPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";

  const token = localStorage.getItem("accessToken");
  const user = parseToken(token);
  const isAdmin = user?.role === "admin";

  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      const params = {};
      if (query) params.search = query;
      if (category) params.category = category;
      const res = await getProducts(params);
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || "Error searching products");
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteProduct(id);
      fetchSearchResults();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  useEffect(() => {
    fetchSearchResults();
  }, [query, category]);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>{error}</div>;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#343a40',
        color: 'white',
        padding: '15px 20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>Product Management App</h1>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Link to="/products">
              <button style={{
                padding: '10px 20px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
              >Back to Products</button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ padding: '20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
            Search Results {query && `for "${query}"`} {category && `in ${category}`}
          </h2>
          {products.length === 0 ? (
            <p style={{ textAlign: 'center', fontSize: '18px', color: '#666' }}>No products found.</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {products.map(p => (
                <div key={p._id} style={{
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  overflow: 'hidden',
                  transition: 'transform 0.3s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                  <div style={{ padding: '15px' }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>
                      <Link to={`/products/${p._id}`} style={{ textDecoration: 'none', color: '#007bff' }}>{p.name}</Link>
                    </h3>
                    <p style={{ margin: '5px 0', color: '#666' }}>Category: {p.category}</p>
                    <p style={{ margin: '5px 0', fontWeight: 'bold', color: '#28a745' }}>Price: ${p.price}</p>
                    <p style={{ margin: '5px 0', color: '#666' }}>Stock: {p.stock}</p>
                    {isAdmin && (
                      <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                        <Link to={`/products/edit/${p._id}`}>
                          <button style={{
                            padding: '8px 16px',
                            backgroundColor: '#ffc107',
                            color: 'black',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}>Edit</button>
                        </Link>
                        <button
                          onClick={() => handleDelete(p._id)}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                        >Delete</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
