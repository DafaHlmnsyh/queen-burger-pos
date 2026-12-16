export default function CategoryTabs({ categories, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      {categories.map((c) => (
        <button key={c.id} className="btn-primary" onClick={() => onSelect(c.id)}>
          {c.name}
        </button>
      ))}
    </div>
  );
}
