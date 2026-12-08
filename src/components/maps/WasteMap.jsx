import { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { leafletRiskColor } from '../../utils/riskColors';

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom colored markers
const createColoredIcon = (color, label = '') => {
  return L.divIcon({
    html: `<div style="
      background:${color};
      width:18px;height:18px;border-radius:50%;
      border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.4);
      display:flex;align-items:center;justify-content:center;
      font-size:9px;color:white;font-weight:bold;
    ">${label}</div>`,
    className: '',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
};

const COLORS = {
  bin:       '#3b82f6',  // blue
  recommend: '#8b5cf6',  // purple
  truck:     '#0ea5e9',  // sky
};

function FlyTo({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 14, { duration: 0.8 });
  }, [center, map]);
  return null;
}

export default function WasteMap({
  center = [13.0827, 80.2096],
  zoom = 11,
  height = '100%',
  hotspots = [],
  bins = [],
  recommendations = [],
  trucks = [],
  routes = [],
  selectedRoute = null,
  flyTo = null,
  onHotspotClick,
  onBinClick,
  onRecommendationClick,
}) {
  return (
    <div style={{ height, width: '100%' }} className="rounded-xl overflow-hidden z-0">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
        />
        {flyTo && <FlyTo center={flyTo} />}

        {/* Hotspot circles */}
        {hotspots.map(h => (
          <CircleMarker
            key={h.id}
            center={[h.lat, h.lng]}
            radius={h.riskScore / 8}
            pathOptions={{
              color: leafletRiskColor(h.riskLevel),
              fillColor: leafletRiskColor(h.riskLevel),
              fillOpacity: 0.35,
              weight: 2,
            }}
            eventHandlers={{ click: () => onHotspotClick?.(h) }}
          >
            <Popup>
              <div className="text-xs min-w-[160px]">
                <p className="font-semibold text-slate-800 mb-1">{h.area}</p>
                <p className="text-slate-500">{h.zone}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span style={{ color: leafletRiskColor(h.riskLevel) }} className="font-bold capitalize">{h.riskLevel} Risk</span>
                  <span className="text-slate-400">· {h.riskScore}%</span>
                </div>
                <p className="text-slate-500 mt-1">Waste: {h.wasteVolume} t/day · Complaints: {h.complaints}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Existing bins */}
        {bins.map(b => (
          <Marker
            key={b.id}
            position={[b.lat, b.lng]}
            icon={createColoredIcon(COLORS.bin, 'B')}
            eventHandlers={{ click: () => onBinClick?.(b) }}
          >
            <Popup>
              <div className="text-xs min-w-[150px]">
                <p className="font-semibold">{b.id} — {b.area}</p>
                <p className="text-slate-500">{b.zone}</p>
                <p className="mt-1">Utilization: <strong>{b.utilization}%</strong></p>
                <p>Capacity: {b.capacity} L</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Recommendations */}
        {recommendations.map(r => (
          <Marker
            key={r.id}
            position={[r.lat, r.lng]}
            icon={createColoredIcon(COLORS.recommend, 'R')}
            eventHandlers={{ click: () => onRecommendationClick?.(r) }}
          >
            <Popup>
              <div className="text-xs min-w-[160px]">
                <p className="font-semibold">{r.area}</p>
                <p className="text-slate-500">{r.recommendationType}</p>
                <p className="mt-1 capitalize">Priority: <strong>{r.priority}</strong></p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Routes */}
        {routes.map(route => (
          <Polyline
            key={route.id}
            positions={route.polyline}
            pathOptions={{
              color: route.id === selectedRoute ? '#166534' : '#94a3b8',
              weight: route.id === selectedRoute ? 4 : 2,
              opacity: route.id === selectedRoute ? 0.9 : 0.4,
              dashArray: route.status === 'scheduled' ? '8,4' : undefined,
            }}
          />
        ))}

        {/* Route waypoints */}
        {routes.filter(r => r.id === selectedRoute).map(route => [
          <Marker key="start" position={[route.startPoint.lat, route.startPoint.lng]}
            icon={createColoredIcon('#166534', 'S')}>
            <Popup><div className="text-xs"><p className="font-semibold">Start: {route.startPoint.name}</p></div></Popup>
          </Marker>,
          <Marker key="end" position={[route.endPoint.lat, route.endPoint.lng]}
            icon={createColoredIcon('#dc2626', 'E')}>
            <Popup><div className="text-xs"><p className="font-semibold">End: {route.endPoint.name}</p></div></Popup>
          </Marker>,
          ...route.waypoints.map((wp, i) => (
            <CircleMarker key={i} center={[wp.lat, wp.lng]} radius={5}
              pathOptions={{ color: wp.collected ? '#22c55e' : '#64748b', fillColor: wp.collected ? '#22c55e' : '#fff', fillOpacity: 1, weight: 2 }}>
              <Popup><div className="text-xs"><p className="font-semibold">{wp.name}</p><p>{wp.collected ? '✓ Collected' : 'Pending'}</p></div></Popup>
            </CircleMarker>
          )),
        ])}
      </MapContainer>
    </div>
  );
}
