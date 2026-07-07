import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={isScrolled ? "scrolled" : ""}>
      <div className="logo-container" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <div className="logo-icon-box">
          <Shield style={{ color: "#fff", width: "22px", height: "22px" }} />
        </div>
        <span className="logo-text">MyPg Hub</span>
      </div>

      <ul className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
        <li><a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a></li>
        <li><a href="#download" onClick={() => setIsMobileMenuOpen(false)}>Download Apps</a></li>
        <li><a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a></li>
        <li><a href="#download" className="nav-download-btn" onClick={() => setIsMobileMenuOpen(false)}>Get Started</a></li>
      </ul>

      <div className="menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
        {isMobileMenuOpen ? (
          <X style={{ color: "#f3f4f6", width: "28px", height: "28px" }} />
        ) : (
          <Menu style={{ color: "#f3f4f6", width: "28px", height: "28px" }} />
        )}
      </div>
    </header>
  );
}
