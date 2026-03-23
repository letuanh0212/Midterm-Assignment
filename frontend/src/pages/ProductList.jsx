import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CircularProgress,
  Box,
  Select,
  MenuItem,
  Pagination
} from "@mui/material";
import Navbar from "../components/Navbar.jsx";
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../services/productService";
import { Link, useNavigate } from "react-router-dom";
import { parseToken } from "../services/userService";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("user");
  const [page, setPage] = useState(1);
  const limit = 6; // số sản phẩm / trang

  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const data = parseToken(token);
      setRole(data?.role || "user");
    }
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Reset page khi category thay đổi
  useEffect(() => {
    setPage(1);
  }, [category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete product?")) return;

    try {
      await deleteProduct(id);
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const Detail = (id) => {
    navigate(`/products/${id}`);
  };

  // 🔥 CATEGORY LIST AUTO
  const categories = ["All", ...new Set(products.map(p => p.category))];


  const filteredProducts = products.filter(p =>
    category === "All" ? true : p.category === category
  );

  const totalPages = Math.ceil(filteredProducts.length / limit);
  const startIndex = (page - 1) * limit;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + limit
  );

  if (loading)
    return <CircularProgress sx={{ display: "block", mx: "auto", mt: 5 }} />;

  return (
    <>
      <Navbar />

      <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa', py: 4 }}>
        <Container sx={{ mt: 0 }}>

          {/* TOP BAR */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 4,
              flexWrap: "wrap",
              gap: 2,
              backgroundColor: 'white',
              p: 3,
              borderRadius: 2,
              boxShadow: 1
            }}
          >
          {/* FILTER */}
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          size="small"
          sx={{
            minWidth: 150,
            bgcolor: "#f5f5f5",
            borderRadius: 2,
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#1976d2"
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#1565c0"
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#0d47a1"
            },
            "& .MuiSvgIcon-root": {
              color: "#1976d2"
            }
          }}
        >
          {categories.map((c, i) => (
            <MenuItem
              key={i}
              value={c}
              sx={{
                "&:hover": { bgcolor: "#e3f2fd" },
                "&.Mui-selected": { bgcolor: "#bbdefb" }
              }}
            >
              {c}
            </MenuItem>
          ))}
        </Select>

          {/* ADMIN */}
          {role === "admin" && (
            <Button
              component={Link}
              to="/products/add"
              variant="contained"
              color="success"
            >
              + Add Product
            </Button>
          )}
        </Box>

     
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 4,
            backgroundColor: 'white',
            p: 3,
            borderRadius: 2,
            boxShadow: 1
          }}
        >
          {paginatedProducts.map((p) => (
            <Card
              key={p._id}
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                display: "flex",
                flexDirection: "column",
                height: "100%", 
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6
                }
              }}
            >
              {/* IMAGE */}
              <Box
                sx={{ overflow: "hidden", cursor: "pointer" }}
                onClick={() => Detail(p._id)}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={p.image || "https://via.placeholder.com/300"}
                  sx={{
                    transition: "0.3s",
                    "&:hover": {
                      transform: "scale(1.05)"
                    }
                  }}
                />
              </Box>

              {/* CONTENT */}
              <CardContent
                sx={{
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}
              >
                <Box>
                  <Typography variant="h6" gutterBottom>
                    {p.name}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {p.category}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{ color: "green", fontWeight: "bold", mt: 1 }}
                  >
                    ${p.price}
                  </Typography>
                </Box>

                {/* BUTTONS */}
                <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => Detail(p._id)}
                  >
                    View
                  </Button>

                  {role === "admin" && (
                    <>
                      <Button
                        component={Link}
                        to={`/products/edit/${p._id}`}
                        variant="outlined"
                        size="small"
                        color="warning"
                      >
                        Edit
                      </Button>

                      <Button
                        onClick={() => handleDelete(p._id)}
                        variant="outlined"
                        size="small"
                        color="error"
                      >
                        Delete
                      </Button>
                    </>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 4,
              backgroundColor: 'white',
              p: 2,
              borderRadius: 2,
              boxShadow: 1
            }}
          >
            <Pagination
              count={totalPages}
              page={page}
              onChange={(event, value) => setPage(value)}
              color="primary"
              size="large"
            />
          </Box>
        )}
      </Container>
    </Box>
    </>
  );
};

export default ProductList; 