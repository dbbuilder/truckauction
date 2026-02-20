import { atom } from "jotai";
import { User } from "./types";
import { users } from "./mock-data";

// Auth state
export const currentUserAtom = atom<User | null>(null);
export const isAuthenticatedAtom = atom((get) => get(currentUserAtom) !== null);

// Demo login helper
export const demoUserAtom = atom(null, (_get, set, role: "buyer" | "admin") => {
  const user = role === "admin" ? users[0] : users[4]; // Admin or John Martinez
  set(currentUserAtom, user);
});

// UI state
export const sidebarOpenAtom = atom(true);
export const mobileSidebarOpenAtom = atom(false);

// Watchlist
export const watchlistAtom = atom<string[]>(["a1", "a3", "a7"]);
