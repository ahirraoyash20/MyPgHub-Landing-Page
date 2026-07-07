import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="logo-container" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="logo-icon-box">
            <Shield style={{ color: "#fff", width: "20px", height: "20px" }} />
          </div>
          <span className="logo-text">MyPg Hub</span>
        </div>
        <ul className="footer-nav">
          <li><a href="#features">Features</a></li>
          <li><a href="#download">Download Apps</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
      </div>
      <div className="footer-info">
        <p>&copy; {new Date().getFullYear()} MyPg Hub. All rights reserved.</p>
      </div>
    </footer>
  );
}
