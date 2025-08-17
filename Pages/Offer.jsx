import React from "react";

const Offer = () => {
  return (
    <div>
      <section
        className="offer-hero"
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          height: "600px",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://img.freepik.com/premium-photo/luxury-living-room-interior-with-furniture-ai-generative_890859-922.jpg')",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundSize: "cover",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          marginTop:'3rem'
        }}
      >
        {/* Overlay Text */}
        <div style={{ maxWidth: "700px", padding: "25px" }}>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              marginBottom: "1rem",
            }}
          >
            Exclusive Furniture Sale
          </h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
            Upgrade your home with premium furniture at unbeatable prices. Limited time offer!
          </p>
          <button
            style={{
              backgroundColor: "#FF6F61",
              border: "none",
              padding: "12px 30px",
              fontSize: "1rem",
              fontWeight: "bold",
              color: "white",
              borderRadius: "30px",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#e65b4f")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#FF6F61")}
          >
            Shop Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Offer;
