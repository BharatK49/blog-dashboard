import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import PostCard from "./PostCard";

function Dashboard({ posts }) {
  return (
    <Container className="mt-4">
      <h2 className="mb-4">Blog Posts</h2>
      <Row>
        {posts.map((post) => (
          <Col key={post.id} sm={12} md={6} lg={4} className="mb-4">
            <PostCard title={post.title} description={post.description} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Dashboard;
