import Categories from "../components/Categories";

function CategoriesPage() {
  return (
    <div
      style={{
        background: "#f8f9fc",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          paddingTop: "40px",
        }}
      >
        Explore Categories
      </h1>

      <Categories />
    </div>
  );
}

export default CategoriesPage;