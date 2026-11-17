
import { Link } from "react-router-dom";
import {
  GraduationCap,
  BrainCircuit,
  BookOpen,
  ChartNoAxesCombined,
  ArrowRight,
  Sparkles,
  Clock,
  Target,
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: BrainCircuit,
      title: "AI Learning Assistant",
      description:
        "Get help with your academic questions and understand difficult topics with AI-powered assistance.",
    },
    {
      icon: BookOpen,
      title: "Smart Study Management",
      description:
        "Organize your learning activities, assignments and study resources in one place.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Performance Tracking",
      description:
        "Monitor your academic progress and keep track of your learning goals.",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={15} />
            Your Smart Campus Companion
          </div>

          <h1 className="hero-title">
            Learn Smarter.
            <br />
            Grow <span>Faster.</span>
            <br />
            Achieve More.
          </h1>

          <p className="hero-description">
            Welcome to NEXORA, an intelligent academic platform
            designed to simplify learning, improve productivity
            and help students achieve their educational goals.
          </p>

          <div className="hero-buttons">
            <Link to="/dashboard" className="primary-btn">
              Explore Dashboard
              <ArrowRight size={17} />
            </Link>

            <Link to="/assistant" className="secondary-btn">
              Try AI Assistant
            </Link>
          </div>
        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="hero-visual">
          <div className="hero-visual-top">
            <div className="hero-visual-title">
              Learning Overview
            </div>

            <div className="hero-status">
              Active
            </div>
          </div>

          <div className="hero-stat">
            <div className="hero-stat-label">
              Overall Progress
            </div>

            <div className="hero-stat-value">
              78%
            </div>

            <div className="hero-stat-bar">
              <div
                className="hero-stat-fill"
                style={{ width: "78%" }}
              />
            </div>
          </div>

          <div className="hero-stat">
            <div className="hero-stat-label">
              Study Hours This Week
            </div>

            <div className="hero-stat-value">
              24 Hours
            </div>

            <div className="hero-stat-bar">
              <div
                className="hero-stat-fill"
                style={{
                  width: "65%",
                  background: "#0D9488",
                }}
              />
            </div>
          </div>

          <div className="hero-stat">
            <div className="hero-stat-label">
              Learning Goal
            </div>

            <div className="hero-stat-value">
              On Track
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-heading">
            <div className="hero-badge">
              <Sparkles size={15} />
              NEXORA FEATURES
            </div>

            <h2 className="section-heading">
              Everything You Need to Learn Better
            </h2>

            <p className="section-description">
              Powerful tools designed to make your academic
              journey more organized and productive.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-heading">
            <h2 className="section-heading">
              Make Your Learning More Effective
            </h2>

            <p className="section-description">
              Stay focused, manage your time and work towards
              your academic goals.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Clock size={24} />
              </div>

              <h3>Save Time</h3>

              <p>
                Keep your academic activities organized and
                reduce time spent managing tasks.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Target size={24} />
              </div>

              <h3>Stay Focused</h3>

              <p>
                Keep your learning goals visible and track
                your progress consistently.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <GraduationCap size={24} />
              </div>

              <h3>Learn With AI</h3>

              <p>
                Explore AI-assisted learning tools to help
                you understand academic concepts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature-card" style={{ textAlign: "center" }}>
            <div className="feature-icon" style={{ margin: "0 auto 20px" }}>
              <GraduationCap size={26} />
            </div>

            <h2 className="section-heading">
              Start Your Learning Journey
            </h2>

            <p className="section-description">
              Explore your student dashboard and discover
              the tools available in NEXORA.
            </p>

            <div style={{ marginTop: "25px" }}>
              <Link to="/dashboard" className="primary-btn">
                Get Started
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} NEXORA. All rights reserved.
        </p>
        <p style={{ marginTop: "7px" }}>
          Intelligent Learning. Better Future.
        </p>
      </footer>
    </>
  );
}

export default Home;
