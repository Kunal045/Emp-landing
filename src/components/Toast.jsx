import { useEffect } from "react";

export default function Toast({ type = "info", message, onClose, duration = 2800 }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  const color = type === "success" ? "bg-emerald-500 text-white"
    : type === "error" ? "bg-rose-500 text-white"
    : "bg-slate-800 text-white";

  return (
    <div className={`toast ${color}`}>
      <div className="flex items-center gap-2">
        <span className="text-sm">{message}</span>
        <button onClick={onClose} className="ml-2 opacity-80 hover:opacity-100">✕</button>
      </div>
    </div>
  );
}