import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom Marker for Cities
const cityIcon = L.divIcon({
  html: `<div style="width: 12px; height: 12px; background: #6366f1; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 10px rgba(99,102,241,0.8)"></div>`,
  className: 'city-marker',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

// Custom Airplane Icon with rotation
const planeIcon = (rotation) => L.divIcon({
  html: `<div style="transform: rotate(${rotation}deg); color: #22d3ee; filter: drop-shadow(0 0 5px #22d3ee)">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"/>
          </svg>
        </div>`,
  className: 'plane-marker',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const MapController = ({ pathPoints }) => {
  const map = useMap();
  useEffect(() => {
    if (pathPoints && pathPoints.length > 0) {
      const bounds = L.latLngBounds(pathPoints);
      map.fitBounds(bounds, { padding: [100, 100], animate: true });
    }
  }, [JSON.stringify(pathPoints), map]);
  return null;
};

const FlightMap = ({ cities, path }) => {
  const [planePos, setPlanePos] = useState(null);
  const [rotation, setRotation] = useState(90);
  const animationRef = useRef(null);

  const pathPoints = path.map(id => {
    const city = cities.find(c => c.id === id);
    return city ? [city.lat, city.lng] : null;
  }).filter(p => p !== null);

  useEffect(() => {
    if (pathPoints.length < 2) {
      setPlanePos(null);
      return;
    }

    let segmentIndex = 0;
    let progress = 0;
    const speed = 0.005; // Adjustable speed

    const animate = () => {
      if (segmentIndex >= pathPoints.length - 1) {
        segmentIndex = 0; 
        progress = 0;
      }

      const p1 = pathPoints[segmentIndex];
      const p2 = pathPoints[segmentIndex + 1];

      // Calculate position
      const lat = p1[0] + (p2[0] - p1[0]) * progress;
      const lng = p1[1] + (p2[1] - p1[1]) * progress;

      // Calculate rotation (heading)
      const angle = Math.atan2(p2[0] - p1[0], p2[1] - p1[1]) * (180 / Math.PI);
      setRotation(angle + 90);
      setPlanePos([lat, lng]);

      progress += speed;
      if (progress >= 1) {
        progress = 0;
        segmentIndex++;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [JSON.stringify(pathPoints)]);

  return (
    <MapContainer center={[20, 0]} zoom={2} zoomControl={false} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      
      {cities.map(city => (
        <Marker key={city.id} position={[city.lat, city.lng]} icon={cityIcon}>
          <Popup>{city.name}</Popup>
        </Marker>
      ))}

      {pathPoints.length > 1 && (
        <>
          {/* Outer glow line */}
          <Polyline positions={pathPoints} color="#6366f1" weight={8} opacity={0.2} />
          {/* Main path line */}
          <Polyline positions={pathPoints} color="#22d3ee" weight={3} opacity={0.8} dashArray="10, 10" />
        </>
      )}

      {planePos && (
        <Marker position={planePos} icon={planeIcon(rotation)} />
      )}

      <MapController pathPoints={pathPoints} />
    </MapContainer>
  );
};

export default FlightMap;
