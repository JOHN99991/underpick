"use client";

import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import {
  DEFAULT_STOREFRONT_BY_LOCALE,
  STOREFRONTS,
  type Locale,
  type StorefrontCode,
  type StorefrontConfig,
} from "@/config/affiliates";

interface StorefrontContextValue {
  storefront: StorefrontConfig;
  storefrontCode: StorefrontCode;
  setStorefrontCode: (code: StorefrontCode) => void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

const STORAGE_KEY = "underpick_storefront";
const CHANGE_EVENT = "underpick-storefront-change";

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function StorefrontProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const defaultCode = DEFAULT_STOREFRONT_BY_LOCALE[locale];

  const getSnapshot = useCallback((): StorefrontCode => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as StorefrontCode | null;
      if (saved && STOREFRONTS[saved]) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return defaultCode;
  }, [defaultCode]);

  const getServerSnapshot = useCallback((): StorefrontCode => defaultCode, [defaultCode]);

  const storefrontCode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setStorefrontCode = useCallback((code: StorefrontCode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  return (
    <StorefrontContext.Provider
      value={{
        storefront: STOREFRONTS[storefrontCode],
        storefrontCode,
        setStorefrontCode,
      }}
    >
      {children}
    </StorefrontContext.Provider>
  );
}

export function useStorefront(): StorefrontContextValue {
  const ctx = useContext(StorefrontContext);
  if (!ctx) {
    return {
      storefront: STOREFRONTS.FR,
      storefrontCode: "FR",
      setStorefrontCode: () => {},
    };
  }
  return ctx;
}
