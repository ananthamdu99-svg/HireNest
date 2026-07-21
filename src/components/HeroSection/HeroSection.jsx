function HeroSection() {
  return (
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
  );
}

export default HeroSection;