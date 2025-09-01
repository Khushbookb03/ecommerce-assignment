import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <Card className="shadow-sm hover-shadow-lg transition p-2">
      <Card.Img 
        variant="top" 
        src={product.image} 
        style={{ height: "220px", objectFit: "contain", padding: "10px", background: "#f8f9fa" }} 
      />
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>₹{product.price.toLocaleString("en-IN")}</Card.Text>
        <Button as={Link} to={`/products/${product.id}`} variant="outline-primary" className="me-2">
          View
        </Button>
        <Button variant="success" onClick={() => addToCart(product)}>Add to Cart</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;



