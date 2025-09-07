import React from "react";
import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import categories from "../data/categories"; // ✅ import categories list

function HeroSection() {
  return (
    <div>
      {/* Hero Banner */}
      <div
        style={{
          position: "relative",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556740738-b6a63e27c4df')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "70vh",
          display: "flex",
          alignItems: "center",
          color: "white",
        }}
      >
        {/* Dark overlay for readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        ></div>

        <Container style={{ position: "relative", zIndex: 2 }}>
          <h1 className="fw-bold display-4">Welcome to ShopEase</h1>
          <p className="lead">
            Discover the latest electronics, footwear, and fashion trends in one
            place.
          </p>
          <Link to="/products">
            <Button
              variant="light"
              size="lg"
              style={{ borderRadius: "30px", padding: "12px 35px" }}
            >
              Shop Now
            </Button>
          </Link>
        </Container>
      </div>

      {/* ✅ Categories Section */}
      <Container className="my-5">
        <h2 className="text-center fw-bold mb-4">Shop by Category</h2>
        <div className="row">
          {categories.map((cat) => (
            <div key={cat.name} className="col-md-4 mb-4">
              <Link
                to={cat.link}
                className="text-decoration-none text-dark"
              >
                <div className="card shadow-sm h-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="card-img-top"
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">{cat.name}</h5>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default HeroSection;






