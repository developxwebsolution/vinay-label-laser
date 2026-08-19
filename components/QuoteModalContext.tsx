"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type QuoteModalState = {
  isOpen: boolean;
  presetProduct?: string;
  open: (presetProduct?: string) => void;
  close: () => void;
};

const QuoteModalContext = createContext<QuoteModalState | null>(null);

export function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetProduct, setPresetProduct] = useState<string | undefined>(undefined);

  const open = useCallback((product?: string) => {
    setPresetProduct(product);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, presetProduct, open, close }),
    [isOpen, presetProduct, open, close]
  );

  return (
    <QuoteModalContext.Provider value={value}>{children}</QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error("useQuoteModal must be used within QuoteModalProvider");
  return ctx;
}
