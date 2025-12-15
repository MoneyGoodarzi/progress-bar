import { useMemo, useState } from "react";

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function toPercentInt(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return clamp(Math.round(n), 0, 100);
}

export default function App() {
  const [raw, setRaw] = useState("50");

  const percent = useMemo(() => {
    if (raw.trim() === "") return 0;
    return toPercentInt(raw);
  }, [raw]);

  const onChange = (e) => {
    const next = e.target.value;
    if (next === "") return setRaw("");
    setRaw(String(toPercentInt(next)));
  };

  const onBlur = () => {
    if (raw.trim() === "") setRaw("0");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-2xl flex flex-col items-center gap-5">
        <h1 className="text-5xl font-semibold tracking-tight">Progress bar</h1>

        {/* Progress bar */}
        <div className="w-[520px] max-w-[90vw]">
          <div className="h-10 w-full rounded-full bg-gray-300 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-400 to-pink-500 transition-[width] duration-300 ease-out flex items-center justify-center"
              style={{ width: `${percent}%` }}
            >
              <span className="text-white font-semibold text-lg">
                {percent}%
              </span>
            </div>
          </div>
        </div>

        {/* Input row */}
        <div className="flex items-center gap-4">
          <span className="text-2xl text-gray-600 font-medium">
            Input Percentage:
          </span>

          <input
            type="number"
            min={0}
            max={100}
            step={1}
            value={raw}
            onChange={onChange}
            onBlur={onBlur}
            className="w-28 text-center text-xl border-2 border-gray-700 rounded-full px-4 py-2 outline-none"
          />
        </div>
      </div>
    </div>
  );
}
