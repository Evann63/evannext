import projects from "../data/projects";

export default function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <ul>
        {projects.map(({ id, name, description, Deploy }) => (
          <li key={id} style={{ marginBottom: "1.5rem" }}>
            <h3>{name}</h3>
            <p>{description}</p>
            <p>
              <a href={Deploy} target="_blank" rel="noopener noreferrer">
                Deploy
              </a>{" "}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}