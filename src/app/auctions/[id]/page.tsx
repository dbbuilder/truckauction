"use client";

import { use, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Eye,
  Gavel,
  Heart,
  Share2,
  Truck,
  Gauge,
  Zap,
  Settings,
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
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Line, LineChart, XAxis, YAxis } from "recharts";
import {
  getAuction,
  getAuctionBids,
  formatCurrency,
  timeRemaining,
  timeAgo,
} from "@/lib/mock-data";

export default function AuctionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const auction = getAuction(id);
  const auctionBids = auction ? getAuctionBids(auction.id) : [];
  const [bidAmount, setBidAmount] = useState("");

  const bidChartData = useMemo(() => {
    if (!auctionBids.length) return [];
    return [...auctionBids]
      .reverse()
      .map((bid, i) => ({
        bid: i + 1,
        amount: bid.amount,
        label: `Bid ${i + 1}`,
      }));
  }, [auctionBids]);

  if (!auction) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-xl font-semibold">Auction not found</h2>
        <Link href="/auctions">
          <Button variant="outline" className="mt-4">
            Back to Auctions
          </Button>
        </Link>
      </div>
    );
  }

  const truck = auction.truck;
  const minBid = auction.currentBid + 250;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{truck.title}</h1>
          <p className="text-muted-foreground">
            {truck.year} {truck.make} {truck.model} · {truck.category}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: Gallery + Specs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Gallery */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-[16/9] bg-muted flex items-center justify-center rounded-t-lg">
                <div className="text-center">
                  <span className="text-6xl">🚛</span>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {truck.title}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 p-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-16 w-24 bg-muted rounded-md flex items-center justify-center"
                  >
                    <span className="text-xl">🚛</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tabs: Details, Specs, Bid History */}
          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="bids">Bid History ({auctionBids.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="details">
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm leading-relaxed">{truck.description}</p>
                  <Separator className="my-4" />
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="flex items-center gap-2">
                      <Gauge className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Mileage</p>
                        <p className="text-sm font-medium">
                          {truck.mileage.toLocaleString()} mi
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Engine</p>
                        <p className="text-sm font-medium">{truck.engineType}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">HP</p>
                        <p className="text-sm font-medium">{truck.horsepower}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Trans</p>
                        <p className="text-sm font-medium">{truck.transmission}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="specs">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">VIN</p>
                      <p className="text-sm font-mono">{truck.vin}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Color</p>
                      <p className="text-sm">{truck.color}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Condition</p>
                      <p className="text-sm">{truck.condition}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Category</p>
                      <p className="text-sm">{truck.category}</p>
                    </div>
                    {Object.entries(truck.specs).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-xs text-muted-foreground">{key}</p>
                        <p className="text-sm">{value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="bids">
              <Card>
                <CardContent className="p-6 space-y-4">
                  {bidChartData.length > 1 && (
                    <ChartContainer
                      config={{ amount: { label: "Bid Amount", color: "var(--color-chart-1)" } }}
                      className="h-[200px] w-full"
                    >
                      <LineChart data={bidChartData}>
                        <XAxis dataKey="label" tickLine={false} axisLine={false} />
                        <YAxis
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          type="monotone"
                          dataKey="amount"
                          stroke="var(--color-chart-1)"
                          strokeWidth={2}
                          dot
                        />
                      </LineChart>
                    </ChartContainer>
                  )}
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Bidder</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead className="text-right">Time</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {auctionBids.slice(0, 10).map((bid, i) => (
                        <TableRow key={bid.id}>
                          <TableCell className="font-medium">
                            {bid.userName}
                            {i === 0 && (
                              <Badge className="ml-2" variant="secondary">
                                Leading
                              </Badge>
                            )}
                            {bid.isAutoBid && (
                              <Badge className="ml-1" variant="outline">
                                Auto
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            {formatCurrency(bid.amount)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {timeAgo(bid.timestamp)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Bid Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge
                  variant={auction.status === "active" ? "default" : "secondary"}
                >
                  {auction.status.toUpperCase()}
                </Badge>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardTitle className="text-3xl">
                {formatCurrency(auction.currentBid || auction.startingPrice)}
              </CardTitle>
              <CardDescription>
                {auction.currentBid > 0
                  ? `${auction.bidCount} bids · Started at ${formatCurrency(auction.startingPrice)}`
                  : "Starting price · No bids yet"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-muted p-2">
                  <Clock className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Time Left</p>
                  <p className="text-sm font-bold">
                    {timeRemaining(auction.endTime)}
                  </p>
                </div>
                <div className="rounded-lg bg-muted p-2">
                  <Gavel className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Bids</p>
                  <p className="text-sm font-bold">{auction.bidCount}</p>
                </div>
                <div className="rounded-lg bg-muted p-2">
                  <Eye className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Watchers</p>
                  <p className="text-sm font-bold">{auction.watchers}</p>
                </div>
              </div>

              {auction.status === "active" && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <Label>Your Bid (min {formatCurrency(minBid)})</Label>
                    <Input
                      type="number"
                      placeholder={minBid.toString()}
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                    />
                    <Button className="w-full" size="lg">
                      <Gavel className="mr-2 h-4 w-4" />
                      Place Bid
                    </Button>
                    <div className="flex gap-2">
                      {[500, 1000, 2500].map((inc) => (
                        <Button
                          key={inc}
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() =>
                            setBidAmount((auction.currentBid + inc).toString())
                          }
                        >
                          +{formatCurrency(inc)}
                        </Button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {auction.currentBid >= auction.reservePrice ? (
                <Badge className="w-full justify-center py-1" variant="default">
                  Reserve Met
                </Badge>
              ) : (
                <Badge
                  className="w-full justify-center py-1"
                  variant="secondary"
                >
                  Reserve Not Met
                </Badge>
              )}
            </CardContent>
          </Card>

          {auction.status === "active" && (
            <Link href={`/live?auction=${auction.id}`}>
              <Button variant="outline" className="w-full gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                </span>
                Join Live Bidding
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
