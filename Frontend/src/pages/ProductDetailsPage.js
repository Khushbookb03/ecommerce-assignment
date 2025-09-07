// src/pages/ProductDetailsPage.js
import React from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";

function ProductDetailsPage({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <Container className="py-5">
        <h3>Product not found</h3>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col md={6}>
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid"
            style={{ objectFit: "contain", maxHeight: 400 }}
          />
        </Col>
        <Col md={6}>
          <h2>{product.name}</h2>
          <p className="text-muted">{product.description}</p>
          <h4>₹{Number(product.price).toLocaleString("en-IN")}</h4>
          <Button variant="success" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
          <Button
            variant="warning"
            className="ms-2"
            onClick={() => {
              addToCart(product);
              window.location.href = "/cart";
            }}
          >
            Buy Now
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetailsPage;
