import { useState, useMemo, useEffect, useRef } from "react";
import {
  MapPin, Gauge, Fuel, Settings2, Users, ShieldCheck, FileText,
  BadgeCheck, Tag, X, Phone, CalendarDays, CheckCircle2, GitCompare,
  Trash2, ChevronRight, Car, SlidersHorizontal, ChevronDown, RotateCcw,
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const CARS = [
  {
    id: 1, name: "Suzuki Ciaz", image: "/media/ciaz.png", price: 14900, year: 2019,
    mileage: 68000, fuel: "Gasoline", transmission: "Automatic", color: "Pearl White",
    engine: "1.4L VVT", seats: 5, condition: "Excellent", province: "Ontario", city: "Toronto",
    owners: 1, vin: "JS3RF9A59K6100234", safetyInspected: true, carfaxAvailable: true,
    badge: "Clean Title", tagline: "Low KM · Accident Free · 1 Owner",
    description: "Clean title, safety-certified Suzuki Ciaz with a full service history. No accidents, original paint, rust-free body. Recently passed Ontario safety inspection. Carfax report available on request. An excellent fuel-efficient daily driver in outstanding condition.",
    features: ["Heated Seats","Backup Camera","Bluetooth Connectivity","Alloy Wheels","Keyless Entry","Climate Control"],
  },
  {
    id: 2, name: "Honda Civic", image: "/media/civic.jpg", price: 27500, year: 2022,
    mileage: 21000, fuel: "Gasoline", transmission: "CVT", color: "Sonic Grey Pearl",
    engine: "1.5L Turbo VTEC", seats: 5, condition: "Like New", province: "British Columbia", city: "Vancouver",
    owners: 1, vin: "2HGFE2F54NH502891", safetyInspected: true, carfaxAvailable: true,
    badge: "Under Warranty", tagline: "Warranty Valid · Dealer Maintained · No Claims",
    description: "One-owner Honda Civic 11th Generation still under manufacturer's powertrain warranty. Dealer-maintained with full records, no accidents, no insurance claims. Comes with a full set of winter tires. BC safety certified. Near-new quality at a pre-owned price.",
    features: ["Honda Sensing Suite","Panoramic Sunroof","Apple CarPlay / Android Auto","Lane Keep Assist","Adaptive Cruise Control","Full LED Headlights"],
  },
  {
    id: 3, name: "Hyundai Creta", image: "/media/creata.png", price: 26900, year: 2023,
    mileage: 18500, fuel: "Gasoline", transmission: "Automatic", color: "Typhoon Silver",
    engine: "1.5L MPi GDI", seats: 5, condition: "Like New", province: "Quebec", city: "Montreal",
    owners: 1, vin: "KMHEC41BP6U123456", safetyInspected: true, carfaxAvailable: true,
    badge: "Low Mileage", tagline: "2023 SUV · 1 Owner · Like New Condition",
    description: "Nearly new 2023 Hyundai Creta SUV with only 18,500 km — barely driven. Single owner, no accidents, full Hyundai dealer service history. Quebec safety certified and ready to go. A rare opportunity to get a near-new compact SUV at a pre-owned price.",
    features: ['10.25" Touchscreen Display',"Wireless Apple CarPlay","Blind Spot Collision Warning","Rear Cross-Traffic Alert","Heated Front Seats","Smart Cruise Control"],
  },
];

const CONDITION_STYLE = {
  "Like New": { pill: "bg-emerald-50 text-emerald-700 ring-emerald-200", dot: "bg-emerald-500" },
  Excellent:  { pill: "bg-blue-50 text-blue-700 ring-blue-200",          dot: "bg-blue-500"   },
  "Very Good":{ pill: "bg-amber-50 text-amber-700 ring-amber-200",       dot: "bg-amber-500"  },
};

const fmtCAD = (n) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(n);

const DEFAULT_FILTERS = { fuel: "All", condition: "All", transmission: "All", maxPrice: "All" };

const PRICE_RANGES = [
  { label: "Any Price",     value: "All"   },
  { label: "Under $15,000", value: "15000" },
  { label: "Under $20,000", value: "20000" },
  { label: "Under $25,000", value: "25000" },
  { label: "Under $30,000", value: "30000" },
];

// ─── SCROLL REVEAL HOOK (no IntersectionObserver) ────────────────────────────
function useScrollReveal(threshold = 0.92) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const rect = el.getBoundingClientRect();
      const winH = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < winH * threshold) {
        setVisible(true);
        window.removeEventListener("scroll", check);
      }
    };

    // Check immediately on mount — handles refresh / already in view
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [threshold]);

  return [ref, visible];
}

