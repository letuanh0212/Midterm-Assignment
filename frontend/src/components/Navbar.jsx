import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Button,
  Avatar
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { searchProducts } from "../services/productService";
import { parseToken } from "../services/userService";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const user = parseToken(localStorage.getItem("accessToken"));

  // ✅ SYNC URL → INPUT
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get("q") || "");
  }, [location.search]);

  // ✅ ESC đóng dropdown
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setShowDropdown(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // ✅ SEARCH REALTIME
  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        setShowDropdown(false);
        return;
      }

      try {
        const { data } = await searchProducts(query);
        setResults(data.slice(0, 5));
        setShowDropdown(true);
      } catch (err) {
        console.error(err);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [query]);
  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim()) {
        navigate(`/search?q=${query}`);
      }
    }, 500); // delay để mượt

    return () => clearTimeout(delay);
  }, [query]);
  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    navigate(`/search?q=${query}`);
    setShowDropdown(false);
  };

  const handleSelect = (id) => {
    navigate(`/products/${id}`);
    setShowDropdown(false);
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setShowDropdown(false);
    navigate("/products");
  };

  // 🔥 highlight keyword
  const highlight = (text) => {
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} style={{ fontWeight: "bold", color: "#1976d2" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', boxShadow: 3 }}>
      <Toolbar>

        {/* LOGO */}
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigate("/products")}
        >
          🛒 Product App
        </Typography>

        {/* SEARCH */}
        <Box sx={{ position: "relative", width: 350 }}>
          <form onSubmit={handleSearch}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "white",
                px: 1,
                borderRadius: 2
              }}
            >
              <SearchIcon />
              <InputBase
                placeholder="Search product..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                sx={{ ml: 1, flex: 1 }}
              />
              {query && (
                <IconButton onClick={handleClear}>
                  <ClearIcon />
                </IconButton>
              )}
            </Box>
          </form>

          {/* DROPDOWN */}
          {showDropdown && results.length > 0 && (
            <Paper
              sx={{
                position: "absolute",
                width: "100%",
                mt: 1,
                zIndex: 10,
                maxHeight: 300,
                overflowY: "auto"
              }}
            >
              <List>
                {results.map((item) => (
                  <ListItem
                    key={item._id}
                    sx={{ cursor: "pointer" }}
                    onClick={() => handleSelect(item._id)}
                  >
                    <Avatar
                      src={item.image}
                      variant="square"
                      sx={{ width: 50, height: 50, mr: 2 }}
                    />

                    <Box>
                      <ListItemText
                        primary={highlight(item.name)}
                        secondary={`$${item.price}`}
                      />
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}
        </Box>

        {/* USER */}
        <Typography sx={{ ml: 2 }}>
          Hi, {user?.name || "Guest"}
        </Typography>

        <Button
          color="inherit"
          onClick={() => {
            localStorage.clear();
            navigate("/");
          }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;