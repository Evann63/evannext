import { useState } from "react";
import { FaGithub, FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);
    alert("Pesan sudah dicatat di console.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section>
        
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <label>
          Nama:
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </label>
        <label>
          Pesan:
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            style={{ ...inputStyle, height: "100px" }}
          />
        </label>
        <button type="submit" style={buttonStyle}>
          Kirim
        </button>
      </form>

      <div style={{ marginTop: "2rem", fontSize: "1.5rem" }}>
        <a
          href="https://github.com/Evann63"
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginRight: "1rem" }}
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://instagram.com/evander789"
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginRight: "1rem" }}
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://facebook.com/in/Evander J"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebook />
        </a>
      </div>
    </section>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "0.5rem",
  margin: "0.5rem 0 1rem 0",
  borderRadius: "4px",
  border: "1px solid #ccc",
  fontSize: "1rem",
};

const buttonStyle = {
  padding: "0.5rem 1rem",
  backgroundColor: "#0070f3",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
