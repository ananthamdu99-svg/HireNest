import "./Login.css";


function Login() {
  return (
    <div className="login-page">

      {/* Left Panel */}
      <div className="left-panel">

        <div className="brand">
          <div className="brand-logo">
    🔍
</div>

          <div className="brand-text">
            <h2>HireNest</h2>
            <span>Recruitment Platform</span>
          </div>
        </div>

        <h1>
          Find the Right Talent.
          <br />
          Build the Right Future.
        </h1>

        <p className="description">
          HireNest helps recruiters discover top talent, streamline hiring,
          and manage candidates from one powerful platform.
        </p>

        <div className="feature-list">

          <div className="feature">
            ✔ Smart Hiring
          </div>

          <div className="feature">
            ✔ AI Candidate Matching
          </div>

          <div className="feature">
            ✔ Secure Recruitment
          </div>

          <div className="feature">
            ✔ Interview Tracking
          </div>

        </div>

      </div>

      {/* Right Panel */}
      <div className="right-panel">

        <div className="login-card">

          <h2>Welcome Back 👋</h2>

          <p className="subtitle">
            Login to your HireNest account
          </p>

          <form>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
            />

            <div className="options">

              <label className="remember">

                <input type="checkbox" />

                Remember Me

              </label>

              <a href="#">
                Forgot Password?
              </a>

            </div>

            <button type="submit">
              Login
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;