"use client";

import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { allSchoolsData } from "@/data/allSchoolsData";

// Import SVGs as static assets from the src/assets/images folder
import schoolPin from "@/assets/images/school-pin.svg";
import collegePin from "@/assets/images/clg-pin.svg";

const CAMPUSES = allSchoolsData;

// ─── Map auto-fit component ───────────────────────────────────────────────────
function FitBounds() {
  const map = useMap();
  useEffect(() => {
    const bounds = L.latLngBounds(CAMPUSES.map((c) => [c.lat, c.lng]));
    map.fitBounds(bounds, { padding: [10, 10] });
  }, [map]);
  return null;
}

// ─── Pins drop in one after another the first time the map is on screen ───────
function PinDrop() {
  const map = useMap();
  useEffect(() => {
    const container = map.getContainer();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        container.querySelectorAll<HTMLElement>(".achariya-pin").forEach((pin, i) => pin.style.setProperty("--pin-delay", `${i * 70}ms`));
        container.classList.add("map-pins-drop");
      },
      { threshold: 0.3 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);
  return null;
}

// ─── Map Component ────────────────────────────────────────────────────────────
export default function AchariyaMap() {
  const [mounted, setMounted] = useState(false);
  const [mapKey, setMapKey] = useState(0);

  useEffect(() => {
    setMounted(true);
    setMapKey((k) => k + 1);
  }, []);

  const schoolIcon = useMemo(() => {
    if (typeof window === "undefined") return undefined;
    return L.icon({
      iconUrl: schoolPin.src,
      className: "achariya-pin",
      iconSize: [40, 40],
      iconAnchor: [20, 40], // anchor at bottom-center of the pin
      popupAnchor: [0, -40],
    });
  }, []);

  const collegeIcon = useMemo(() => {
    if (typeof window === "undefined") return undefined;
    return L.icon({
      iconUrl: collegePin.src,
      className: "achariya-pin",
      iconSize: [40, 40],
      iconAnchor: [20, 40], // anchor at bottom-center of the pin
      popupAnchor: [0, -40],
    });
  }, []);

  // South India center: Tamil Nadu + Puducherry
  const CENTER: [number, number] = [11.1271, 78.6569];

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[450px] bg-brand-dark/10 rounded-[16px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-brand-dark/40">
          <svg className="w-8 h-8 animate-spin text-brand-red" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <span className="text-sm font-sans font-medium">Loading map…</span>
        </div>
      </div>
    );
  }

  return (
    <MapContainer
      key={mapKey}
      center={CENTER}
      zoom={7}
      scrollWheelZoom={true}
      className="w-full h-full min-h-[450px]"
      style={{ height: "100%", minHeight: "450px", zIndex: 0 }}
    >
      {/* OpenStreetMap tiles — free, no API key, clean political map */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Auto-fit to all campus pins */}
      <FitBounds />
      <PinDrop />

      {/* Campus pins */}
      {CAMPUSES.map((campus, i) => (
        <Marker
          key={i}
          position={[campus.lat, campus.lng]}
          icon={campus.type === "college" ? collegeIcon : schoolIcon}
        >
          <Popup
            closeButton={false}
            className="achariya-popup"
          >
            <div className="p-1 min-w-[160px]">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: campus.type === "college" ? "#ec4899" : "var(--home-red,#98141a)" }}
                />
                <span className="font-bold text-[13px] text-brand-dark/80 leading-snug font-sans">
                  {campus.name}
                </span>
              </div>
              <p className="text-[11px] text-brand-dark/50 font-sans font-medium pl-4">
                {campus.district}, {campus.type === "college" ? "College" : "School"}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
