import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home/Home";
import Blog from "@/pages/Blog/Blog";
import Post from "@/pages/Blog/Post";
import Projects from "@/pages/Projects/Projects";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import LogoBackground from "@/components/LogoBackground/LogoBackground";

import useDailyTheme from "@/hooks/useDailyTheme";

function App() {
  const theme = useDailyTheme();

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--primary-color", theme.color);
    root.style.setProperty("--primary-color-rgb", theme.rgb);
    root.style.setProperty("--secondary-color", theme.secondaryColor);
  }, [theme]);

  return (
    <div id="page-wrapper">
      <LogoBackground />
      <div className="page-content">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/post/:slug" element={<Post />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
