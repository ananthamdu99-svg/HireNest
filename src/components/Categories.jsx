function Categories() {
  const categories = [
    "Software",
    "Data Science",
    "UI/UX",
    "Marketing",
    "Finance",
    "HR",
  ];

  return (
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
        {categories.map((item) => (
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
  );
}

export default Categories;