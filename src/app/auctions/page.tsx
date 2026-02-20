"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  Clock,
  Eye,
  Gavel,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { auctions, formatCurrency, timeRemaining } from "@/lib/mock-data";
import type { AuctionStatus, TruckCategory } from "@/lib/types";

const categories: TruckCategory[] = [
  "Semi Truck",
  "Box Truck",
  "Dump Truck",
  "Flatbed",
  "Tanker",
  "Refrigerated",
  "Tow Truck",
  "Utility",
];

const statusColors: Record<AuctionStatus, string> = {
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  upcoming: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  ended: "bg-muted text-muted-foreground",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
};

export default function AuctionsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState("ending-soon");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let result = [...auctions];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.truck.make.toLowerCase().includes(q) ||
          a.truck.model.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter((a) => a.truck.category === categoryFilter);
    }

    if (statusFilter !== "all") {
      result = result.filter((a) => a.status === statusFilter);
    }

    switch (sortBy) {
      case "ending-soon":
        result.sort(
          (a, b) =>
            new Date(a.endTime).getTime() - new Date(b.endTime).getTime()
        );
        break;
      case "price-low":
        result.sort((a, b) => (a.currentBid || a.startingPrice) - (b.currentBid || b.startingPrice));
        break;
      case "price-high":
        result.sort((a, b) => (b.currentBid || b.startingPrice) - (a.currentBid || a.startingPrice));
        break;
      case "most-bids":
        result.sort((a, b) => b.bidCount - a.bidCount);
        break;
    }

    return result;
  }, [search, categoryFilter, statusFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Auction Listings</h1>
        <p className="text-muted-foreground">
          Browse {auctions.length} commercial trucks
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search trucks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="upcoming">Upcoming</SelectItem>
            <SelectItem value="ended">Ended</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ending-soon">Ending Soon</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="most-bids">Most Bids</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-1">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="text-sm text-muted-foreground">
        {filtered.length} results
      </div>

      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((auction) => (
            <Link key={auction.id} href={`/auctions/${auction.id}`}>
              <Card className="overflow-hidden hover:border-primary/50 transition-colors cursor-pointer h-full">
                <div className="aspect-[16/10] bg-muted flex items-center justify-center">
                  <div className="text-4xl">🚛</div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant="outline"
                      className={statusColors[auction.status]}
                    >
                      {auction.status}
                    </Badge>
                    {auction.featured && (
                      <Badge variant="secondary">Featured</Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-sm line-clamp-2 mb-2">
                    {auction.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {auction.currentBid > 0
                          ? "Current Bid"
                          : "Starting at"}
                      </p>
                      <p className="text-lg font-bold">
                        {formatCurrency(
                          auction.currentBid || auction.startingPrice
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Gavel className="h-3 w-3" />
                        {auction.bidCount}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {timeRemaining(auction.endTime)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((auction) => (
            <Link key={auction.id} href={`/auctions/${auction.id}`}>
              <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-16 w-24 bg-muted rounded-md flex items-center justify-center shrink-0">
                    <span className="text-2xl">🚛</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant="outline"
                        className={statusColors[auction.status]}
                      >
                        {auction.status}
                      </Badge>
                      {auction.featured && (
                        <Badge variant="secondary">Featured</Badge>
                      )}
                    </div>
                    <h3 className="font-semibold truncate">{auction.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {auction.truck.year} {auction.truck.make}{" "}
                      {auction.truck.model} · {auction.truck.category}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold">
                      {formatCurrency(
                        auction.currentBid || auction.startingPrice
                      )}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Gavel className="h-3 w-3" />
                        {auction.bidCount} bids
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {auction.watchers}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {timeRemaining(auction.endTime)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
