"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Gavel,
  Trophy,
  XCircle,
  Eye,
  DollarSign,
  TrendingUp,
  Clock,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  auctions,
  bids,
  formatCurrency,
  timeRemaining,
  timeAgo,
} from "@/lib/mock-data";
import { useAtom } from "jotai";
import { watchlistAtom } from "@/lib/store";

const currentUserId = "u5"; // John Martinez - demo user

export default function MyBidsPage() {
  const [watchlist] = useAtom(watchlistAtom);

  const myBids = useMemo(
    () => bids.filter((b) => b.userId === currentUserId),
    []
  );

  // Get unique auction IDs where user has bid
  const bidAuctionIds = useMemo(
    () => [...new Set(myBids.map((b) => b.auctionId))],
    [myBids]
  );

  // Categorize auctions
  const auctionsByStatus = useMemo(() => {
    const active: typeof auctions = [];
    const won: typeof auctions = [];
    const lost: typeof auctions = [];

    for (const aId of bidAuctionIds) {
      const auction = auctions.find((a) => a.id === aId);
      if (!auction) continue;

      if (auction.status === "active") {
        active.push(auction);
      } else if (auction.status === "ended") {
        // Check if user has the highest bid
        const auctionBids = bids
          .filter((b) => b.auctionId === aId)
          .sort((a, b) => b.amount - a.amount);
        if (auctionBids[0]?.userId === currentUserId) {
          won.push(auction);
        } else {
          lost.push(auction);
        }
      }
    }
    return { active, won, lost };
  }, [bidAuctionIds]);

  const watchedAuctions = useMemo(
    () => auctions.filter((a) => watchlist.includes(a.id)),
    [watchlist]
  );

  const totalSpent = auctionsByStatus.won.reduce(
    (sum, a) => sum + a.currentBid,
    0
  );
  const totalActiveBids = auctionsByStatus.active.reduce((sum, a) => {
    const userBids = myBids
      .filter((b) => b.auctionId === a.id)
      .sort((a, b) => b.amount - a.amount);
    return sum + (userBids[0]?.amount || 0);
  }, 0);

  const stats = [
    {
      title: "Active Bids",
      value: auctionsByStatus.active.length,
      icon: Gavel,
      color: "text-blue-500",
    },
    {
      title: "Auctions Won",
      value: auctionsByStatus.won.length,
      icon: Trophy,
      color: "text-green-500",
    },
    {
      title: "Total Spent",
      value: formatCurrency(totalSpent),
      icon: DollarSign,
      color: "text-yellow-500",
    },
    {
      title: "Active Value",
      value: formatCurrency(totalActiveBids),
      icon: TrendingUp,
      color: "text-purple-500",
    },
  ];

  function AuctionRow({ auction }: { auction: (typeof auctions)[0] }) {
    const userTopBid = myBids
      .filter((b) => b.auctionId === auction.id)
      .sort((a, b) => b.amount - a.amount)[0];

    const isLeading = userTopBid?.amount === auction.currentBid;

    return (
      <TableRow>
        <TableCell>
          <Link
            href={`/auctions/${auction.id}`}
            className="font-medium hover:underline"
          >
            {auction.truck.title}
          </Link>
        </TableCell>
        <TableCell className="text-right">
          {formatCurrency(userTopBid?.amount || 0)}
        </TableCell>
        <TableCell className="text-right">
          {formatCurrency(auction.currentBid)}
        </TableCell>
        <TableCell className="text-right">
          {auction.status === "active" ? (
            isLeading ? (
              <Badge variant="default">Leading</Badge>
            ) : (
              <Badge variant="destructive">Outbid</Badge>
            )
          ) : (
            <Badge variant="secondary">{auction.status}</Badge>
          )}
        </TableCell>
        <TableCell className="text-right">
          {auction.status === "active" ? (
            <Badge variant="outline">
              <Clock className="mr-1 h-3 w-3" />
              {timeRemaining(auction.endTime)}
            </Badge>
          ) : (
            timeAgo(auction.endTime)
          )}
        </TableCell>
      </TableRow>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Bids</h1>
        <p className="text-muted-foreground">
          Track your bidding activity and watchlist
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">
            Active ({auctionsByStatus.active.length})
          </TabsTrigger>
          <TabsTrigger value="won">
            Won ({auctionsByStatus.won.length})
          </TabsTrigger>
          <TabsTrigger value="lost">
            Lost ({auctionsByStatus.lost.length})
          </TabsTrigger>
          <TabsTrigger value="watchlist">
            Watchlist ({watchedAuctions.length})
          </TabsTrigger>
        </TabsList>

        {(["active", "won", "lost"] as const).map((tab) => (
          <TabsContent key={tab} value={tab}>
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Auction</TableHead>
                      <TableHead className="text-right">Your Bid</TableHead>
                      <TableHead className="text-right">Current</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                      <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auctionsByStatus[tab].length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className="text-center py-8 text-muted-foreground"
                        >
                          No {tab} auctions
                        </TableCell>
                      </TableRow>
                    ) : (
                      auctionsByStatus[tab].map((a) => (
                        <AuctionRow key={a.id} auction={a} />
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        ))}

        <TabsContent value="watchlist">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Auction</TableHead>
                    <TableHead className="text-right">Current Bid</TableHead>
                    <TableHead className="text-right">Bids</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                    <TableHead className="text-right">Time Left</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {watchedAuctions.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="text-center py-8 text-muted-foreground"
                      >
                        No items in watchlist
                      </TableCell>
                    </TableRow>
                  ) : (
                    watchedAuctions.map((a) => (
                      <TableRow key={a.id}>
                        <TableCell>
                          <Link
                            href={`/auctions/${a.id}`}
                            className="font-medium hover:underline"
                          >
                            {a.truck.title}
                          </Link>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrency(a.currentBid || a.startingPrice)}
                        </TableCell>
                        <TableCell className="text-right">
                          {a.bidCount}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="secondary">{a.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {timeRemaining(a.endTime)}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
