import React, { createContext, useContext, useState, useEffect } from "react";

type Country = "UZB" | "KAZ" | "GEO" | "UKR" | "CHN";

interface CountryContextType {
  country: Country;
  setCountry: (c: Country) => void;
}

const CountryContext = createContext<CountryContextType | undefined>(undefined);

export const CountryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [country, setCountry] = useState<Country>(() => {
    return (localStorage.getItem("selectedCountry") as Country) || "UZB";
  });

  useEffect(() => {
    localStorage.setItem("selectedCountry", country);
  }, [country]);

  return (
    <CountryContext.Provider value={{ country, setCountry }}>
      {children}
    </CountryContext.Provider>
  );
};

export const useCountry = () => {
  const context = useContext(CountryContext);
  if (!context) throw new Error("useCountry must be used within a CountryProvider");
  return context;
};

const currencyMap: Record<string, string> = {
  UZB: "so'm",
  KAZ: "₸",
  GEO: "₾",
  UKR: "₴",
  CHN: "¥",
};

export function useCurrencySymbol(country: string) {
  return currencyMap[country] || "";
}
