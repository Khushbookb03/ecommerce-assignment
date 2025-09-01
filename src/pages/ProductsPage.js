import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function ProductsPage({ addToCart }) {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const category = params.get("category");

  // Filter products by category
  let filteredProducts = products;
  if (category) {
    filteredProducts = products.filter((p) => p.category === category);
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4 text-capitalize">
        {category ? category : "All Products"}
      </h2>
      <Row className="g-4">
        {filteredProducts.map((product) => (
          <Col key={product.id} md={4}>
            <ProductCard product={product} addToCart={addToCart} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductsPage;






