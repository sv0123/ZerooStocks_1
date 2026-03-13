import React, { useState, useEffect, useCallback } from 'react';
import SearchControls from './components/SearchControls';
import ResultList from './components/ResultList';
import './App.css';

function App() {
  const [filters, setFilters] = useState({
    q: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  });
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Debounce helper
  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const fetchInventory = async (currentFilters) => {
    setLoading(true);
    setError(null);
    try {
      const queryParams = new URLSearchParams();
      
      if (currentFilters.q) queryParams.append('q', currentFilters.q);
      if (currentFilters.category) queryParams.append('category', currentFilters.category);
      if (currentFilters.minPrice) queryParams.append('minPrice', currentFilters.minPrice);
      if (currentFilters.maxPrice) queryParams.append('maxPrice', currentFilters.maxPrice);

      const response = await fetch(`http://localhost:3001/search?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch inventory');
      }
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error(err);
      setError('An error occurred while fetching data. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const debouncedFetch = useCallback(debounce((f) => fetchInventory(f), 300), []);

  useEffect(() => {
    debouncedFetch(filters);
  }, [filters, debouncedFetch]);

  const updateFilter = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <header>
        <div className="logo-box">Z</div>
        <div className="brand-text">
          <h1>Zeerostock</h1>
          <p>Surplus Inventory Search</p>
        </div>
      </header>
      
      <div className="app-container">
        <main className="main-content">
          <section className="search-section">
            <SearchControls filters={filters} updateFilter={updateFilter} categories={[]} />
          </section>
          
          <section className="results-section">
            <ResultList results={results} loading={loading} error={error} />
          </section>
        </main>
      </div>
    </>
  );
}

export default App;
