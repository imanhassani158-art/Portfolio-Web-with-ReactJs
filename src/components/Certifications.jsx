const certs = [
  { name: "Agile & Scrum", file: "certificate-adopt-an-agile-culture.pdf" },
  { name: "JavaScript", file: "certificate-full-stack-js-mern-javaScript.pdf" },
  { name: "Node.js", file: "certificate-full-stack-js-mern-NodeJs.pdf" },
  { name: "TypeScript", file: "Certificate-Typescript.pdf" },
  { name: "Express", file: "Certificate-Learn-Express.pdf" },
  { name: "MongoDB", file: "certificate-full-stack-js-mern-MongoDB.pdf" },
  { name: "Git & GitHub", file: "certificate-advanced-git-github.pdf" },
];
function Certifications() {
  return (
    <section id="certifications">
      <h2 id="certifications-title">CERTIFICATIONS</h2>
      <div className="certifications">
        {certs.map(cert => (
          <div key={cert.name} className="certif">
            <strong>{cert.name}</strong>
            <a
              href={`/docs/${cert.file}`}
              target="_blank"
              rel="noreferrer"
              className="doc-link"
            >
              📄 Document Certificat
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
