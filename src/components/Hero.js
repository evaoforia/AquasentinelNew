import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-avatars">
            <div className="avatar-group">
              <div className="avatar avatar-1">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                  alt="User 1"
                />
              </div>
              <div className="avatar avatar-2">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b332c1ad?w=100&h=100&fit=crop&crop=face"
                  alt="User 2"
                />
              </div>
              <div className="avatar avatar-3">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
                  alt="User 3"
                />
              </div>
              <div className="avatar avatar-4">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
                  alt="User 4"
                />
              </div>
              <div className="avatar avatar-5">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
                  alt="User 5"
                />
              </div>
              <div className="avatar avatar-6">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
                  alt="User 6"
                />
              </div>
            </div>
          </div>

          <h1 className="hero-title">The website builder you're looking for</h1>

          <p className="hero-subtitle">
            Simple is a modern website builder powered by AI that changes how
            companies create user interfaces together.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary">Start Free Trial →</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>

          <div className="hero-terminal">
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="terminal-title">cruip.com</div>
              </div>
              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="terminal-prompt">npm login</span>
                  <span className="terminal-registry">
                    --registry=https://npm.pkg.github.com
                  </span>
                </div>
                <div className="terminal-line">
                  <span className="terminal-success">
                    --scope=@phanatic Successfully logged-in.
                  </span>
                </div>
                <div className="terminal-line">
                  <span className="terminal-prompt">npm publish</span>
                </div>
                <div className="terminal-line">
                  <span className="terminal-success">Package published.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
