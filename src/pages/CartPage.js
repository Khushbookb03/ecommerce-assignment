import React from "react";
import { Container, Table, Button } from "react-bootstrap";

function CartPage({ cart, removeFromCart, checkout }) {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <Container className="py-5">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>₹{(item.price * item.quantity).toLocaleString("en-IN")}</td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <h4>Subtotal: ₹{subtotal.toLocaleString("en-IN")}</h4>
          <h5>Tax (5%): ₹{tax.toLocaleString("en-IN")}</h5>
          <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
          <Button variant="primary" onClick={checkout}>Proceed to Checkout</Button>
        </>
      )}
    </Container>
  );
}

export default CartPage;


