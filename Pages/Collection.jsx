import React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";


// Reusable ProductCard Component
const ProductCard = ({ image, title, price }) => (
 <Card className="container-fluid"
  sx={{ 
    maxWidth: 345,
    borderRadius: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "all 0.4s ease", // 👈 apply transition globally
    "&:hover": {
      transform: "translateY(-10px) scale(1.03)", // add a slight lift + zoom
      boxShadow: "0 12px 25px rgba(0,0,0,0.2)",
    },
  }}
>
    <CardMedia
      sx={{
        height: 240,
        borderTopLeftRadius: "15px",
        borderTopRightRadius: "15px",
      }}
      image={image}
      title={title}
    />
    <CardContent>
      <Typography gutterBottom variant="h5" component="div">
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        Price: ₹{price}
      </Typography>
    </CardContent>
    <CardActions>
      <Button
        variant="contained"
        fullWidth
        sx={{
          backgroundColor: "#3f3f3fff",
          color: "#fff",
          fontWeight: "bold",
          textTransform: "none",
          borderRadius: "12px",
          padding: "10px 20px",
          "&:hover": {
            backgroundColor: "#008B8B",
          },
        }}
      >
        Buy Now
      </Button>
    </CardActions>
  </Card>
);

const Collection = () => {
  const products = [
    {
      image:
        "https://www.simplysofas.in/images/uploads/1751373112_1736253568_1.jpg",
      title: "Pisco",
      price: "12,500",
    },
    {
      image:
        "https://www.simplysofas.in/images/uploads/thumb/1751372893_1736252765_1.jpg",
      title: "Funk",
      price: "25,000",
    },
    {
      image: "https://www.simplysofas.in/images/uploads/1736314366_1.jpg",
      title: "Paradis",
      price: "8,999",
    },
    {
      image:
        "https://www.simplysofas.in/images/uploads/1531720044_1350x866_Omega1.jpg",
      title: "Omega",
      price: "45,000",
    },
    {
      image: "https://www.simplysofas.in/images/uploads/1736250271_1.jpg",
      title: "FOLK",
      price: "6,500",
    },
    {
      image: "https://www.simplysofas.in/images/uploads/1736253349_1.jpg",
      title: "Infinity",
      price: "4,200",
    },
    {
      image: "https://www.simplysofas.in/images/uploads/1571664204_1350x86648.jpg",
      title: "PHOENIX SOFA",
      price: "7,500",
    },
    {
      image:
        "https://www.simplysofas.in/images/uploads/thumb/1701328199_Delano-sofa-PIANCA_10_BIG_O.jpg",
      title: "DELANO",
      price: "18,000",
    },
    {
      image:
        "https://www.simplysofas.in/images/uploads/thumb/1701328199_Delano-sofa-PIANCA_10_BIG_O.jpg",
      title: "DELANO",
      price: "18,000",
    },
  ];

  return (
    <Box>
      {/* Heading */}
       <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          fontWeight: "bold",
          color: "#333",
          marginBottom: "40px",
          textTransform: "uppercase",
          letterSpacing: "2px",
          marginTop:'3rem'
        }}
      >
        Our Latest Collections
      </Typography>
     

      {/* Product Grid - 4 Cards per Row */}
      <div
        className="row"
        style={{
          display: "flex",
          flexDirection:'row',
          gap: "2rem",
         padding:'50px'
        }}
      >
        {products.map((item, index) => (
          <ProductCard
            key={index}
            image={item.image}
            title={item.title}
            price={item.price}
          />
        ))}
      </div>
    </Box>
  );
};

export default Collection;
