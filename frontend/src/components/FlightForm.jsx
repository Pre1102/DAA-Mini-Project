import React, { useState } from 'react';
import { Search, MapPin, Navigation, History, Info } from 'lucide-react';

const FlightForm = ({ cities, onSubmit, loading }) => {
  const [src, setSrc] = useState('');
  const [dst, setDst] = useState('');
  const [k, setK] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!src || !dst) return;
    onSubmit({ src, dst, k });
  };

  return (
    <div className="animate-slide-up">
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>Configure Route</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Set your constraints for the optimized path.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={14} /> Origin City
            </span>
          </label>
          <select 
            className="custom-select" 
            value={src} 
            onChange={(e) => setSrc(e.target.value)}
            required
          >
            <option value="">Select departure city</option>
            {cities.map(city => (
              <option key={city.id} value={city.id}>{city.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Navigation size={14} /> Destination
            </span>
          </label>
          <select 
            className="custom-select" 
            value={dst} 
            onChange={(e) => setDst(e.target.value)}
            required
          >
            <option value="">Select arrival city</option>
            {cities.map(city => (
              <option key={city.id} value={city.id}>{city.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <History size={14} /> Maximum Stops (K)
            </span>
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <input 
              type="range" 
              min="0" 
              max="5" 
              value={k} 
              onChange={(e) => setK(parseInt(e.target.value))}
              style={{ flex: 1 }}
            />
            <span style={{ fontSize: '1.25rem', fontWeight: '800', width: '20px' }}>{k}</span>
          </div>
          <div style={{ marginTop: '0.5rem', padding: '0.75rem', background: 'rgba(99,102,241,0.1)', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--accent)', display: 'flex', gap: '0.5rem' }}>
            <Info size={14} />
            The algorithm will find paths with at most {k} intermediate stops ({k + 1} flights).
          </div>
        </div>

        <button 
          type="submit" 
          className="submit-btn" 
          disabled={loading || (src === dst && src !== '')}
        >
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
            <Search size={18} />
            {loading ? 'Analyzing Routes...' : 'Calculate Route'}
          </span>
        </button>
      </form>
    </div>
  );
};

export default FlightForm;
