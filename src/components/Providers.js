"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);
const ThemeCtx = createContext({ theme: "dark", toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export function Providers({ children }) {
  const [toasts, setToasts] = useState([]);
  const [theme, setTheme] = useState("dark"); // Dark Vibes is the default
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("theme", next);
      return next;
    });
  }, []);
  const toast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);
  return (
    <ToastCtx.Provider value={toast}>
      <ThemeCtx.Provider value={{ theme, toggleTheme }}>
        {children}
        <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
          {toasts.map((t) => (
            <div key={t.id} className={`max-w-sm rounded-xl px-4 py-3 text-sm font-medium shadow-xl ${t.type === "error" ? "bg-red-700 text-white" : "bg-emerald-700 text-white"}`}>{t.message}</div>
          ))}
        </div>
      </ThemeCtx.Provider>
    </ToastCtx.Provider>
  );
}
