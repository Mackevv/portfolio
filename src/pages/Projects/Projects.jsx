import React, { useState } from 'react';
import FeaturedCard from "./ProjectCard/FeaturedCard";
import Folder from "@/components/FileTree/Folder";
import ProjectFile from "./ProjectFile";
import ProjectPopup from "./ProjectPopup/ProjectPopup";
import HTMLTag from "@/components/HTMLTag/HTMLTag";
import TransitionLine from "@/components/TransitionLine/TransitionLine";
import Portfolio from "@/assets/images/projects/mackevportfolio.jpg"
import DragonBallZ from "@/assets/images/projects/dragonballz.jpg";
import Totoro from "@/assets/images/projects/totoro.jpg";
import "./Projects.css";

const projects = {
  software: [ 
    {
      name: "arpiano",
      desc: "An augmented reality piano that you can play anywhere. Draw a piano on a sheet of paper, map the keys virtually using the graphical interface and your camera and start playing!",
      techstack: ["Rust"],
      link: null,
      repo: "https://github.com/Mackevv/arpiano",
      size: "1Ko",
      createdAt: new Date("12/08/26")
    }
  ],
  mechatronics: [ 
    {
      name: "perseverance-rover",
      desc: "A miniature space rover inspired by the NASA Perseverance rover. Controlled by a remote controller and automatic driving features.",
      techstack: ["Fusion360", "Cpp", "Ros"],
      link: "/blog/post/how-to-build-a-mini-space-rover",
      repo: null,
      size: "1Ko",
      createdAt: new Date("12/08/26")
    }
  ],
  web: [ 
    {
      name: "immonord77",
      desc: "A real estate website with admin dashboard to manage addition, editing and deletion of property with image slider and automatic watermark. Blog management with markdown support and comment section without authentication. I don't want to use PHP anymore. Logo and website designed by me.",
      techstack: ["PHP", "Symfony", "MySQL"],
      link: "https://www.immonord77.com",
      repo: null,
      size: "101M",
      createdAt: new Date("5/29/21")
    },
    {
      name: "rhino-docs",
      desc: "A documentation website created for the Rhino programming language. Dark mode button, search through documentation button and use of markdown to create documentation pages. Still in development. Logo and website designed by me.",
      techstack: ["React", "Nextjs", "TailwindCSS", "PostgreSQL"],
      link: null,
      repo: "https://github.com/RhinoLang/docs",
      size: "11M",
      createdAt: new Date("11/15/25")
    },
    {
      name: "personal-portfolio",
      desc: "The website you're currently browsing. Still designed by me.",
      techstack: ["React", "Vite"],
      link: "mackev.netlify.app",
      repo: "https://github.com/Mackevv/portfolio.git",
      size: "94M",
      createdAt: new Date("7/31/22")
    }
  ],
};

function Projects() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [openedFile, setOpenedFile] = useState(null)

  const openPopup = (name) => {
    setIsPopupOpen(true)
    setOpenedFile(name)
  }

  const closePopup = () => {
    setIsPopupOpen(false)
    setOpenedFile(null)
  }

  return (
    <div className="container">
      <div className="projects__hero-header">
        <HTMLTag name="h1" className="hero-title">
          <h1>My <strong>projects</strong></h1>
        </HTMLTag>
      </div> 
      <HTMLTag name="section" className="pinned-projects">
        <section className="pinned-projects">
          <div className="featured-projects">
            <FeaturedCard
              title="Lorem ipsum"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed aliquet euismod velit, vitae molestie velit mollis sit amet.
              Phasellus ac sapien semper, mattis mi vitae, pellentesque lacus."
              image={DragonBallZ}
              imageAlt="lorem ipsum"
              tags={["React", "MongoDB", "Express", "Vercel"]}
              link="https://github.com/Mackevv/"
            />
            <FeaturedCard
              title="Lorem ipsum"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed aliquet euismod velit, vitae molestie velit mollis sit amet.
              Phasellus ac sapien semper, mattis mi vitae, pellentesque lacus."
              image={Totoro}
              imageAlt="lorem ipsum"
              tags={["React", "TypeScript", "Next.js", "MongoDB"]}
              link="https://github.com/Mackevv/"
            />
          </div>
        </section>
      </HTMLTag>
      <TransitionLine />  
      <HTMLTag name="section" className="projects-tree">
        <section className="projects-tree">
          {Object.entries(projects).map(([projectCategory, projectList]) => ( 
            <Folder dirname={projectCategory}>
              {projectList.map((project) => (
                 <ProjectFile
                   key={project.name}
                   name={project.name}
                   desc={project.desc}
                   techstack={project.techstack}
                   link={project.link}
                   repo={project.repo}
                   size={project.size}
                   createdAt={project.createdAt.toLocaleDateString()}
                   isOpen={isPopupOpen && openedFile == project.name}
                   onOpen={() => openPopup(project.name)}
                   onClose={closePopup}
                />
              ))}
            </Folder>
          ))}
        </section>
       </HTMLTag>
    </div>
  );
}

export default Projects;
