"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Radio,
  Gavel,
  Users,
  Clock,
  ArrowUp,
  Zap,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { getAuction, formatCurrency, auctions } from "@/lib/mock-data";
import { useCountdown } from "@/hooks/use-countdown";
import { useBidSimulation } from "@/hooks/use-bid-simulation";

function LiveBiddingContent() {
  const searchParams = useSearchParams();
  const auctionId = searchParams.get("auction") || "a1";
  const auction = getAuction(auctionId) || auctions.find((a) => a.status === "active")!;
  const [customBid, setCustomBid] = useState("");

  const countdown = useCountdown(auction.endTime);
  const { currentBid, liveBids, bidCount, addBid } = useBidSimulation(
    auction.currentBid,
    auction.id,
    true
  );

  const handleBid = (amount: number) => {
    addBid(amount, "You", true);
    setCustomBid("");
  };

  const quickBids = [250, 500, 1000, 2500];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Live Bidding</h1>
          <p className="text-muted-foreground">{auction.truck.title}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Auction Hero */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="h-40 w-full sm:w-64 bg-muted rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-5xl">🚛</span>
                </div>
                <div className="flex-1 space-y-4 w-full">
                  <div>
                    <h2 className="text-xl font-bold">{auction.title}</h2>
                    <p className="text-sm text-muted-foreground">
                      {auction.truck.year} · {auction.truck.mileage.toLocaleString()} miles · {auction.truck.condition}
                    </p>
                  </div>
                  <div className="text-4xl font-bold text-primary">
                    {formatCurrency(currentBid)}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Gavel className="h-4 w-4" />
                      {auction.bidCount + bidCount} bids
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {auction.watchers} watching
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Countdown */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-1">
                <Clock className="h-5 w-5 text-muted-foreground mr-2" />
                {[
                  { label: "Days", value: countdown.days },
                  { label: "Hours", value: countdown.hours },
                  { label: "Min", value: countdown.minutes },
                  { label: "Sec", value: countdown.seconds },
                ].map((unit) => (
                  <div key={unit.label} className="text-center">
                    <div className="bg-muted rounded-lg px-3 py-2 text-2xl font-mono font-bold min-w-[56px]">
                      {String(unit.value).padStart(2, "0")}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bid Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Quick Bid
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {quickBids.map((inc) => (
                  <Button
                    key={inc}
                    variant="outline"
                    size="lg"
                    className="h-14 flex-col"
                    onClick={() => handleBid(currentBid + inc)}
                  >
                    <ArrowUp className="h-4 w-4" />
                    <span>+{formatCurrency(inc)}</span>
                  </Button>
                ))}
              </div>
              <Separator />
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder={`Min: ${formatCurrency(currentBid + 250)}`}
                  value={customBid}
                  onChange={(e) => setCustomBid(e.target.value)}
                  className="flex-1"
                />
                <Button
                  size="lg"
                  onClick={() => {
                    const amount = parseInt(customBid);
                    if (amount > currentBid) handleBid(amount);
                  }}
                  disabled={!customBid || parseInt(customBid) <= currentBid}
                >
                  <Gavel className="mr-2 h-4 w-4" />
                  Place Bid
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bid Feed */}
        <Card className="lg:row-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Radio className="h-5 w-5 text-red-500" />
              Live Feed
            </CardTitle>
            <CardDescription>Real-time bid activity</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-3">
                {liveBids.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    Waiting for bids...
                  </p>
                )}
                {liveBids.map((bid) => (
                  <div
                    key={bid.id}
                    className={`rounded-lg border p-3 transition-all ${
                      bid.userId === "u5"
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {bid.userName}
                        {bid.userId === "u5" && (
                          <Badge className="ml-2" variant="default">
                            You
                          </Badge>
                        )}
                      </span>
                      <span className="text-sm font-bold">
                        {formatCurrency(bid.amount)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(bid.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function LiveBiddingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Loading...</div>}>
      <LiveBiddingContent />
    </Suspense>
  );
}