// ─── FILTER BAR ───────────────────────────────────────────────────────────────
function FilterBar({ filters, onChange, totalShowing, totalAll }) {
  const fuels         = ["All", ...new Set(CARS.map((c) => c.fuel))];
  const conditions    = ["All", ...new Set(CARS.map((c) => c.condition))];
  const transmissions = ["All", ...new Set(CARS.map((c) => c.transmission))];
  const isActive      = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  const [ref, visible] = useScrollReveal();

  const pill = (value, current, field, label) => {
    const active = current === value;
    return (
      <button
        key={value}
        onClick={() => onChange({ ...filters, [field]: value })}
        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 whitespace-nowrap transform hover:scale-105 ${
          active
            ? "bg-blue-600 border-blue-600 text-white shadow-sm"
            : "bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
        }`}
      >
        {label || value}
      </button>
    );
  };

  return (
    <div ref={ref} style={{ backgroundColor: "#ebeeed" }}>
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <SlidersHorizontal size={15} className="text-blue-500" />
            Filter Vehicles
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">
              Showing <span className="font-bold text-slate-700">{totalShowing}</span> of {totalAll} vehicles
            </span>
            {isActive && (
              <button
                onClick={() => onChange(DEFAULT_FILTERS)}
                className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700 transition-all duration-300 transform hover:scale-105"
              >
                <RotateCcw size={12} /> Clear Filters
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { label: "Fuel",   Icon: Fuel,       field: "fuel",         items: fuels         },
            { label: "Cond.",  Icon: BadgeCheck,  field: "condition",    items: conditions    },
            { label: "Trans.", Icon: Settings2,   field: "transmission", items: transmissions },
          ].map(({ label, Icon, field, items }, i) => (
            <div
              key={field}
              className="flex flex-wrap items-center gap-2"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.5s ease ${0.1 + i * 0.08}s, transform 0.5s ease ${0.1 + i * 0.08}s`,
              }}
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider w-24 shrink-0">
                <Icon size={13} /> {label}
              </span>
              <div className="flex flex-wrap gap-2">
                {items.map((v) => pill(v, filters[field], field))}
              </div>
            </div>
          ))}

          {/* Price row */}
          <div
            className="flex flex-wrap items-center gap-2"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.5s ease 0.34s, transform 0.5s ease 0.34s",
            }}
          >
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider w-24 shrink-0">
              <Tag size={13} /> Price
            </span>
            <div className="flex flex-wrap gap-2">
              {PRICE_RANGES.map(({ label, value }) => pill(value, filters.maxPrice, "maxPrice", label))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── VEHICLE CARD ─────────────────────────────────────────────────────────────
function VehicleCard({ car, onDetail, onToggleCompare, inCompare, compareMaxed, index }) {
  const cond = CONDITION_STYLE[car.condition] ?? { pill: "bg-gray-100 text-gray-600 ring-gray-200", dot: "bg-gray-400" };
  const [ref, visible] = useScrollReveal(0.95);

  return (
    <article
      ref={ref}
      className={`group relative bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-500 hover:shadow-xl hover:-translate-y-1
        border ${inCompare ? "border-blue-400 shadow-blue-100 shadow-xl" : "border-slate-200 shadow-md"}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(28px) scale(0.97)",
        transition: `opacity 0.55s ease ${index * 0.1}s, transform 0.55s cubic-bezier(.22,.68,0,1.05) ${index * 0.1}s`,
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-100" style={{ height: 210 }}>
        <img
          src={car.image}
          alt={`${car.year} ${car.name}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => { e.currentTarget.src = `https://placehold.co/640x380/f1f5f9/3b82f6?text=${encodeURIComponent(car.name)}`; }}
        />
        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-blue-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm border border-blue-100 flex items-center gap-1.5">
          <Tag size={11} />{car.badge}
        </span>
        {car.carfaxAvailable && (
          <span className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <CheckCircle2 size={11} />CARFAX
          </span>
        )}
        <span className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
          <MapPin size={11} />{car.city}, {car.province}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <h2 className="text-[1.05rem] font-bold text-slate-900 leading-snug">{car.year} {car.name}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{car.tagline}</p>
          </div>
          <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ring-1 flex items-center gap-1 ${cond.pill}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cond.dot}`} />{car.condition}
          </span>
        </div>

        <div className="mt-4 mb-5 px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 transition-all duration-300 hover:shadow-md hover:border-blue-200">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-0.5">Asking Price</p>
          <p className="text-2xl font-black text-slate-900 tracking-tight">{fmtCAD(car.price)}</p>
          <p className="text-[10px] text-slate-400 mt-0.5">+ applicable taxes &amp; fees</p>
        </div>

        <div className="mt-auto flex gap-2">
          <button
            onClick={() => onDetail(car)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            View Details <ChevronRight size={15} />
          </button>
          <button
            onClick={() => onToggleCompare(car)}
            disabled={!inCompare && compareMaxed}
            className={`px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-1 ${
              inCompare
                ? "bg-blue-50 border-blue-400 text-blue-600"
                : compareMaxed
                ? "border-slate-200 text-slate-300 cursor-not-allowed"
                : "border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50"
            }`}
          >
            <GitCompare size={15} className={inCompare ? "rotate-12" : ""} />
            {inCompare ? "Added" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
}

// ─── DETAIL MODAL ─────────────────────────────────────────────────────────────
function DetailModal({ car, onClose, onToggleCompare, inCompare }) {
  const cond = CONDITION_STYLE[car.condition] ?? { pill: "bg-gray-100 text-gray-600 ring-gray-200", dot: "bg-gray-400" };
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "unset"; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(15,23,42,0.55)", backdropFilter: "blur(8px)", animation: "fadeIn 0.3s ease both" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col"
        style={{ maxHeight: "92vh", animation: "modalSlideUp 0.4s cubic-bezier(.23,1,.32,1) both" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex-shrink-0 rounded-t-2xl overflow-hidden" style={{ height: 250 }}>
          <img src={car.image} alt={`${car.year} ${car.name}`} className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = `https://placehold.co/800x420/f1f5f9/3b82f6?text=${encodeURIComponent(car.name)}`; }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)" }} />
          <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full shadow flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-all duration-300 transform hover:scale-110 hover:rotate-90">
            <X size={18} />
          </button>
          {car.carfaxAvailable && (
            <span className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 size={12} /> CARFAX Available
            </span>
          )}
          <div className="absolute bottom-4 left-5">
            <p className="text-white text-2xl font-black drop-shadow">{car.year} {car.name}</p>
            <p className="text-white/75 text-sm flex items-center gap-1 mt-0.5"><MapPin size={13} /> {car.city}, {car.province}</p>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400">Asking Price</p>
              <p className="text-3xl font-black text-slate-900">{fmtCAD(car.price)}</p>
              <p className="text-xs text-slate-400 mt-0.5">+ applicable taxes &amp; fees · {car.province}</p>
            </div>
            <div className="flex flex-col gap-2 items-start sm:items-end">
              <span className={`text-sm font-semibold px-3 py-1.5 rounded-full ring-1 flex items-center gap-1.5 ${cond.pill}`}>
                <span className={`w-2 h-2 rounded-full ${cond.dot}`} /> {car.condition}
              </span>
              <span className="text-xs bg-white border border-slate-200 text-slate-600 px-3 py-1 rounded-full flex items-center gap-1">
                <Tag size={11} /> {car.badge}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-0.5">VIN</p>
              <p className="text-sm font-mono font-semibold text-slate-700">{car.vin}</p>
            </div>
            {car.safetyInspected && (
              <span className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full font-semibold self-start sm:self-auto">
                <ShieldCheck size={13} /> Safety Inspected
              </span>
            )}
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-3 font-semibold">Specifications</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: "Year",         value: car.year,                                       Icon: CalendarDays },
                { label: "Engine",       value: car.engine,                                     Icon: Settings2    },
                { label: "Fuel Type",    value: car.fuel,                                       Icon: Fuel         },
                { label: "Transmission", value: car.transmission,                               Icon: Settings2    },
                { label: "Mileage",      value: `${car.mileage.toLocaleString()} km`,           Icon: Gauge        },
                { label: "Colour",       value: car.color,                                      Icon: Car          },
                { label: "Seats",        value: `${car.seats} Passengers`,                      Icon: Users        },
                { label: "Owners",       value: `${car.owners} Owner${car.owners > 1 ? "s" : ""}`, Icon: Users    },
                { label: "Province",     value: car.province,                                   Icon: MapPin       },
              ].map(({ label, value, Icon }) => (
                <div key={label} className="p-3 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md hover:border-blue-200 transition-all duration-300">
                  <p className="text-[10px] text-slate-400 flex items-center gap-1 mb-1"><Icon size={11} />{label}</p>
                  <p className="text-sm font-semibold text-slate-800">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-semibold">About This Vehicle</p>
            <p className="text-sm text-slate-600 leading-relaxed">{car.description}</p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-3 font-semibold">Features &amp; Equipment</p>
            <div className="flex flex-wrap gap-2">
              {car.features.map((f) => (
                <span key={f} className="flex items-center gap-1.5 text-sm text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg font-medium hover:scale-105 hover:bg-blue-100 transition-all duration-300">
                  <CheckCircle2 size={13} /> {f}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm">
              <Phone size={15} /> Contact Seller
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm">
              <CalendarDays size={15} /> Book Test Drive
            </button>
            <button
              onClick={() => onToggleCompare(car)}
              className={`sm:w-auto px-5 py-3 rounded-xl border font-bold text-sm transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-1.5 ${
                inCompare ? "bg-blue-50 border-blue-400 text-blue-600" : "border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              <GitCompare size={15} />{inCompare ? "In Compare" : "Compare"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── COMPARE MODAL ────────────────────────────────────────────────────────────
function CompareModal({ list, onClose, onRemove }) {
  const ROWS = [
    { label: "Price",        key: "price",          fmt: fmtCAD                                        },
    { label: "Year",         key: "year"                                                                },
    { label: "Condition",    key: "condition"                                                           },
    { label: "Mileage",      key: "mileage",         fmt: (v) => `${v.toLocaleString()} km`            },
    { label: "Engine",       key: "engine"                                                              },
    { label: "Fuel Type",    key: "fuel"                                                                },
    { label: "Transmission", key: "transmission"                                                        },
    { label: "Colour",       key: "color"                                                               },
    { label: "Seats",        key: "seats",           fmt: (v) => `${v} Passengers`                     },
    { label: "Owners",       key: "owners",          fmt: (v) => `${v} Owner${v > 1 ? "s" : ""}`       },
    { label: "Province",     key: "province"                                                            },
    { label: "Safety Cert.", key: "safetyInspected", fmt: (v) => v ? "Yes" : "No",  highlight: true    },
    { label: "CARFAX",       key: "carfaxAvailable", fmt: (v) => v ? "Available" : "No", highlight: true },
  ];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "unset"; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(15,23,42,0.55)", backdropFilter: "blur(8px)", animation: "fadeIn 0.3s ease both" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full shadow-2xl flex flex-col"
        style={{ maxWidth: 980, maxHeight: "92vh", animation: "modalSlideUp 0.4s cubic-bezier(.23,1,.32,1) both" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-100 flex-shrink-0">
          <div>
            <h2 className="text-xl font-black text-slate-900">Side-by-Side Comparison</h2>
            <p className="text-sm text-slate-400">{list.length} vehicles selected</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-all duration-300 transform hover:scale-110 hover:rotate-90">
            <X size={18} />
          </button>
        </div>

        <div className="overflow-auto flex-1 p-6">
          <table className="w-full border-collapse" style={{ minWidth: 600 }}>
            <thead>
              <tr>
                <th className="text-left text-[10px] uppercase tracking-widest text-slate-400 pb-5 pr-8 font-semibold w-36">Specification</th>
                {list.map((car) => (
                  <th key={car.id} className="pb-5 px-4 align-top">
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                      <img src={car.image} alt={car.name} className="w-full object-cover hover:scale-105 transition-transform duration-700" style={{ height: 130 }}
                        onError={(e) => { e.currentTarget.src = `https://placehold.co/320x180/f1f5f9/3b82f6?text=${encodeURIComponent(car.name)}`; }} />
                      <div className="p-3 text-left">
                        <p className="font-bold text-slate-900 text-sm">{car.year} {car.name}</p>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><MapPin size={11} /> {car.city}, {car.province}</p>
                        <button onClick={() => onRemove(car)} className="mt-2 text-xs text-red-400 hover:text-red-600 font-medium transition-all duration-300 transform hover:scale-105 flex items-center gap-1">
                          <Trash2 size={11} /> Remove
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, ri) => (
                <tr key={row.label} className={ri % 2 === 0 ? "bg-slate-50/60" : ""}>
                  <td className="py-3 pr-8 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap border-t border-slate-100">{row.label}</td>
                  {list.map((car) => {
                    const raw = car[row.key];
                    const val = row.fmt ? row.fmt(raw) : raw;
                    const isPositive = row.highlight && raw === true;
                    return (
                      <td key={car.id} className={`py-3 px-4 text-sm font-semibold text-center border-t border-slate-100 ${isPositive ? "text-green-600" : "text-slate-800"}`}>
                        {isPositive ? <span className="flex items-center justify-center gap-1"><CheckCircle2 size={13} /> {val}</span> : val}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr>
                <td className="py-4 pr-8 text-xs font-semibold text-slate-500 uppercase tracking-wide align-top border-t border-slate-100">Features</td>
                {list.map((car) => (
                  <td key={car.id} className="py-4 px-4 align-top border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {car.features.map((f) => (
                        <span key={f} className="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-md font-medium hover:scale-105 hover:bg-blue-100 transition-all duration-300">{f}</span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function CarInventory() {
  const [compareList, setCompareList] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [detailCar,   setDetailCar]   = useState(null);
  const [filters,     setFilters]     = useState(DEFAULT_FILTERS);

  const [headerRef, headerVisible] = useScrollReveal();

  const filteredCars = useMemo(() => {
    return CARS.filter((car) => {
      if (filters.fuel         !== "All" && car.fuel         !== filters.fuel)            return false;
      if (filters.condition    !== "All" && car.condition    !== filters.condition)        return false;
      if (filters.transmission !== "All" && car.transmission !== filters.transmission)    return false;
      if (filters.maxPrice     !== "All" && car.price        >= Number(filters.maxPrice)) return false;
      return true;
    });
  }, [filters]);

  const toggleCompare = (car) =>
    setCompareList((prev) =>
      prev.find((c) => c.id === car.id)
        ? prev.filter((c) => c.id !== car.id)
        : prev.length < 3 ? [...prev, car] : prev
    );

  const isInCompare = (id) => compareList.some((c) => c.id === id);

  return (
    <div style={{ backgroundColor: "#ebeeed", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes modalSlideUp {
          from { opacity:0; transform:translateY(30px) scale(0.95); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }
      `}</style>

      {/* ── SECTION HEADER ── */}
      <div ref={headerRef}>
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.65s ease 0.05s, transform 0.65s ease 0.05s",
          }}
        >
          <div>
            <span className="inline-block bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3">
              Certified Pre-Owned
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Available Inventory</h1>
            <p className="text-sm text-slate-400 mt-1">{CARS.length} vehicles · Verified, inspected &amp; ready to drive · Canada</p>
          </div>
          <div
            className="flex flex-wrap items-center gap-4 text-sm text-slate-500 pb-1"
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.65s ease 0.18s, transform 0.65s ease 0.18s",
            }}
          >
            <span className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-green-500" /> Safety Inspected</span>
            <span className="flex items-center gap-1.5"><FileText size={15} className="text-green-500" /> CARFAX Reports</span>
            <span className="flex items-center gap-1.5"><BadgeCheck size={15} className="text-green-500" /> Clean Titles</span>
          </div>
        </div>
      </div>

      {/* ── FILTER BAR ── */}
      <FilterBar filters={filters} onChange={setFilters} totalShowing={filteredCars.length} totalAll={CARS.length} />

      {/* ── GRID ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10" style={{ paddingBottom: compareList.length > 0 ? 96 : 56 }}>
        {filteredCars.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Car size={28} className="text-slate-400" />
            </div>
            <p className="text-lg font-bold text-slate-700 mb-1">No vehicles match your filters</p>
            <p className="text-sm text-slate-400 mb-5">Try adjusting or clearing your filters to see more results.</p>
            <button onClick={() => setFilters(DEFAULT_FILTERS)} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              <RotateCcw size={14} /> Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCars.map((car, index) => (
              <VehicleCard
                key={car.id} car={car} index={index}
                onDetail={setDetailCar} onToggleCompare={toggleCompare}
                inCompare={isInCompare(car.id)} compareMaxed={compareList.length >= 3}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── COMPARE BAR ── */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-2xl" style={{ animation: "fadeIn 0.3s ease both" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-x-auto">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
                <GitCompare size={13} /> Comparing ({compareList.length}/3):
              </span>
              {compareList.map((c) => (
                <span key={c.id} className="flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 rounded-lg px-3 py-1.5 text-sm font-semibold shrink-0">
                  {c.year} {c.name}
                  <button onClick={() => toggleCompare(c)} className="text-blue-400 hover:text-red-500 transition-all duration-300 transform hover:scale-110"><X size={13} /></button>
                </span>
              ))}
            </div>
            <button
              disabled={compareList.length < 2}
              onClick={() => setCompareOpen(true)}
              className={`shrink-0 flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 ${
                compareList.length >= 2 ? "bg-blue-600 hover:bg-blue-700 text-white shadow" : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              <GitCompare size={15} /> Compare Now
            </button>
          </div>
        </div>
      )}

      {detailCar  && <DetailModal  car={detailCar}  onClose={() => setDetailCar(null)}  onToggleCompare={toggleCompare} inCompare={isInCompare(detailCar.id)} />}
      {compareOpen && <CompareModal list={compareList} onClose={() => setCompareOpen(false)} onRemove={(car) => { toggleCompare(car); if (compareList.length <= 2) setCompareOpen(false); }} />}
    </div>
  );
}