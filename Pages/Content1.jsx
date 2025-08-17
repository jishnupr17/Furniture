import React from 'react';
import Box from '@mui/material/Box';

const Content1 = () => {
  return (
    <>
      <Box sx={{ p: 0 ,marginTop:"60px"}} >
        <div id="carouselExampleCaptions" className="carousel slide">
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>

          <div className="carousel-inner">
            <div className="carousel-item active" style={{ height:'90vh'}}>
              <img
                src="https://www.futureclassicsfurniture.com.au/cdn/shop/files/zaytounlifenew1_b3e2f7b5-a08b-42be-8499-8cc1a075c251_1800x.png?v=1692751252"
                className="d-block w-100"
                alt="Slide 1"
              />
              
            </div>

            <div className="carousel-item" style={{ height:'90vh'}}>
              <img
                src="https://cdn.shopify.com/s/files/1/1805/8667/files/15-Shades-of-Grey-for-a-Simple-HDB-Renovation-Tips-for-Using-Grey_1024x1024.jpg?v=1687764480"
                className="d-block w-100"
                alt="Slide 2"
              />
              
            </div>

            <div className="carousel-item" style={{ height:'90vh'}}>
              <img
                src="https://mapsystemsindia.com/images/home/3d-rendering.jpg"
                className="d-block w-100"
                alt="Slide 3"
              />
             
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </Box>
    </>
  );
};

export default Content1;
