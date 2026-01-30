
import React, { useEffect, useRef } from 'react';
import { Listing } from '../types';

declare const L: any;

export const InteractiveMap = ({ listings, onSelectListing, userLocation, isVisible }: { listings: Listing[], onSelectListing: (l: Listing) => void, userLocation: {lat: number, lng: number} | null, isVisible: boolean }) => {
  const mapRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<any[]>([]);

  // Initialize Map
  useEffect(() => {
    if (typeof L === 'undefined') return;

    if (!mapRef.current && containerRef.current) {
      // Default to Denver center [39.7392, -104.9903]
      mapRef.current = L.map(containerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([39.7392, -104.9903], 12);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapRef.current);
    }

    return () => {
      // Clean up markers on unmount
      markersRef.current.forEach(m => m.remove());
    };
  }, []);

  // Update View on Visibility Change
  useEffect(() => {
    if (isVisible && mapRef.current) {
      setTimeout(() => {
        mapRef.current.invalidateSize();
      }, 100);
    }
  }, [isVisible]);

  // Handle Dynamic Data Updates
  useEffect(() => {
    if (!mapRef.current) return;

    // Center map on user location if provided
    if (userLocation && isVisible) {
      mapRef.current.setView([userLocation.lat, userLocation.lng], 14, { animate: true });
    } else if (listings.length > 0) {
      const bounds = L.latLngBounds(listings.map(l => [l.coordinates.lat, l.coordinates.lng]));
      mapRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }

    // Clear and redraw markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    listings.forEach(l => {
      const icon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="bg-white border-2 border-emerald-600 px-3 py-1 rounded-full shadow-lg text-[10px] font-black text-emerald-600 hover:scale-110 hover:bg-emerald-600 hover:text-white transition-all transform -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">$${(l.price / 1000).toFixed(0)}k</div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      });

      const marker = L.marker([l.coordinates.lat, l.coordinates.lng], { icon })
        .addTo(mapRef.current)
        .on('click', () => onSelectListing(l));
      
      markersRef.current.push(marker);
    });

  }, [listings, userLocation, isVisible, onSelectListing]);

  return <div ref={containerRef} className="w-full h-full bg-slate-100" />;
};
