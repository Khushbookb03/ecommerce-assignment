// src/pages/ProductsPage.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

function ProductsPage({ products, addToCart }) {
  return (
    <Container className="py-4">
      <h2 className="mb-4">All Products</h2>
      <Row>
        {products.length === 0 && (
          <p className="text-muted">No products available.</p>
        )}
        {products.map((p) => (
          <Col key={p.id} md={4} className="mb-4">
            <ProductCard product={p} addToCart={addToCart} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductsPage;
