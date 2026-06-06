export default function Search({
  value,
  onChange,
}) {
  return (
    <div className="search-card">
      <h1>Search GitHub Users</h1>

      <p>
        Enter a username to fetch profile and
        repositories
      </p>

      <input
        type="text"
        placeholder="GitHub Username..."
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
      />
    </div>
  );
}