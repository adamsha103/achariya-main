"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import Image from "@/components/ui/SmartImage";
import { LocateFixed, Mail, MapPin, Phone } from "lucide-react";
import "leaflet/dist/leaflet.css";
import { allSchoolsData } from "@/data/allSchoolsData";

// Import SVGs as static assets from the src/assets/images folder
import schoolPin from "@/assets/images/school-pin.svg";
import collegePin from "@/assets/images/clg-pin.svg";

const CAMPUSES = allSchoolsData;

// ─── Map auto-fit component ───────────────────────────────────────────────────
const ALL_CAMPUSES = L.latLngBounds(CAMPUSES.map((c) => [c.lat, c.lng]));
// Room for the pins, the legend, the zoom buttons and two rows of location buttons
const FIT_OPTIONS: L.FitBoundsOptions = { paddingTopLeft: [50, 70], paddingBottomRight: [40, 100] };

function FitBounds() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(ALL_CAMPUSES, FIT_OPTIONS);
  }, [map]);
  return null;
}

// ─── Filters: campus type (legend) and region (buttons), which combine ─────────
type CampusType = "school" | "college" | null;
type Region = string | null;

// One button per district, in the order of the branch list
const REGIONS = Array.from(new Set(CAMPUSES.map((c) => c.district)));

const matches = (type: CampusType, region: Region) =>
  CAMPUSES.filter((c) => (!type || c.type === type) && (!region || c.district === region));

const CHIP = "pointer-events-auto shrink-0 inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2 py-1 sm:px-3 sm:py-1.5 text-[10.5px] sm:text-xs font-bold shadow-lg ring-1 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
const CHIP_ON = "bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] text-[#14183a] ring-[#c9962c]";
const CHIP_OFF = "bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] text-[#f0cf7a] ring-[#e3b64a] enabled:hover:-translate-y-0.5";

function MapFilters({
  type,
  region,
  onType,
  onRegion,
}: {
  type: CampusType;
  region: Region;
  onType: (t: CampusType) => void;
  onRegion: (r: Region) => void;
}) {
  const map = useMap();
  const panel = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  // Clicks on the buttons should not also act on the map underneath
  useEffect(() => {
    if (panel.current) L.DomEvent.disableClickPropagation(panel.current);
  }, []);

  // Frame whatever is now showing
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    map.closePopup();
    map.flyToBounds(L.latLngBounds(matches(type, region).map((c) => [c.lat, c.lng])), { ...FIT_OPTIONS, maxZoom: 13, duration: 0.8 });
  }, [map, type, region]);

  const legend = [
    { value: "school" as const, label: "Schools", icon: schoolPin },
    { value: "college" as const, label: "Colleges", icon: collegePin },
  ];

  return (
    <div ref={panel} className="absolute inset-0 z-[1000] pointer-events-none">
      {/* Legend: also the type filter */}
      <div className="absolute top-2.5 right-2 sm:top-3 sm:right-3 flex items-center gap-0.5 sm:gap-1 rounded-full bg-white/95 ring-1 ring-[#e6cf9a] p-0.5 sm:p-1 shadow-lg" role="group" aria-label="Filter by campus type">
        {legend.map((l) => {
          const on = type === l.value;
          return (
            <button
              key={l.value}
              type="button"
              aria-pressed={on}
              onClick={() => {
                const next = on ? null : l.value;
                onType(next);
                // A region with none of this type would leave an empty map
                if (next && region && matches(next, region).length === 0) onRegion(null);
              }}
              className={`pointer-events-auto inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2 py-1 sm:px-2.5 text-[10.5px] sm:text-xs font-bold transition-colors duration-200 cursor-pointer ${on ? CHIP_ON : "text-[#14183a] hover:bg-[#fdf4e1]"}`}
            >
              <Image src={l.icon} alt="" width={15} height={20} className="w-3 h-4 sm:w-[15px] sm:h-5" /> {l.label}
              {region && <span className="font-semibold opacity-70">{matches(l.value, region).length}</span>}
            </button>
          );
        })}
      </div>

      {/* All Campuses clears both filters */}
      {/* Wraps onto extra rows when there is not room for one line, so every button stays in view */}
      <div className="absolute bottom-6 left-2 right-2 sm:left-3 sm:right-3 flex flex-wrap max-sm:justify-center gap-1 sm:gap-1.5" role="group" aria-label="Filter by location">
        <button
          type="button"
          aria-pressed={!type && !region}
          onClick={() => {
            onType(null);
            onRegion(null);
            // Also reframes after the visitor has zoomed or dragged by hand
            map.closePopup();
            map.flyToBounds(ALL_CAMPUSES, { ...FIT_OPTIONS, duration: 0.8 });
          }}
          className={`${CHIP} ${!type && !region ? CHIP_ON : CHIP_OFF}`}
        >
          <LocateFixed className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> All Campuses
        </button>
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={region === r}
            disabled={matches(type, r).length === 0}
            onClick={() => onRegion(region === r ? null : r)}
            className={`${CHIP} ${region === r ? CHIP_ON : CHIP_OFF}`}
          >
            {r}
          </button>
        ))}
      </div>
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
        const pins = container.querySelectorAll<HTMLElement>(".achariya-pin");
        const step = Math.min(70, 1000 / Math.max(pins.length, 1));
        pins.forEach((pin, i) => pin.style.setProperty("--pin-delay", `${Math.round(i * step)}ms`));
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
  const [type, setType] = useState<CampusType>(null);
  const [region, setRegion] = useState<Region>(null);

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
      <MapFilters type={type} region={region} onType={setType} onRegion={setRegion} />

      {/* Campus pins */}
      {matches(type, region).map((campus) => (
        <Marker
          key={campus.schoolCode}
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
    </div>
  );
}
