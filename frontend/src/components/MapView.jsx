import { useEffect, useRef } from "react";

// NOTE: Add to index.html:
// <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
// And install: npm install leaflet

export default function MapView({ source, destination, routeCoords }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layersRef = useRef([]);

  useEffect(() => {
    // Dynamically import leaflet
    import("leaflet").then((L) => {
      if (mapInstanceRef.current) return;

      const map = L.map(mapRef.current, {
        center: [19.076, 72.8777], // Mumbai default
        zoom: 12,
        zoomControl: false,
      });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      L.control.zoom({ position: "bottomright" }).addTo(map);

      mapInstanceRef.current = map;
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    import("leaflet").then((L) => {
      const map = mapInstanceRef.current;

      // Clear old layers
      layersRef.current.forEach((layer) => map.removeLayer(layer));
      layersRef.current = [];

      const createIcon = (color, label) =>
        L.divIcon({
          className: "",
          html: `
            <div style="
              width:36px;height:36px;border-radius:50% 50% 50% 0;
              background:${color};border:3px solid white;
              transform:rotate(-45deg);box-shadow:0 0 20px ${color}88;
              display:flex;align-items:center;justify-content:center;
            ">
              <span style="transform:rotate(45deg);color:white;font-size:11px;font-weight:700;">${label}</span>
            </div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 36],
        });

      const bounds = [];

      if (source?.lat && source?.lng) {
        const marker = L.marker([source.lat, source.lng], { icon: createIcon("#00c8ff", "A") })
          .addTo(map)
          .bindPopup(`<b>Start:</b> ${source.name || "Source"}`);
        layersRef.current.push(marker);
        bounds.push([source.lat, source.lng]);
      }

      if (destination?.lat && destination?.lng) {
        const marker = L.marker([destination.lat, destination.lng], { icon: createIcon("#a855f7", "B") })
          .addTo(map)
          .bindPopup(`<b>End:</b> ${destination.name || "Destination"}`);
        layersRef.current.push(marker);
        bounds.push([destination.lat, destination.lng]);
      }

      if (routeCoords && routeCoords.length > 1) {
        const polyline = L.polyline(routeCoords, {
          color: "#00c8ff",
          weight: 4,
          opacity: 0.85,
          dashArray: null,
        }).addTo(map);

        // Animated glow polyline
        const glowLine = L.polyline(routeCoords, {
          color: "#00c8ff",
          weight: 10,
          opacity: 0.15,
        }).addTo(map);

        layersRef.current.push(polyline, glowLine);
      }

      if (bounds.length >= 2) {
        map.fitBounds(bounds, { padding: [50, 50] });
      } else if (bounds.length === 1) {
        map.setView(bounds[0], 14);
      }
    });
  }, [source, destination, routeCoords]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden">
      <div ref={mapRef} className="w-full h-full" />

      {/* Map overlay gradient at edges */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10" />

      {/* Loading state (shown before markers) */}
      {!source && !destination && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full border-2 border-cyan-400/30 flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8 text-cyan-400/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <p className="text-white/30 text-sm">Enter source & destination to see your route</p>
          </div>
        </div>
      )}
    </div>
  );
}