// src/pages/CartPage.js
import React, { useEffect, useState } from "react";
import { Container, Table, Button, Spinner } from "react-bootstrap";
import { getCart, removeCartItem, updateCartItem, checkout } from "../api/api";

export default function CartPage() {
  const [cart, setCart] = useState(null);
  const userId = 1;

  const load = () => {
    getCart(userId).then(res => setCart(res.data)).catch(e => { console.error(e); setCart({items:[]}) });
  };

  useEffect(() => { load(); }, []);

  if (!cart) return <Container className='py-5 text-center'><Spinner animation='border' /></Container>;

  return (
    <Container className="py-5">
      <h2>Your Cart</h2>
      {cart.items.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <Table striped bordered>
            <thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Action</th></tr></thead>
            <tbody>
              {cart.items.map(i => (
                <tr key={i.id}>
                  <td>{i.name}</td>
                  <td>{i.quantity}</td>
                  <td>₹{(i.price * i.quantity).toLocaleString("en-IN")}</td>
                  <td>
                    <Button size="sm" variant="danger" onClick={() => removeCartItem(i.id, userId).then(load)}>Remove</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="mb-3">
            <p>Subtotal: ₹{Number(cart.subtotal).toLocaleString("en-IN")}</p>
            <p>Tax: ₹{Number(cart.tax).toLocaleString("en-IN")}</p>
            <h4>Total: ₹{Number(cart.total).toLocaleString("en-IN")}</h4>
          </div>
          <Button variant="primary" onClick={() => checkout(userId).then(res => { alert("Order placed!"); load(); })}>Proceed to Checkout</Button>
        </>
      )}
    </Container>
  );
}



