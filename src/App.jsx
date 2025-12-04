import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Grid,
  Box,
  IconButton,
  TextField,
  Tooltip,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

const petData = {
  dog: ["Buddy", "Rocky", "Max", "Charlie", "Leo", "Tiger", "Bruno", "Shadow"],
  cat: ["Luna", "Bella", "Milo", "Simba", "Kitty", "Coco", "Nala", "Oreo"],
  rabbit: ["Fluffy", "Snowy", "Bunny", "Cotton", "Hopper", "Cloud"],
  parrot: ["Mithu", "Rio", "Kiwi", "Sunny", "Peppy", "Coco"],
  mouse: ["Jerry", "Mini", "Pinky", "Speedy", "Tiny", "Chiku"],
};

const styles = ["Cute", "Royal", "Funny", "Indian", "Unique", "Trending"];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function App() {
  const [petType, setPetType] = useState("dog");
  const [style, setStyle] = useState("Cute");
  const [keyword, setKeyword] = useState("");
  const [names, setNames] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const generateNames = () => {
    const base = petData[petType];
    const list = new Set();
    while (list.size < 8) {
      let name = random(base);
      if (keyword) name = keyword + name;
      list.add(name);
    }
    setNames([...list]);
    scrollToSection("results");
  };

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const copyName = (name) => {
    navigator.clipboard.writeText(name);
    alert(`Copied "${name}"!`);
  };

  // Smooth scroll function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", width: "100vw", background: "#0f0f0f", color: "#f3f4f6" }}>
      {/* NAVBAR */}
      <AppBar
        position="sticky"
        sx={{
          background: "rgba(17,17,17,0.9)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.5)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "#fff" }}>
            PetNameGen
          </Typography>
          <Box>
            <Button sx={{ color: "#fff" }} onClick={() => scrollToSection("hero")}>Home</Button>
            <Button sx={{ color: "#fff" }} onClick={() => scrollToSection("generator")}>Generator</Button>
            <Button sx={{ color: "#fff" }} onClick={() => scrollToSection("results")}>Favorites</Button>
            <Button sx={{ color: "#fff" }} onClick={() => scrollToSection("footer")}>Contact</Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* HERO */}
      <Box
        id="hero"
        sx={{
          minHeight: "50vh",
          width: "100%",
          background: "linear-gradient(135deg, #1f1f1f, #111111)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography
            variant="h3"
            fontWeight="bold"
            color="white"
            mb={2}
            sx={{ textShadow: "2px 2px 8px rgba(0,0,0,0.7)" }}
          >
            Find the Perfect Name for Your Pet 🐾
          </Typography>
          <Typography
            color="#cbd5e1"
            mb={4}
            sx={{ opacity: 0.9, fontSize: "1.2rem" }}
          >
            Generate cute, unique & trendy pet names instantly. Choose the type
            of pet, style, or add your custom keyword to get personalized
            suggestions.
          </Typography>

          <Button
            onClick={() => scrollToSection("generator")}
            sx={{
              mt: 2,
              background: "linear-gradient(90deg, #4f46e5, #9333ea)",
              color: "white",
              borderRadius: 3,
              px: 6,
              py: 1.5,
              fontSize: 16,
              fontWeight: "bold",
              boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
            }}
          >
            Get Started
          </Button>
        </Container>
      </Box>

      {/* GENERATOR CARD */}
      <Container id="generator" sx={{ py: 6 }}>
        <Card
          sx={{
            borderRadius: 4,
            p: 3,
            backdropFilter: "blur(12px)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
          }}
        >
          <CardContent>
            <Typography variant="h5" fontWeight="bold" mb={3} color="#fff">
              🐾 Customize Your Pet Name
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <RadioGroup
                  value={petType}
                  onChange={(e) => setPetType(e.target.value)}
                >
                  <Grid container spacing={1}>
                    {Object.keys(petData).map((pet) => (
                      <Grid item xs={6} key={pet}>
                        <FormControlLabel
                          value={pet}
                          control={<Radio sx={{ color: "#fff" }} />}
                          label={<Typography color="#fff">{pet.charAt(0).toUpperCase() + pet.slice(1)}</Typography>}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </RadioGroup>
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  select
                  label="Style"
                  fullWidth
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  sx={{
                    "& .MuiInputLabel-root": { color: "#f3f4f6" },
                    "& .MuiSelect-icon": { color: "#f3f4f6" },
                    "& .MuiOutlinedInput-root": { color: "#f3f4f6", borderColor: "rgba(255,255,255,0.3)" },
                  }}
                >
                  {styles.map((s) => (
                    <option value={s} key={s}>
                      {s}
                    </option>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Custom Keyword (Optional)"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  sx={{
                    "& .MuiInputLabel-root": { color: "#f3f4f6" },
                    "& .MuiOutlinedInput-root": { color: "#f3f4f6", borderColor: "rgba(255,255,255,0.3)" },
                  }}
                />
              </Grid>
            </Grid>

            <Button
              fullWidth
              onClick={generateNames}
              sx={{
                mt: 4,
                background: "linear-gradient(90deg, #4f46e5, #9333ea)",
                color: "white",
                borderRadius: 3,
                py: 1.5,
                fontWeight: "bold",
                fontSize: 16,
                boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
              }}
            >
              Generate Names
            </Button>
          </CardContent>
        </Card>
      </Container>

      {/* RESULTS GRID */}
      <Container id="results" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {names.map((n) => (
            <Grid item xs={12} sm={6} md={4} key={n}>
              <Card
                sx={{
                  borderRadius: 3,
                  p: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                  transition: "0.3s",
                  "&:hover": { transform: "translateY(-5px)" },
                }}
              >
                <Box>
                  <Tooltip title="Click to copy" arrow>
                    <Typography fontWeight="600" color="#f3f4f6">{n}</Typography>
                  </Tooltip>
                  <Typography variant="caption" color="#9ca3af">
                    Style: {style}
                  </Typography>
                </Box>
                <Box>
                  <IconButton onClick={() => copyName(n)}>
                    <ContentCopyIcon sx={{ color: "#f3f4f6" }} />
                  </IconButton>
                  <IconButton onClick={() => toggleFavorite(n)}>
                    <FavoriteIcon
                      sx={{
                        color: favorites.includes(n) ? "#ef4444" : "#9ca3af",
                        transition: "0.3s",
                      }}
                    />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FOOTER */}
      <Box id="footer"
        sx={{
          width: "100%",
          background: "#111111",
          color: "#f3f4f6",
          textAlign: "center",
          py: 6,
        }}
      >
        <Typography fontWeight="bold" variant="h6">
          PetNameGen
        </Typography>
        <Typography mb={2}>
          Subscribe to our newsletter for pet name tips and updates!
        </Typography>
        <TextField
          placeholder="Enter your email"
          sx={{
            background: "#1f1f1f",
            borderRadius: 2,
            px: 2,
            py: 0.5,
            width: { xs: "80%", md: "40%" },
            mb: 2,
            "& .MuiInputBase-input": { color: "#f3f4f6" },
          }}
        />
        <Button
          sx={{
            ml: 2,
            background: "linear-gradient(90deg, #4f46e5, #9333ea)",
            color: "white",
            px: 4,
            py: 1.2,
            borderRadius: 3,
            fontWeight: "bold",
          }}
        >
          Subscribe
        </Button>
        <Typography mt={3} variant="body2">
          © 2025 PetNameGen. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}
