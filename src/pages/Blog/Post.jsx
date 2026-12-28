import React, { useEffect, useState } from "react"
import ReactMarkdown from "react-markdown"
import { useParams } from "react-router-dom"
import matter from "gray-matter"
import "highlight.js/styles/github.css"
import rehypeHighlight from "rehype-highlight"
import rehypeUnwrapImages from "rehype-unwrap-images"
import remarkMath from "remark-math"
import rehypeMathjax from "rehype-mathjax"

import Code from "@/components/Code/Code"
import Folder from "@/components/FileTree/Folder"
import File from "@/components/FileTree/File"
import { splitSentenceInMiddle } from "@/utils/utils.js"
import "./Post.css"

const modules = import.meta.glob("../../posts/*.md", {
  eager: true,
  as: "raw",
});

const posts = Object.entries(modules).map(([path, raw]) => {
  const { data, content } = matter(raw);
  const slug = path.split("/").pop().replace(".md", "");

  return {
    slug,
    data,
    content,
  };
});

export default function Post() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)
  const postFilePath = "/posts/files/";

  const [first, second] = splitSentenceInMiddle(post.data.title)
  const date = new Date(post.data.date)
  const uploads = post.data.uploads;

  return (
    <div className="container">
      <div className="post">
        <h1 className="post-title">{first} <span>{second}</span></h1>
        <p className="post-date">{date.toLocaleDateString()}</p>
        <ReactMarkdown 
          remarkPlugins={[remarkMath]}
          rehypePlugins={[rehypeHighlight, rehypeUnwrapImages, rehypeMathjax]}
          components={{
            a: ({ children, ...props }) => <a className="link link-explicit" target="_blank" {...props} >{children}</a>,
            code: ({ className, ...props }) => {
              if (className?.includes("language-math")) {
                return <code className={className} {...props} />;
              }

              return <Code className={className} {...props} />;
            },
            img: ({ alt, ...props }) => (
              <figure className="image-wrapper">
                <img alt={alt} {...props}/>
                <figcaption>{alt}</figcaption>
              </figure>)
          }}
        >
          {post.content}
        </ReactMarkdown>
        {uploads ?
          <>
            <h3 className="post-download">Right click to download</h3>
            <Folder key="files" dirname="files" downloadable={true}>
              {uploads.map(upload => (
                <a href={postFilePath + upload.filename + '.' + upload.ext} className="link" download>
                  <File 
                    key={upload.filename} 
                    name={upload.filename}
                    ext={upload.ext}
                    url={postFilePath + upload.filename + '.' + upload.ext}
                    createdAt={date.toLocaleDateString()} 
                  />
                </a>
              ))}
            </Folder>
          </> : ""
        }
        </div> 
    </div>
  );
};
