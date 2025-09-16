import React from "react";
import "./Collaboration.css";

const Collaboration = () => {
  const features = [
    {
      id: 1,
      icon: "📊",
      title: "Instant Analytics",
      description:
        "Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more.",
    },
    {
      id: 2,
      icon: "✅",
      title: "Metadata",
      description:
        "Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more.",
    },
    {
      id: 3,
      icon: "⚡",
      title: "SEO & Performance",
      description:
        "Collect essential insights about how visitors are using your site with in-depth page view metrics like pages, referring sites, and more.",
    },
  ];

  return (
    <section className="collaboration">
      <div className="container">
        <div className="collaboration-header">
          <h2 className="section-title">
            Simple helps your teams work more efficiently together
          </h2>
        </div>

        <div className="collaboration-visual">
          <div className="globe-container">
            <div className="globe">
              <div className="collaboration-nodes">
                <div className="node node-1">
                  <div className="node-content">
                    <span>mark-s/website-tweaks</span>
                    <small>Amsterdam, Netherlands</small>
                  </div>
                </div>
                <div className="node node-2">
                  <div className="node-content">
                    <span>mary-w/saas-website</span>
                    <small>Milan, Italy</small>
                  </div>
                </div>
                <div className="node node-3">
                  <div className="node-content">
                    <span>eric-w/freeform-canvas</span>
                    <small>London, UK</small>
                  </div>
                </div>
                <div className="node node-4">
                  <div className="node-content">
                    <span>mary-w/new-redesign</span>
                    <small>New York, NYC</small>
                  </div>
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

export default Collaboration;
