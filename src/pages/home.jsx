import React from "react";
import { Link, useNavigate } from "react-router-dom";

import HeroSection from "../components/HeroSection";
import Categories from "../components/Categories";

const jobs = [
  {
    title: "Frontend Developer",
    company: "Google",
    location: "Chennai",
  },
  {
    title: "Backend Developer",
    company: "Microsoft",
    location: "Bangalore",
  },
  {
    title: "UI/UX Designer",
    company: "Adobe",
    location: "Hyderabad",
  },
];

function Home() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fc",
      }}
    >

      {/* Navbar */}

      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 60px",
          background: "#6C2BD9",
          color: "white",
        }}
      >
        <h2>HireNest</h2>

        <div
          style={{
            display: "flex",
            gap: "25px",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Home
          </Link>

          <Link
            to="/categories"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Categories
          </Link>

          <a
            href="#"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Jobs
          </a>

          <a
            href="#"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Companies
          </a>

          <a
            href="#"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Contact
          </a>
        </div>

        <button
          onClick={() => navigate("/login")}
          style={{
            background: "white",
            color: "#6C2BD9",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </nav>

      {/* Hero */}

      <HeroSection />

      {/* Categories */}

      <Categories />

      {/* Featured Jobs */}

      <section
        style={{
          padding: "60px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          Featured Jobs
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          {jobs.map((job, index) => (
            <div
              key={index}
              style={{
                width: "300px",
                background: "white",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0 8px 20px rgba(0,0,0,.1)",
              }}
            >
              <h3>{job.title}</h3>

              <p>
                <strong>Company:</strong> {job.company}
              </p>

              <p>
                <strong>Location:</strong> {job.location}
              </p>

              <button
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "15px",
                  background: "#6C2BD9",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}

      <section
        style={{
          background: "#6C2BD9",
          color: "white",
          padding: "70px",
          textAlign: "center",
        }}
      >
        <h2>Why Choose HireNest?</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "60px",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h3>🤖 AI Matching</h3>
            <p>Smart job recommendations.</p>
          </div>

          <div>
            <h3>⚡ Quick Apply</h3>
            <p>Apply with one click.</p>
          </div>

          <div>
            <h3>🔒 Secure</h3>
            <p>Safe and trusted platform.</p>
          </div>
        </div>
      </section>

      {/* Footer */}

      <footer
        style={{
          background: "#222",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        © 2026 HireNest. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Home;