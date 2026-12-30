"use client";
import { createContext, useContext, type ReactNode } from "react";

const HasArticles = createContext(false);

/** Tells menu and footer whether there is an article to show. */
export function RatgeberProvider({ hasArticles, children }: { hasArticles: boolean; children: ReactNode }) {
  return <HasArticles value={hasArticles}>{children}</HasArticles>;
}

export const useHasArticles = () => useContext(HasArticles);
