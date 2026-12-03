
import "./CategoryFilter.css";

function CategoryFilter({ value, onChange, categories = [] }) {
  const options = ["All", ...categories];

  return (
    <div className="category-filter">
      <label htmlFor="book-category">Browse by category</label>

      <select
        id="book-category"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
