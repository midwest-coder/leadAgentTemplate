
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Listing } from '../types';

export const InteractiveMap = ({ listings, onSelectListing, userLocation, isVisible }: { listings: Listing[], onSelectListing: (l: Listing) => void, userLocation: {lat: number, lng: number} | null, isVisible: boolean }) => {
  const mapRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<any[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || typeof window === 'undefined') return;
    const L = (window as any).L;
    if (!L) return;

    if (!mapRef.current && containerRef.current) {
      mapRef.current = L.map(containerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([39.7392, -104.9903], 12);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap & CARTO',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapRef.current);
    }

    if (isVisible && mapRef.current) {
      mapRef.current.invalidateSize();
    }

    // Marker Update Logic
    const markers = markersRef.current;
    markers.forEach(m => m.remove());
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

  }, [listings, userLocation, isVisible, isMounted, onSelectListing]);

  return <div ref={containerRef} className="w-full h-full bg-slate-100 min-h-[400px]" />;
};
