/**
 * APP ROOT & ROUTING
 * ===================
 * React Router maps URLs to pages:
 * - / → Home (feed)
 * - /post/:id → Post detail
 * - /create → Create new post
 * We wrap routes in a layout that includes the header (with night mode and Create link).
 */
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import PostDetailPage from "./pages/PostDetailPage";
import CreatePostPage from "./pages/CreatePostPage";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:id" element={<PostDetailPage />} />
          <Route path="/create" element={<CreatePostPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
