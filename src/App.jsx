import React from "react";
import { Routes, Route } from "react-router-dom";
import NavbarComponent from "./components/NavBarComponent";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";

function App() {
  const posts = [
    {
      id: 1,
      title: "Introduction to React",
      description: "A beginner’s guide to building user interfaces with React.",
    },
    {
      id: 2,
      title: "Getting Started with Bootstrap",
      description:
        "Learn how to quickly design responsive layouts using Bootstrap.",
    },
    {
      id: 3,
      title: "Props vs State",
      description: "Understand the difference between props and state in React.",
    },
    {
      id: 4,
      title: "Functional Components",
      description:
        "Why functional components and hooks are the future of React development.",
    },
  ];

  return (
    <>
      <NavbarComponent brand="My Blog" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Dashboard posts={posts} />} />
      </Routes>
    </>
  );
}

export default App;
