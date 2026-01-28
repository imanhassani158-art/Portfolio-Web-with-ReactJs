const projects = [
  {
    title: "Blog backend (MERN)",
    desc: "Authentication, CRUD, roles, MongoDB Atlas",
    link: "https://github.com/imanhassani158-art/blog_backend",
  },
  {
    title: "Sessions & Cookies App",
    desc: "Security, Express sessions, MongoDB",
    link: "https://github.com/imanhassani158-art/sessions-and-cookies",
  },
  {
    title: "Blog backend with Mongoose",
    desc: "MongoDB",
    link: "https://github.com/imanhassani158-art/blog-with-mongoose",
  },
  {
    title: "Portfolio Website",
    desc: "HTML, CSS, JavaScript",
    link: "https://github.com/imanhassani158-art/portfolio-web",
  },
  {
    title: "Product Controller",
    desc: "Authentication, CRUD, roles, MongoDB Atlas",
    link: "https://github.com/imanhassani158-art/Product-controller",
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2 id="projects-title">PROJECTS</h2>
      <div className="projects">
        {projects.map(project => (
          <div key={project.title} className="project">
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <p>
              <strong>GitHub: </strong>
              <a href={project.link} target="_blank" rel="noreferrer">
                {project.link}
              </a>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
