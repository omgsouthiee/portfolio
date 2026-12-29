import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { data } from "./data";

const STORAGE_KEY = "osagie-config";
const ConfigContext = createContext(null);

export function readLocalConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { ...data.config, ...saved, socials: { ...data.config.socials, ...(saved.socials || {}) } };
  } catch {
    return data.config;
  }
}

export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(readLocalConfig);

  useEffect(() => {
    const sync = () => setConfig(readLocalConfig());
    window.addEventListener("storage", sync);
    window.addEventListener("portfolio-config-updated", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("portfolio-config-updated", sync);
    };
  }, []);

  const value = useMemo(() => ({
    config,
    updateConfig: (next) => {
      setConfig(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event("portfolio-config-updated"));
      } catch { /* local saving is optional */ }
    },
  }), [config]);

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
}

export function usePortfolioConfig() {
  const value = useContext(ConfigContext);
  if (!value) throw new Error("usePortfolioConfig must be used inside ConfigProvider");
  return value;
}
