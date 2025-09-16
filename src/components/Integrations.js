import React from "react";
import "./Integrations.css";

const Integrations = () => {
  const categories = [
    { id: 1, name: "Startups", active: true },
    { id: 2, name: "Web Apps", active: false },
    { id: 3, name: "eCommerce", active: false },
    { id: 4, name: "Enterprise", active: false },
  ];

  const integrations = [
    { id: 1, name: "GitHub", color: "#000" },
    { id: 2, name: "Simple", color: "#4285f4" },
    { id: 3, name: "Google", color: "#4285f4" },
    { id: 4, name: "Twitter", color: "#1da1f2" },
    { id: 5, name: "Notion", color: "#000" },
    { id: 6, name: "Yelp", color: "#d32323" },
    { id: 7, name: "Triangle", color: "#000" },
  ];

  const testimonial = {
    text: "Simple has simplified my life in more ways than one. From managing my sites to keeping track of tasks, it's become my go-to tool for everything.",
    author: "Mary Sullivan",
    role: "CTO at Microsoft",
    avatar: "MS",
  };

  return (
    <section className="integrations section-padding">
      <div className="container">
        <div className="integrations-categories">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-btn ${category.active ? "active" : ""}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="integrations-showcase">
          <div className="integrations-grid">
            {integrations.map((integration) => (
              <div key={integration.id} className="integration-item">
                <div
                  className="integration-icon"
                  style={{ backgroundColor: integration.color }}
                >
                  {integration.name.charAt(0)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-section">
          <div className="testimonial-card-large">
            <div className="testimonial-avatar-large">{testimonial.avatar}</div>
            <blockquote className="testimonial-text-large">
              "{testimonial.text}"
            </blockquote>
            <div className="testimonial-author-large">
              <strong>{testimonial.author}</strong>
              <span>{testimonial.role}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
