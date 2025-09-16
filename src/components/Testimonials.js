import React from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Michele Lex",
      handle: "@MikyBrown",
      avatar: "ML",
      content:
        "I've tried several website builders before, but none were as user-friendly and versatile as this one. From design to functionality, it exceeded my expectations!",
      date: "Mar 04, 2027",
    },
    {
      id: 2,
      name: "Michael Ross",
      handle: "@michJack",
      avatar: "MR",
      content:
        "Simple lives up to its name in every way. It's incredibly easy to use yet powerful enough to handle all my tasks effortlessly. It's become an essential part of my daily routine.",
      date: "Jan 15, 2027",
    },
    {
      id: 3,
      name: "Peter Lowe",
      handle: "@peterlowex",
      avatar: "PL",
      content:
        "As a founder, having a visually appealing and user-friendly website is essential. This tool not only helped me achieve that but also improved my site's performance and SEO.",
      date: "May 19, 2027",
    },
    {
      id: 4,
      name: "Rodri Alba",
      handle: "@rodri_spn",
      avatar: "RA",
      content:
        "Simple has revolutionized the way I manage my work. Its intuitive interface and seamless functionality make staying organized effortless. I can't imagine my life without it.",
      date: "Apr 12, 2027",
    },
  ];

  return (
    <section className="testimonials section-padding">
      <div className="container">
        <h2 className="section-title">Top startups love Simple</h2>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <div className="testimonial-author">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.handle}</span>
                </div>
              </div>

              <p className="testimonial-content">{testimonial.content}</p>

              <div className="testimonial-footer">
                <span className="testimonial-date">✕ {testimonial.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="cta-section">
          <div className="cta-content">
            <h3>Create your next project with Simple</h3>
            <button className="btn btn-primary">Start Free Trial →</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
