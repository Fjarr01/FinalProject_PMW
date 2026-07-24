function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="d-flex gap-3 overflow-auto pb-2 mb-4" style={{ scrollbarWidth: 'none' }}>
      {categories.map(cat => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`pill ${isActive ? 'pill-active' : 'pill-inactive'}`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;