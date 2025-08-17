import React from 'react'

const Heading = () => {
  return (
    <div>
      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            marginBottom: "1.5rem",
          }}
        >
          25 Years and the World's Best Brands.
        </h1>

        <p
          style={{
            fontSize: "20px",
            lineHeight: "1.8",
            color: "#444",
            maxWidth: "900px",
            margin: "0 auto",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          For <strong>25 years</strong> we've brought legendary quality, comfort
          and luxury to the finest homes in South India. With furniture made in
          Europe, from{" "}
          <strong>19 of the world's most reputed brands</strong>, for Living,
          Dining, Kitchen, Bedroom, Home Theatre, Outdoor and more. Behind it all
          is original design, pioneering innovation and enduring legacies of
          craftsmanship – in a wide range of price points.
        </p>
      </div>
    </div>
  )
}

export default Heading
