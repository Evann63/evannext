export default function Footer() {
  return (
    <footer>
  <p>© Evander Juventino {new Date().getFullYear()}</p>
  <style jsx>{`
    footer {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      text-align: center;
      padding: 1rem 0;
      background: #222;
      color: white;
    }
  `}</style>
</footer>
  );
}


