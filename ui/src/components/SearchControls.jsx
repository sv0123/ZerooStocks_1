import React from 'react';
import { Search, Armchair, Laptop, PlugZap, PenTool, LayoutGrid } from 'lucide-react';
import '../App.css';

function SearchControls({ filters, updateFilter }) {
  const categories = [
    { value: '', label: 'All', icon: <LayoutGrid size={18} /> },
    { value: 'Furniture', label: 'Furniture', icon: <Armchair size={18} /> },
    { value: 'Electronics', label: 'Electronics', icon: <Laptop size={18} /> },
    { value: 'Appliances', label: 'Appliances', icon: <PlugZap size={18} /> },
    { value: 'Stationery', label: 'Stationery', icon: <PenTool size={18} /> }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    updateFilter(name, value);
  };


  return (
    <div className="search-controls">
      <div className="search-bar-row">
        <div className="input-group search-hero">
          <label htmlFor="q" className="sr-only">Search</label>
          <div className="search-input-wrapper">
            <Search className="search-icon" size={22} />
            <input
              type="text"
              id="q"
              name="q"
              value={filters.q}
              onChange={handleInputChange}
              placeholder="Search inventory..."
              className="search-input"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="price-filters-inline">
          <div className="input-group price-group">
            <label htmlFor="minPrice" className="sr-only">Min Price</label>
            <div className="price-input-wrapper">
              <span className="currency-symbol">₹</span>
              <input
                type="number"
                id="minPrice"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleInputChange}
                placeholder="Min"
                min="0"
                className="price-input"
              />
            </div>
          </div>

          <div className="price-divider">-</div>

          <div className="input-group price-group">
            <label htmlFor="maxPrice" className="sr-only">Max Price</label>
            <div className="price-input-wrapper">
              <span className="currency-symbol">₹</span>
              <input
                type="number"
                id="maxPrice"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleInputChange}
                placeholder="Max"
                min="0"
                className="price-input"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="filters-section">
        <div className="category-scroll-container">
          <div className="category-list">
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={`category-pill ${filters.category === cat.value ? 'active' : ''}`}
                onClick={() => updateFilter('category', cat.value)}
                type="button"
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchControls;
