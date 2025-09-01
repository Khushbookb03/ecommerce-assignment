import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

function ProductDetailsPage({ addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product Not Found</h2>;

  return (
    <Container className="py-5">
      <Row>
        <Col md={6}>
          <Image src={product.image} fluid style={{ maxHeight: "400px", objectFit: "contain" }} />
        </Col>
        <Col md={6}>
          <h2>{product.name}</h2>
          <h4>₹{product.price.toLocaleString("en-IN")}</h4>
          <p>{product.description}</p>
          <Button variant="success" className="me-2" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
          <Button variant="warning" onClick={() => alert("Redirecting to Checkout... (Simulated)")}>
            Buy Now
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetailsPage;

