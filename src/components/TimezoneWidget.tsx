import React, { useEffect, useState } from "react";

const CITIES = [
  { name: "Tokyo",     tz: "Asia/Tokyo",      flag: "🇯🇵" },
  { name: "Berlin",    tz: "Europe/Berlin",    flag: "🇩🇪" },
  { name: "Amsterdam", tz: "Europe/Amsterdam", flag: "🇳🇱" },
  { name: "Stockholm", tz: "Europe/Stockholm", flag: "🇸🇪" },
  { name: "Zurich",    tz: "Europe/Zurich",    flag: "🇨🇭" },
];

const fmt = (tz: string) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz,
  }).format(new Date());

const TimezoneWidget: React.FC = () => {
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  const istTime     = fmt("Asia/Kolkata");
  const visitorTime = fmt(Intl.DateTimeFormat().resolvedOptions().timeZone);

  return (
    <div className="glass-card rounded-2xl px-5 py-4 flex flex-col gap-3 w-[17rem] max-w-[calc(100vw-3rem)] mb-2">
      {/* Header row */}
      <p className="text-[1.1rem] uppercase tracking-[0.18em] text-[--lightblue] font-semibold">
        Live Clocks
      </p>

      {/* My time + visitor time */}
      <div className="flex flex-col gap-1 border-b border-[--glass-border] pb-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-[1.3rem] text-[--icewhite]">
            <span>🇮🇳</span> <span className="opacity-60 text-[1.1rem]">My time</span>
          </span>
          <span className="tabular-nums text-[1.4rem] text-[--accent] font-semibold">{istTime}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-[1.3rem] text-[--icewhite]">
            <span>🌍</span> <span className="opacity-60 text-[1.1rem]">Your time</span>
          </span>
          <span className="tabular-nums text-[1.4rem] text-[--white] font-semibold">{visitorTime}</span>
        </div>
      </div>

      {/* Target cities */}
      <div className="flex flex-col gap-1">
        {CITIES.map((c) => (
          <div key={c.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[1.2rem] text-[--icewhite] opacity-70">
              <span>{c.flag}</span>
              <span>{c.name}</span>
            </span>
            <span className="tabular-nums text-[1.2rem] text-[--icewhite] opacity-70">{fmt(c.tz)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimezoneWidget;
