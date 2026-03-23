import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  CircularProgress,
  Box
} from "@mui/material";

import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { searchProducts } from "../services/productService";
import Navbar from "../components/Navbar"; // 🔥 thêm

const SearchPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const navigate = useNavigate(); // 🔥 để click card

  const query = searchParams.get("q") || "";

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await searchProducts(query);
        setProducts(res.data || []);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetch();
  }, [query]);

  if (loading)
    return <CircularProgress sx={{ display: "block", mx: "auto", mt: 5 }} />;

  return (
    <>
      {/* 🔥 NAVBAR */}
      <Navbar />

      <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa', py: 4 }}>
        <Container sx={{ mt: 0 }}>
          <Box sx={{
            backgroundColor: 'white',
            p: 3,
            borderRadius: 2,
            boxShadow: 1,
            mb: 4
          }}>
            <Typography variant="h5" mb={0}>
              Results for "{query}"
            </Typography>
          </Box>

          <Box sx={{
            backgroundColor: 'white',
            p: 3,
            borderRadius: 2,
            boxShadow: 1
          }}>
            <Grid container spacing={4}>
              {products.map((p) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p._id}>
                  <Card
                    sx={{
                      cursor: "pointer",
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
                    onClick={() => navigate(`/products/${p._id}`)}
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

                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" gutterBottom>
                        {p.name}
                      </Typography>
                      <Typography color="text.secondary" gutterBottom>
                        {p.category}
                      </Typography>
                      <Typography
                        color="green"
                        sx={{ fontWeight: "bold", fontSize: "1.1rem" }}
                      >
                        ${p.price}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default SearchPage; 