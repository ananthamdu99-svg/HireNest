import "./SearchBar.css";

function SearchBar() {
  return (
    <div className="search-bar">
      <input type="text" placeholder="🔍 Job Title" />

      <input type="text" placeholder="📍 Location" />

      <select>
        <option>Category</option>
        <option>Software</option>
        <option>Marketing</option>
        <option>Finance</option>
        <option>Design</option>
      </select>

      <button>Search</button>
    </div>
  );
}

export default SearchBar;