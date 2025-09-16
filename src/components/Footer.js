import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const footerSections = {
    product: {
      title: "Product",
      links: [
        { name: "Features", url: "#features" },
        { name: "Integrations", url: "#integrations" },
        { name: "Pricing & Plans", url: "#pricing" },
        { name: "Changelog", url: "#changelog" },
        { name: "Our method", url: "#method" },
      ],
    },
    company: {
      title: "Company",
      links: [
        { name: "About us", url: "#about" },
        { name: "Diversity & Inclusion", url: "#diversity" },
        { name: "Blog", url: "#blog" },
        { name: "Careers", url: "#careers" },
        { name: "Financial statements", url: "#financial" },
      ],
    },
    resources: {
      title: "Resources",
      links: [
        { name: "Community", url: "#community" },
        { name: "Terms of service", url: "#terms" },
        { name: "Report a vulnerability", url: "#report" },
      ],
    },
  };

  const socialLinks = [
    { name: "Twitter", icon: "𝕏", url: "#twitter" },
    { name: "LinkedIn", icon: "in", url: "#linkedin" },
    { name: "GitHub", icon: "⚡", url: "#github" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="logo-icon">
                <div className="logo-segments">
                  <div className="segment segment-1"></div>
                  <div className="segment segment-2"></div>
                  <div className="segment segment-3"></div>
                  <div className="segment segment-4"></div>
                </div>
              </div>
            </Link>
            <p className="footer-copyright">
              © Cruip.com - All rights reserved.
            </p>
          </div>

          {Object.entries(footerSections).map(([key, section]) => (
            <div key={key} className="footer-section">
              <h4 className="footer-section-title">{section.title}</h4>
              <ul className="footer-links">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <a href={link.url}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-section">
            <h4 className="footer-section-title">Social</h4>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.url} className="social-link">
                  <span className="social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
