import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <p>© {year} Marina Diana Lungu. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
