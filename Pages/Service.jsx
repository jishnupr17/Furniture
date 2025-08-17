import React from "react";
import { FaCouch, FaBed, FaChair, FaTools } from "react-icons/fa";
import "./services.css";

const Service = () => {
  return (
    <div
      className="service-section"
      style={{
        marginTop:'3rem',
        padding: "60px 20px",
        backgroundImage: `url('https://allservices4u.co.uk/app/uploads/2024/04/AdobeStock_516534949_img1-e1711975405830.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="service-container">
        {/* Heading */}
        <h1 className="service-title">Our Professional Services</h1>
        <p className="service-subtitle">
          We bring you world-class furniture and expert services to make your dream home a reality.
          From selection to setup, our professional team ensures the best quality and experience for
          your Living, Dining, Bedroom, and more.
        </p>

        {/* Services Grid */}
        <div className="services-grid">
          {/* Service 1 */}
          <div className="service-card">
            <FaCouch size={50} color="#673ab7" />
            <h3>Living Room Setup</h3>
            <p>
              Premium sofas, chairs, and decor to transform your living space with comfort and
              elegance.
            </p>
          </div>

          {/* Service 2 */}
          <div className="service-card">
            <FaBed size={50} color="#673ab7" />
            <h3>Bedroom Furniture</h3>
            <p>
              Modern beds, wardrobes, and storage solutions designed for style, comfort, and
              durability.
            </p>
          </div>

          {/* Service 3 */}
          <div className="service-card">
            <FaChair size={50} color="#673ab7" />
            <h3>Office Solutions</h3>
            <p>
              Ergonomic chairs, office desks, and bookshelves for a professional workspace at home
              or office.
            </p>
          </div>

          {/* Service 4 */}
          <div className="service-card">
            <FaTools size={50} color="#673ab7" />
            <h3>Customization & Support</h3>
            <p>
              Personalized furniture design and after-sales support to match your unique lifestyle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;

