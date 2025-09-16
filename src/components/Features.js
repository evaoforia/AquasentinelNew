import React from "react";
import "./Features.css";

const Features = () => {
  const features = [
    {
      id: 1,
      icon: "🎯",
      title: "Optimization",
      description:
        "Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more.",
    },
    {
      id: 2,
      icon: "🍪",
      title: "Cookie Banner",
      description:
        "Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more.",
    },
    {
      id: 3,
      icon: "🌐",
      title: "Custom Domain",
      description:
        "Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more.",
    },
  ];

  return (
    <section className="features section-padding">
      <div className="container">
        <div className="features-header">
          <h2 className="section-title">Identify value much faster</h2>
          <p className="section-subtitle">
            Use powerful yet familiar tools to create your ultimate website
            design. Import your files everywhere, including Figma.
          </p>
        </div>

        <div className="features-showcase">
          <div className="chat-mockup">
            <div className="chat-window">
              <div className="chat-header">
                <div className="chat-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="chat-title">AI Project</div>
              </div>
              <div className="chat-body">
                <div className="chat-message">
                  <div className="message-avatar">👤</div>
                  <div className="message-content">
                    <div className="message-author">Mary R.</div>
                    <div className="message-text">
                      Can we change the avatar?
                    </div>
                  </div>
                </div>
                <div className="chat-avatars">
                  <div className="avatar-option">👨</div>
                  <div className="avatar-option">👩</div>
                  <div className="avatar-option">👤</div>
                </div>
                <div className="chat-input">
                  <input
                    type="text"
                    placeholder="Sure! Which one do you prefer?"
                  />
                  <button className="send-btn">→</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
