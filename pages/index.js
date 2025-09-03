import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section style={{ textAlign: "center", marginTop: "2rem" }}>
      <Image
        src="/saya.jpg"
        alt="Foto Profil"
        width={200}
        height={290}
        style={{ borderRadius: "50%" }}
      />
      <h1>My name is Evander Juventino</h1>
      <p>i am Web Developer</p>

      <div style={{ marginTop: "1.5rem" }}>
  <Link href="/about" style={buttonStyle}>
    About
  </Link>
  <Link href="/projects" style={{ ...buttonStyle, marginLeft: "1rem" }}>
    Projects
  </Link>
</div>

    </section>
  );
}

const buttonStyle = {
  padding: "0.5rem 1rem",
  backgroundColor: "#0070f3",
  color: "white",
  borderRadius: "5px",
  textDecoration: "none",



};

