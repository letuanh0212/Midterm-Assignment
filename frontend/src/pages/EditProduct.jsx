import {
  Container,
  Box,
  TextField,
  Typography,
  Button,
  Paper,
  CircularProgress
} from "@mui/material";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProduct, updateProduct } from "../services/productService";
import Navbar from "../components/Navbar";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  // FETCH PRODUCT
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getProduct(id);
        setForm(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Fetch failed");
      }
    };
    fetch();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProduct(id, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });

      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  if (!form)
    return <CircularProgress sx={{ display: "block", mx: "auto", mt: 5 }} />;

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
            ✏️ Edit Product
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

            {/* 🔥 PREVIEW IMAGE */}
            {form.image && (
              <Box
                component="img"
                src={form.image}
                alt="preview"
                sx={{
                  width: "100%",
                  height: 200,
                  objectFit: "cover",
                  borderRadius: 2
                }}
              />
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
                onClick={() => navigate("/")}
              >
                ⬅ Back Home
              </Button>

              <Button
                type="submit"
                variant="contained"
                color="warning"
                fullWidth
              >
                Update Product
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
    </>
  );
};

export default EditProduct;