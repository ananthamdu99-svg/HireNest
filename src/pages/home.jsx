import React from "react";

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
  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f8f9fc" }}>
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

        <div style={{ display: "flex", gap: "25px" }}>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Home
          </a>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Jobs
          </a>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Companies
          </a>
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            Contact
          </a>
        </div>

        <button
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

      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg,#6C2BD9,#8B5CF6)",
          color: "white",
          textAlign: "center",
          padding: "80px 20px",
        }}
      >
        <h1 style={{ fontSize: "50px", marginBottom: "20px" }}>
          Find Your Dream Job
        </h1>

        <p style={{ fontSize: "20px", marginBottom: "30px" }}>
          Discover thousands of jobs from top companies.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search Jobs..."
            style={{
              padding: "15px",
              width: "350px",
              borderRadius: "10px",
              border: "none",
            }}
          />

          <button
            style={{
              background: "#fff",
              color: "#6C2BD9",
              padding: "15px 25px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Search
          </button>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: "60px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
          Popular Categories
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "25px",
            flexWrap: "wrap",
          }}
        >
          {[
            "Software",
            "Data Science",
            "UI/UX",
            "Marketing",
            "Finance",
            "HR",
          ].map((item) => (
            <div
              key={item}
              style={{
                background: "white",
                width: "170px",
                padding: "25px",
                textAlign: "center",
                borderRadius: "15px",
                boxShadow: "0 5px 15px rgba(0,0,0,.1)",
              }}
            >
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section style={{ padding: "60px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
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