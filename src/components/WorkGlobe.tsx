import React, { lazy, Suspense, useEffect, useRef, useState } from "react";

const Globe = lazy(() => import("react-globe.gl"));

const PINS = [
  { lat: 35.6762, lng: 139.6503, city: "Tokyo",      flag: "🇯🇵", companies: ["Sony", "Toyota", "SoftBank"], note: "Monozukuri — the art of making things with care. This is how I think about every pipeline I build." },
  { lat: 52.5200, lng: 13.4050,  city: "Berlin",     flag: "🇩🇪", companies: ["SAP", "Zalando", "N26"],     note: "Where deep engineering culture meets startup energy. Europe's most exciting tech city right now." },
  { lat: 52.3676, lng: 4.9041,   city: "Amsterdam",  flag: "🇳🇱", companies: ["ASML", "Booking", "TomTom"], note: "Flat hierarchies, direct communication, world-class infrastructure. Perfect fit for how I work." },
  { lat: 59.3293, lng: 18.0686,  city: "Stockholm",  flag: "🇸🇪", companies: ["Spotify", "Klarna", "Ericsson"], note: "Gave the world lagom and Spotify. Sustainable tech culture that doesn't burn people out." },
  { lat: 47.3769, lng: 8.5417,   city: "Zurich",     flag: "🇨🇭", companies: ["Google CH", "UBS", "ABB"],   note: "Precision meets innovation. Switzerland's engineering standards match how I build systems." },
  { lat: 59.9139, lng: 10.7522,  city: "Oslo",        flag: "🇳🇴", companies: ["Equinor", "Opera", "Kahoot"], note: "Long-term thinking backed by a sovereign wealth fund. Norway invests in quality, not shortcuts." },
  { lat: 55.6761, lng: 12.5683,  city: "Copenhagen", flag: "🇩🇰", companies: ["Maersk", "Novo Nordisk", "Lunar"], note: "Happiest country in the world for a reason. Design + tech + work-life balance at its best." },
  { lat: 53.3498, lng: -6.2603,  city: "Dublin",      flag: "🇮🇪", companies: ["Google", "Meta", "Stripe"], note: "European HQ of every major tech company. Direct access to the problems I want to solve." },
];

interface Pin {
  lat: number; lng: number; city: string; flag: string;
  companies: string[]; note: string;
}

const WorkGlobe: React.FC = () => {
  const globeRef = useRef<any>(null);
  const [selected, setSelected] = useState<Pin | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!globeRef.current || !ready) return;
    globeRef.current.pointOfView({ lat: 30, lng: 20, altitude: 2.2 }, 1000);
    const ctrl = globeRef.current.controls?.();
    if (ctrl) { ctrl.autoRotate = true; ctrl.autoRotateSpeed = 0.4; }
  }, [ready]);

  const handlePin = (d: object) => {
    const pin = d as Pin;
    setSelected(pin);
    globeRef.current?.pointOfView({ lat: pin.lat, lng: pin.lng - 20, altitude: 1.8 }, 800);
    const ctrl = globeRef.current?.controls?.();
    if (ctrl) ctrl.autoRotate = false;
  };

  return (
    <section className="relative py-24 flex flex-col items-center gap-12" id="globe">
      <div className="text-center">
        <p className="text-[--orange] text-[1.8rem] mb-4">
          <span className="text-[--orange]">&lt;</span>
          Where I Want to Work
          <span className="text-[--orange]">/&gt;</span>
        </p>
        <h2 className="text-[--white]">Cities on my radar</h2>
        <p className="text-[--grey] text-[1.6rem] mt-4">Click a pin to read why</p>
      </div>

      {/* Desktop globe */}
      <div className="max-lg:hidden w-full flex justify-center items-start gap-12">
        <Suspense fallback={<div className="w-[600px] h-[600px] flex items-center justify-center text-[--grey]">Loading globe…</div>}>
          <Globe
            ref={globeRef}
            width={600}
            height={600}
            backgroundColor="rgba(0,0,0,0)"
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
            pointsData={PINS}
            pointLat="lat"
            pointLng="lng"
            pointColor={() => "var(--accent)"}
            pointAltitude={0.06}
            pointRadius={0.6}
            pointLabel={(d: object) => (d as Pin).city}
            onPointClick={handlePin}
            onGlobeReady={() => setReady(true)}
            atmosphereColor="var(--primary)"
            atmosphereAltitude={0.18}
          />
        </Suspense>

        {/* Info panel */}
        <div className="w-[36rem] flex flex-col justify-center">
          {selected ? (
            <div className="glass-card rounded-3xl p-10 flex flex-col gap-6 animate-[fade-in_0.3s_ease]">
              <div className="flex items-center gap-4">
                <span className="text-[3.6rem]">{selected.flag}</span>
                <h3 className="text-[--white] text-[2.4rem]">{selected.city}</h3>
              </div>
              <p className="text-[--icewhite] text-[1.6rem] leading-relaxed">{selected.note}</p>
              <div>
                <p className="text-[--accent] text-[1.3rem] mb-2 uppercase tracking-wider">Top companies</p>
                <div className="flex flex-wrap gap-2">
                  {selected.companies.map((c) => (
                    <span key={c} className="text-[1.3rem] px-4 py-1 rounded-full border border-[--glass-border] text-[--icewhite]">{c}</span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => { setSelected(null); const ctrl = globeRef.current?.controls?.(); if (ctrl) ctrl.autoRotate = true; }}
                className="text-[--grey] text-[1.3rem] text-left hover:text-[--accent] transition-colors cursor-pointer"
              >
                ← Back to globe
              </button>
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-10 opacity-50">
              <p className="text-[--icewhite] text-[1.6rem]">Click any pin on the globe to see why this city is on my list.</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile: horizontal scrollable cards */}
      <div className="min-[1024px]:hidden w-full overflow-x-auto flex gap-6 px-6 pb-4 scrollbar-hide">
        {PINS.map((pin) => (
          <div key={pin.city} className="glass-card rounded-2xl p-8 flex-shrink-0 w-[30rem] max-sm:w-[28rem]">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[2.8rem]">{pin.flag}</span>
              <h3 className="text-[--white] text-[2rem]">{pin.city}</h3>
            </div>
            <p className="text-[--icewhite] text-[1.4rem] leading-relaxed mb-4">{pin.note}</p>
            <div className="flex flex-wrap gap-2">
              {pin.companies.map((c) => (
                <span key={c} className="text-[1.2rem] px-3 py-1 rounded-full border border-[--glass-border] text-[--icewhite]">{c}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkGlobe;
