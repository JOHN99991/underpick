"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import { PRODUCTS, type Product } from "@/data/catalog";

interface GiftBoxContextValue {
  slugs: string[];
  items: Product[];
  targetBudget: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  setTargetBudget: (amount: number) => void;
  toggleItem: (slug: string) => void;
  removeItem: (slug: string) => void;
  clearBox: () => void;
  hasItem: (slug: string) => boolean;
}

const GiftBoxContext = createContext<GiftBoxContextValue | null>(null);

const BOX_STORAGE_KEY = "underpick_giftbox_slugs";
const BOX_EVENT = "underpick-giftbox-change";

let cachedRaw: string | null = null;
let cachedParsed: string[] = [];

function subscribeBox(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(BOX_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BOX_EVENT, callback);
  };
}

function getBoxSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(BOX_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = [];
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
    return cachedParsed;
  } catch {
    return [];
  }
}

const EMPTY_SLUGS: string[] = [];
function getServerBoxSnapshot(): string[] {
  return EMPTY_SLUGS;
}

export function GiftBoxProvider({ children }: { children: React.ReactNode }) {
  const slugs = useSyncExternalStore(subscribeBox, getBoxSnapshot, getServerBoxSnapshot);
  const [isOpen, setIsOpen] = useState(false);
  const [targetBudget, setTargetBudget] = useState(50);

  const writeSlugs = useCallback((next: string[]) => {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(BOX_STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedParsed = next;
      window.dispatchEvent(new Event(BOX_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleItem = useCallback(
    (slug: string) => {
      const current = getBoxSnapshot();
      if (current.includes(slug)) {
        writeSlugs(current.filter((s) => s !== slug));
      } else {
        writeSlugs([...current, slug]);
        setIsOpen(true);
      }
    },
    [writeSlugs]
  );

  const removeItem = useCallback(
    (slug: string) => {
      const current = getBoxSnapshot();
      writeSlugs(current.filter((s) => s !== slug));
    },
    [writeSlugs]
  );

  const clearBox = useCallback(() => {
    writeSlugs([]);
  }, [writeSlugs]);

  const items = slugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  const hasItem = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  return (
    <GiftBoxContext.Provider
      value={{
        slugs,
        items,
        targetBudget,
        isOpen,
        setIsOpen,
        setTargetBudget,
        toggleItem,
        removeItem,
        clearBox,
        hasItem,
      }}
    >
      {children}
    </GiftBoxContext.Provider>
  );
}

export function useGiftBox(): GiftBoxContextValue {
  const ctx = useContext(GiftBoxContext);
  if (!ctx) {
    return {
      slugs: [],
      items: [],
      targetBudget: 50,
      isOpen: false,
      setIsOpen: () => {},
      setTargetBudget: () => {},
      toggleItem: () => {},
      removeItem: () => {},
      clearBox: () => {},
      hasItem: () => false,
    };
  }
  return ctx;
}
