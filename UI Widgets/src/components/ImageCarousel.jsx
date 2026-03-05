import { useState } from "react";
import {
  Box,
  IconButton,
  Card,
  CardMedia,
  Typography,
  Icon,
} from "@mui/material";
import { ArrowBackIosNew, ArrowForwardIos } from "@mui/icons-material";

const images = [
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format",
    caption: "Beautiful Nature",
  },
  {
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=800&auto=format",
    caption: "Urban Landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format",
    caption: "Modern Technology",
  },
  {
    src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format",
    caption: "Creative Artwork",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format",
    caption: "Serene Lakeside",
  },
  {
    src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=800&auto=format",
    caption: "City Skyline",
  },
  {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format",
    caption: "Collaborative Workspace",
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1692640262349-4049a9516824?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bW91bnRhaW4lMjByYW5nZXxlbnwwfHwwfHx8MA%3D%3D",
    caption: "Mountain Range",
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1665311551953-5ee597cb9d47?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGRlZXAlMjBmb3Jlc3R8ZW58MHx8MHx8fDA%3D",
    caption: "Deep Forest",
  },
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format",
    caption: "Rustic Countryside",
  },
  {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format",
    caption: "Green Valley",
  },
  {
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format",
    caption: "Utah Canyons",
  },
  {
    src: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=800&auto=format",
    caption: "Morning Coffee",
  },
  {
    src: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800&auto=format",
    caption: "Tech Hardware",
  },
  {
    src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format",
    caption: "Coding and Software",
  },
];

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };
  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "800px",
        height: "400px",
        margin: "auto",
        mt: 5,
        boxShadow: 5,
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Card sx={{ height: "100%" }}>
        <CardMedia
          component="img"
          image={images[currentIndex].src}
          alt={images[currentIndex].caption}
          sx={{
            height: "100%",
            objectFit: "cover",
            transition: "opactiy 0.8s ease-in-out",
          }}
        />
        <Typography
          variant="h6"
          sx={{
            position: "absolute",
            bottom: 16,
            left: 16,
            color: "white",
            backgroundColor: "rgba(0,0,0,0.5)",
            px: 2,
            py: 1,
            borderRadius: 2,
          }}
        >
          {images[currentIndex].caption}
        </Typography>
      </Card>
      <IconButton
        onClick={handlePrev}
        disabled={currentIndex === 0}
        sx={{
          position: "absolute",
          top: "50%",
          left: 10,
          transform: "translateY(-50%)",
          backgroundColor: "rgba(255,255,255,0.7)",
          "&:hover": { backgroundColor: "white" },
        }}
      >
        <ArrowBackIosNew />
      </IconButton>
      <IconButton
        onClick={handleNext}
        disabled={currentIndex === images.length - 1}
        sx={{
          position: "absolute",
          top: "50%",
          right: 10,
          transform: "translateY(-50%)",
          backgroundColor: "rgba(255,255,255,255,0.7)",
          "&:hover": { backgroundColor: "white" },
        }}
      >
        <ArrowForwardIos />
      </IconButton>
    </Box>
  );
}
