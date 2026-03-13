import React from 'react';
import { Armchair, Laptop, PlugZap, PenTool } from 'lucide-react';
import '../App.css';

function ResultList({ results, loading, error }) {
  if (loading) {
    return (
      <div className="results-container loading-state">
        <div className="spinner"></div>
        <p>Searching inventory...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-container error-state">
        <p>{error}</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="results-container empty-state">
        <h3>No inventory found</h3>
        <p>Try adjusting your search or filters to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <p>Showing <strong>{results.length}</strong> {results.length === 1 ? 'result' : 'results'}</p>
      </div>
      
      <div className="results-grid">
        {results.map((item) => (
          <div key={item.id} className="result-card" style={{ '--stagger-idx': item.id % 15 }}>
            <div className={`card-image-placeholder placeholder-${item.category.toLowerCase()}`}>
              <div className="placeholder-icon">
                {item.category === 'Furniture' && <Armchair size={64} strokeWidth={1.5} />}
                {item.category === 'Electronics' && <Laptop size={64} strokeWidth={1.5} />}
                {item.category === 'Appliances' && <PlugZap size={64} strokeWidth={1.5} />}
                {item.category === 'Stationery' && <PenTool size={64} strokeWidth={1.5} />}
              </div>
            </div>
            
            <div className="card-body">
              <div className={`category-badge badge-${item.category.toLowerCase()}`}>
                {item.category}
              </div>
              <div className="card-content">
                <h4>{item.name}</h4>
                <div className="price-tag">₹{item.price.toFixed(2)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultList;
