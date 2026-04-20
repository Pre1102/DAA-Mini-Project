import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FlightForm from './components/FlightForm';
import FlightMap from './components/FlightMap';
import FlightGraph from './components/FlightGraph';
import ResultPanel from './components/ResultPanel';
import { Plane, Zap, Map as MapIcon, Network, Loader2 } from 'lucide-react';

const App = () => {
  const [data, setData] = useState({ cities: [], flights: [] });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('map'); // 'map' or 'graph'

  useEffect(() => {
    // Fetch initial data
    axios.get('http://localhost:5000/api/data')
      .then(res => {
        setData(res.data);
      })
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  const handleCalculate = async (params) => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/find-route', params);
      setResult(res.data);
    } catch (err) {
      alert("Algorithm error: " + err.message);
    } finally {
      // Simulate network delay for premium feel
      setTimeout(() => setLoading(false), 800);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="app-logo">
            <div className="logo-icon">
              <Plane color="white" size={24} />
            </div>
            <span>SmartRoute <span style={{ fontWeight: '300', opacity: 0.7 }}>Optimizer</span></span>
          </div>
        </div>

        <FlightForm cities={data.cities} onSubmit={handleCalculate} loading={loading} />
        
        {result && <ResultPanel result={result} cities={data.cities} />}

        <div style={{ marginTop: 'auto', paddingTop: '2rem', textAlign: 'center' }}>
          <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <Zap size={14} style={{ marginBottom: '0.5rem', color: 'var(--primary)' }} />
            <p>Bellman-Ford Algorithm</p>
            <p>Complexity: O(K * E)</p>
          </div>
        </div>
      </aside>

      {/* Main Stage */}
      <main className="main-stage">
        {/* Toggle Controls */}
        <div className="stage-controls">
          <button 
            className={`toggle-btn ${view === 'map' ? 'active' : ''}`}
            onClick={() => setView('map')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapIcon size={16} /> Map View
            </span>
          </button>
          <button 
            className={`toggle-btn ${view === 'graph' ? 'active' : ''}`}
            onClick={() => setView('graph')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Network size={16} /> Graph View
            </span>
          </button>
        </div>

        {/* Dynamic Content */}
        {loading && (
          <div className="loader-overlay">
            <Loader2 className="animate-spin" size={48} color="var(--primary)" />
            <p style={{ marginTop: '1rem', fontWeight: '600' }}>Running Bellman-Ford Optimization...</p>
          </div>
        )}

        {view === 'map' ? (
          <FlightMap cities={data.cities} path={result?.path || []} />
        ) : (
          <FlightGraph data={data} result={result} />
        )}
      </main>
    </div>
  );
};

export default App;
