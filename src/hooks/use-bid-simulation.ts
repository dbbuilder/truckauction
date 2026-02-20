"use client";

import { useState, useEffect, useCallback } from "react";
import type { Bid } from "@/lib/types";

const names = [
  "John M.",
  "Sarah C.",
  "Bob W.",
  "Lisa T.",
  "David P.",
  "Maria R.",
  "James W.",
  "Amy F.",
];

export function useBidSimulation(
  initialBid: number,
  auctionId: string,
  enabled: boolean
) {
  const [currentBid, setCurrentBid] = useState(initialBid);
  const [liveBids, setLiveBids] = useState<Bid[]>([]);
  const [bidCount, setBidCount] = useState(0);

  const addBid = useCallback(
    (amount: number, userName: string, isUser = false) => {
      const newBid: Bid = {
        id: `live-${Date.now()}`,
        auctionId,
        userId: isUser ? "u5" : `sim-${Date.now()}`,
        userName,
        amount,
        timestamp: new Date().toISOString(),
        isAutoBid: false,
      };
      setLiveBids((prev) => [newBid, ...prev].slice(0, 50));
      setCurrentBid(amount);
      setBidCount((c) => c + 1);
    },
    [auctionId]
  );

  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 3 + 1) * 250;
      const name = names[Math.floor(Math.random() * names.length)];
      setCurrentBid((prev) => {
        const newAmount = prev + increment;
        addBid(newAmount, name);
        return newAmount;
      });
    }, 4000 + Math.random() * 6000);

    return () => clearInterval(interval);
  }, [enabled, addBid]);

  return { currentBid, liveBids, bidCount, addBid };
}
