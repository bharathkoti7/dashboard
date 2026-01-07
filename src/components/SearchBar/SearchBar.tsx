import type { SearchBarProps } from "./SearchBar.types";

function SearchBar({ value, placeholder = "Search...", onChange }: SearchBarProps) {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "8px",
        width: "240px",
        borderRadius: "4px",
        border: "1px solid #ccc",
      }}
    />
  );
}

export default SearchBar;
