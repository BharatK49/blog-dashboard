import React from "react";
import { Container } from "react-bootstrap";

function Home() {
  return (
    <Container className="mt-4">
      <h1>Welcome to My Blog</h1>
      <p>This is the home page. Click on "Posts" in the navbar to see the blog posts.</p>
    </Container>
  );
}

export default Home;
