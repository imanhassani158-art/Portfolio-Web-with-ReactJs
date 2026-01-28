const skills = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js",
  "JavaScript (ES6+)",
  "REST APIs",
  "Git & GitHub",
  "JWT Authentication",
];

function Skills() {
  return (
    <section id="skills">
      <h2 id="skills-title">SKILLS</h2>
      <div className="skills">
        {skills.map(skill => (
          <div key={skill} className="skill">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
