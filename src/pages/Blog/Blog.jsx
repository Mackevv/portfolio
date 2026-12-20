import React from "react"
import HTMLTag from "@/components/HTMLTag/HTMLTag"
import { Link } from "react-router-dom"
import matter from "gray-matter"

import './Blog.css'

const modules = import.meta.glob("../../posts/*.md", {
  eager: true,
  as: "raw",
});

const posts = Object.entries(modules).map(([path, raw]) => {
  const slug = path.split("/").pop().replace(".md", "");
  const data = matter(raw).data;

  return {
    slug,
    data,
  }
});

function Blog() {
  return (
    <div className="container">
      <section className="blog">
        <HTMLTag name="h1" className="hero-title">
          <h1>My <strong>blog</strong></h1>
        </HTMLTag>
      </section>

      <ul className="blog-list">
        {posts.map(post => (
          <li key={post.slug} className="blog-post">
            <Link to={`/blog/post/${post.slug}`} className="link">
              <h2>{post.data.title}</h2>
              <p>{(new Date(post.data.date)).toLocaleDateString()}</p>
            </Link> 
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blog;
