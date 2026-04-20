import React from 'react';
import { ChevronRight, DollarSign, Clock, MapPin } from 'lucide-react';

const ResultPanel = ({ result, cities }) => {
  if (!result) return null;

  if (result.cost === -1) {
    return (
      <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', borderLeft: '4px solid #f87171' }}>
        <h3 style={{ color: '#f87171', fontSize: '1rem', marginBottom: '0.5rem' }}>No Path Available</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          We couldn't find a route within the {result.k || ''} stop limit. Try increasing the stops.
        </p>
      </div>
    );
  }

  const getCityName = (id) => cities.find(c => c.id === id)?.name || id;

  return (
    <div className="animate-slide-up" style={{ marginTop: '2rem' }}>
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
              <DollarSign size={20} color="white" />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>Cheapest Cost</p>
              <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>${result.cost}</p>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontSize: '0.875rem', fontWeight: '600' }}>
              <Clock size={16} /> {result.path.length - 1} Flights
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '1rem' }}>Itinerary</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {result.path.map((cityId, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ 
                    width: '12px', 
                    height: '12px', 
                    borderRadius: '50%', 
                    background: index === 0 ? 'var(--primary)' : index === result.path.length - 1 ? 'var(--accent)' : 'var(--text-muted)',
                    zIndex: 2
                  }}></div>
                  {index < result.path.length - 1 && (
                    <div style={{ width: '2px', height: '30px', background: 'var(--glass-border)', marginTop: '4px', marginBottom: '4px' }}></div>
                  )}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                  {getCityName(cityId)}
                  {index === 0 && <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', color: 'var(--primary)', background: 'rgba(99,102,241,0.1)', padding: '2px 6px', borderRadius: '4px' }}>START</span>}
                  {index === result.path.length - 1 && <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', color: 'var(--accent)', background: 'rgba(34,211,238,0.1)', padding: '2px 6px', borderRadius: '4px' }}>DEST</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPanel;
