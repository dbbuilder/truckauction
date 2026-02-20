"use client";

import {
  DollarSign,
  Gavel,
  TrendingUp,
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import { Bar, BarChart, XAxis, YAxis, Pie, PieChart, Cell } from "recharts";
import {
  dashboardStats,
  revenueData,
  categoryData,
  activityFeed,
  auctions,
  formatCurrency,
  formatNumber,
  timeAgo,
  timeRemaining,
} from "@/lib/mock-data";
import Link from "next/link";

const kpiCards = [
  {
    title: "Total Revenue",
    value: formatCurrency(dashboardStats.totalRevenue),
    change: dashboardStats.revenueChange,
    icon: DollarSign,
  },
  {
    title: "Active Auctions",
    value: dashboardStats.activeAuctions.toString(),
    change: dashboardStats.auctionChange,
    icon: Gavel,
  },
  {
    title: "Total Bids",
    value: formatNumber(dashboardStats.totalBids),
    change: dashboardStats.bidChange,
    icon: TrendingUp,
  },
  {
    title: "Registered Users",
    value: formatNumber(dashboardStats.registeredUsers),
    change: dashboardStats.userChange,
    icon: Users,
  },
];

const revenueChartConfig = {
  revenue: { label: "Revenue", color: "var(--color-chart-1)" },
  auctions: { label: "Auctions", color: "var(--color-chart-2)" },
};

const categoryChartConfig = {
  count: { label: "Count" },
  "Semi Truck": { label: "Semi Truck", color: "var(--color-chart-1)" },
  "Box Truck": { label: "Box Truck", color: "var(--color-chart-2)" },
  "Dump Truck": { label: "Dump Truck", color: "var(--color-chart-3)" },
  Flatbed: { label: "Flatbed", color: "var(--color-chart-4)" },
  Other: { label: "Other", color: "var(--color-chart-5)" },
};

const topTrucks = auctions
  .filter((a) => a.status === "active")
  .sort((a, b) => b.currentBid - a.currentBid)
  .slice(0, 5);

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your auction marketplace
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                {kpi.change > 0 ? (
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-red-500" />
                )}
                <span
                  className={
                    kpi.change > 0 ? "text-green-500" : "text-red-500"
                  }
                >
                  {Math.abs(kpi.change)}%
                </span>
                <span>from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue and auction count</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={revenueChartConfig}
              className="h-[300px] w-full"
            >
              <BarChart data={revenueData}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="revenue"
                  fill="var(--color-chart-1)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>By Category</CardTitle>
            <CardDescription>Truck distribution by type</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={categoryChartConfig}
              className="h-[300px] w-full"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={categoryData}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                >
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Top Active Auctions</CardTitle>
            <CardDescription>
              Highest bids across active auctions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Truck</TableHead>
                  <TableHead className="text-right">Current Bid</TableHead>
                  <TableHead className="text-right">Bids</TableHead>
                  <TableHead className="text-right">Time Left</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topTrucks.map((auction) => (
                  <TableRow key={auction.id}>
                    <TableCell>
                      <Link
                        href={`/auctions/${auction.id}`}
                        className="font-medium hover:underline"
                      >
                        {auction.truck.title}
                      </Link>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(auction.currentBid)}
                    </TableCell>
                    <TableCell className="text-right">
                      {auction.bidCount}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline">
                        {timeRemaining(auction.endTime)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest marketplace events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activityFeed.slice(0, 7).map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div
                    className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                      activity.type === "bid"
                        ? "bg-blue-500"
                        : activity.type === "sale"
                          ? "bg-green-500"
                          : activity.type === "auction"
                            ? "bg-orange-500"
                            : "bg-purple-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span>{" "}
                      {activity.message}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {timeAgo(activity.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
