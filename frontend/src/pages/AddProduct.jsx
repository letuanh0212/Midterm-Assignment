import {
  Container,
  Box,
  TextField,
  Typography,
  Button,
  Paper
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../services/productService";
import Navbar from "../components/Navbar";

const AddProduct = () => {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    stock: ""
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });

      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || "Add failed");
    }
  };

  return (
    <>
      <Navbar />

      <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa', py: 4 }}>
        <Container maxWidth="sm">
        <Paper
          elevation={4}
          sx={{
            mt: 0,
            p: 4,
            borderRadius: 3,
            backgroundColor: 'white'
          }}
        >
          <Typography variant="h5" textAlign="center" mb={3}>
            🛒 Add New Product
          </Typography>

          {error && (
            <Typography color="error" textAlign="center" mb={2}>
              {error}
            </Typography>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
            display="flex"
            flexDirection="column"
            gap={2}
          >
            <TextField
              label="Product Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              label="Category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              label="Price"
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              label="Image URL"
              name="image"
              value={form.image}
              onChange={handleChange}
              required
              fullWidth
            />
            {form.image && (
              <Box
                sx={{
                  width: "100%",
                  height: 200,
                  borderRadius: 2,
                  overflow: "hidden",
                  border: "1px solid #ddd"
                }}
              >
                <Box
                  component="img"
                  src={form.image}
                  alt="preview"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                  }}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/300x200?text=Invalid+Image";
                  }}
                />
              </Box>
            )}
            <TextField
              label="Stock"
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              required
              fullWidth
            />

            {/* BUTTONS */}
            <Box display="flex" gap={2} mt={2}>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate("/products")}
              >
                ⬅ Back Home
              </Button>

              <Button
                type="submit"
                variant="contained"
                color="success"
                fullWidth
              >
                Add Product
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
    </>
  );
};

export default AddProduct;