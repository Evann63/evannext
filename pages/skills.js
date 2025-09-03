import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";


export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 color="#E34F26" size={120} /> },
    { name: "CSS", icon: <FaCss3Alt color="#1572B6" size={120} /> },
    { name: "JavaScript", icon: <FaJsSquare color="#F7DF1E" size={120} /> },
    { name: "React", icon: <FaReact color="#61DAFB" size={120} /> },
    { name: "Node.js", icon: <FaNodeJs color="#339933" size={120} /> },
  ];

  return (
    <section className="skills-section">
      <h2 className="judul">Skills</h2>
      <div className="skills-row">
        {skills.map(({ name, icon }) => (
          <div className="skill-item" key={name}>
            {icon}
            <p>{name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
