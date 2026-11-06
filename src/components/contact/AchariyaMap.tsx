"use client";

import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import Image from "next/image";
import { LocateFixed, Mail, MapPin, Phone } from "lucide-react";
import "leaflet/dist/leaflet.css";
import { allSchoolsData } from "@/data/allSchoolsData";

// Import SVGs as static assets from the src/assets/images folder
import schoolPin from "@/assets/images/school-pin.svg";
import collegePin from "@/assets/images/clg-pin.svg";

const CAMPUSES = allSchoolsData;

// ─── Map auto-fit component ───────────────────────────────────────────────────
const ALL_CAMPUSES = L.latLngBounds(CAMPUSES.map((c) => [c.lat, c.lng]));
// Room for the pins, the legend and the zoom buttons
const FIT_OPTIONS: L.FitBoundsOptions = { paddingTopLeft: [50, 70], paddingBottomRight: [40, 60] };

function FitBounds() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(ALL_CAMPUSES, FIT_OPTIONS);
  }, [map]);
  return null;
}

// ─── Jumps to all campuses, or to a region where pins sit close together ──────
const VIEWS = [
  { label: "All Campuses", bounds: ALL_CAMPUSES },
  { label: "Puducherry", bounds: L.latLngBounds(CAMPUSES.filter((c) => c.district === "Puducherry").map((c) => [c.lat, c.lng])) },
  { label: "Chennai", bounds: L.latLngBounds(CAMPUSES.filter((c) => c.district === "Chennai").map((c) => [c.lat, c.lng])) },
];

function ViewButtons() {
  const map = useMap();
  return (
    <div className="absolute bottom-6 left-3 right-3 z-[1000] flex flex-wrap gap-1.5 pointer-events-none">
      {VIEWS.map((v, i) => (
        <button
          key={v.label}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            map.closePopup();
            map.flyToBounds(v.bounds, { ...FIT_OPTIONS, duration: 0.8 });
          }}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-1 ring-[#e3b64a] px-3 py-1.5 text-xs font-bold text-[#f0cf7a] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          {i === 0 && <LocateFixed size={14} />} {v.label}
        </button>
      ))}
    </div>
  );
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
      iconSize: [32, 42],
      iconAnchor: [16, 41], // anchor at the tip of the pin
      popupAnchor: [0, -38],
    });
  }, []);

  const collegeIcon = useMemo(() => {
    if (typeof window === "undefined") return undefined;
    return L.icon({
      iconUrl: collegePin.src,
      className: "achariya-pin",
      iconSize: [32, 42],
      iconAnchor: [16, 41], // anchor at the tip of the pin
      popupAnchor: [0, -38],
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
    <div className="relative w-full h-full">
    <MapContainer
      key={mapKey}
      center={CENTER}
      zoom={7}
      scrollWheelZoom={false}
      className="achariya-map w-full h-full min-h-[450px]"
      style={{ height: "100%", minHeight: "450px", zIndex: 0 }}
    >
      {/* OpenStreetMap tiles, toned to warm ivory by .achariya-map in globals.css */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Auto-fit to all campus pins */}
      <FitBounds />
      <PinDrop />
      <ViewButtons />

      {/* Campus pins */}
      {CAMPUSES.map((campus, i) => (
        <Marker
          key={i}
          position={[campus.lat, campus.lng]}
          icon={campus.type === "college" ? collegeIcon : schoolIcon}
          riseOnHover
        >
          <Popup
            closeButton={false}
            maxWidth={270}
            autoPanPaddingTopLeft={[10, 64]}
            autoPanPaddingBottomRight={[10, 10]}
            className="achariya-popup"
          >
            <span className="block w-[230px]">
              <span className="block font-bold text-[14px] leading-snug text-white">{campus.name}</span>
              <span className="mt-1.5 block h-[2px] w-8 rounded-full bg-[#d4a437]" />
              <span className="mt-1.5 block text-[11px] font-semibold text-[#f0cf7a]">
                {[campus.type === "college" ? "College" : "School", campus.board, campus.classes].filter(Boolean).join(" • ")}
              </span>
              <span className="mt-2 flex gap-1.5 text-[11.5px] leading-snug text-white/85">
                <MapPin size={13} className="mt-px shrink-0 text-[#f0cf7a]" /> {campus.fullAddress}
              </span>
              <span className="mt-1.5 flex gap-1.5 text-[11.5px]">
                <Phone size={13} className="mt-px shrink-0 text-[#f0cf7a]" />
                <span className="flex flex-wrap gap-x-2 gap-y-0.5">
                  {campus.phones.map((n) => (
                    <a key={n} href={`tel:${n.startsWith("0") ? n : `+91${n}`}`}>{n}</a>
                  ))}
                </span>
              </span>
              <span className="mt-1.5 flex gap-1.5 text-[11.5px]">
                <Mail size={13} className="mt-px shrink-0 text-[#f0cf7a]" />
                <a href={`mailto:${campus.emails[0]}`} className="break-all">{campus.emails[0]}</a>
              </span>
            </span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>

    {/* Legend */}
    <div className="pointer-events-none absolute top-3 right-3 z-[1000] flex items-center gap-3 rounded-full bg-white/95 ring-1 ring-[#e6cf9a] px-3.5 py-1.5 text-xs font-bold text-[#14183a] shadow-lg">
      <span className="flex items-center gap-1.5">
        <Image src={schoolPin} alt="" width={15} height={20} /> Schools
      </span>
      <span className="h-4 w-px bg-[#e6cf9a]" />
      <span className="flex items-center gap-1.5">
        <Image src={collegePin} alt="" width={15} height={20} /> Colleges
      </span>
    </div>
    </div>
  );
}
