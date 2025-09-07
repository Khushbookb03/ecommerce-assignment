import React from "react";
import { Container, Form, Button } from "react-bootstrap";

function ContactPage() {
  return (
    <Container className="py-5">
      <h2>Contact Us</h2>
      <p>Have questions? Reach out to us below.</p>
      <Form style={{ maxWidth: "600px" }}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Enter your name" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Enter your email" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Your message" />
        </Form.Group>
        <Button variant="dark" type="submit">
          Send Message
        </Button>
      </Form>
    </Container>
  );
}

export default ContactPage;
