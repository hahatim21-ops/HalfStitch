"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/content/products";
import { getProduct } from "@/content/products";
import { safeSession } from "@/lib/utils";

interface StudioCtx {
  /** product ids added to the quote from the rail / showroom */
  quote: string[];
  addToQuote: (id: string) => void;
  removeFromQuote: (id: string) => void;
  /** the garment currently lifted into the detail modal */
  openProduct: Product | null;
  setOpenProduct: (p: Product | null) => void;
}

const Ctx = createContext<StudioCtx | null>(null);
const KEY = "hs-quote";

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [quote, setQuote] = useState<string[]>([]);
  const [openProduct, setOpenProduct] = useState<Product | null>(null);

  useEffect(() => {
    const raw = safeSession(KEY);
    if (!raw) return;
    try {
      const ids = (JSON.parse(raw) as string[]).filter((id) => getProduct(id));
      setQuote(ids);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    safeSession(KEY, JSON.stringify(quote));
  }, [quote]);

  const addToQuote = useCallback((id: string) => setQuote((q) => (q.includes(id) ? q : [...q, id])), []);
  const removeFromQuote = useCallback((id: string) => setQuote((q) => q.filter((x) => x !== id)), []);

  const value = useMemo(
    () => ({ quote, addToQuote, removeFromQuote, openProduct, setOpenProduct }),
    [quote, addToQuote, removeFromQuote, openProduct],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStudio() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStudio must be used inside StudioProvider");
  return c;
}
