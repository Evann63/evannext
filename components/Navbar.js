import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" legacyBehavior>
           <a className="logo">Portfolio</a>
        </Link>
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/skills">Skills</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </div>

      <style jsx>{`
        nav {
          background: #222;
          color: white;
          padding: 1rem 0;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 1rem;
        }
        .logo {
          font-weight: bold;
          font-size: 1.5rem;
          color: white;
          text-decoration: none;
        }
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          color: white;
          cursor: pointer;
        }
        ul {
          list-style: none;
          display: flex;
          gap: 1rem;
          margin: 0;
          padding: 0;
        }
        li a {
          color: white;
          text-decoration: none;
        }
        @media (max-width: 600px) {
          .menu-toggle {
            display: block;
          }
          ul {
            position: absolute;
            top: 60px;
            right: 0;
            background: #222;
            flex-direction: column;
            width: 150px;
            display: none;
          }
          ul.open {
            display: flex;
          }
          li {
            padding: 0.5rem 1rem;
          }
        }
      `}</style>
    </nav>
  );
}