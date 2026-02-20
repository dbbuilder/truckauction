"use client";

import {
  DollarSign,
  Gavel,
  TrendingUp,
  Users,
  BarChart3,
  ArrowUpRight,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
  Pause,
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
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Bar,
  BarChart,
} from "recharts";
import {
  auctions,
  users,
  revenueData,
  formatCurrency,
  formatNumber,
  timeRemaining,
  timeAgo,
} from "@/lib/mock-data";

const statusIcons = {
  active: CheckCircle,
  upcoming: Clock,
  ended: Pause,
  cancelled: XCircle,
};

const statusColors = {
  active: "text-green-500",
  upcoming: "text-blue-500",
  ended: "text-muted-foreground",
  cancelled: "text-red-500",
};

const bidActivityData = [
  { day: "Mon", bids: 24 },
  { day: "Tue", bids: 31 },
  { day: "Wed", bids: 18 },
  { day: "Thu", bids: 42 },
  { day: "Fri", bids: 36 },
  { day: "Sat", bids: 12 },
  { day: "Sun", bids: 8 },
];

const userGrowthData = [
  { month: "Sep", users: 145 },
  { month: "Oct", users: 168 },
  { month: "Nov", users: 189 },
  { month: "Dec", users: 210 },
  { month: "Jan", users: 232 },
  { month: "Feb", users: 247 },
];

export default function AdminPage() {
  const buyers = users.filter((u) => u.role === "buyer");
  const sellers = users.filter((u) => u.role === "seller");

  const adminStats = [
    {
      title: "Total Auctions",
      value: auctions.length,
      subtitle: `${auctions.filter((a) => a.status === "active").length} active`,
      icon: Gavel,
    },
    {
      title: "Total Revenue",
      value: formatCurrency(1842500),
      subtitle: "+12.5% this month",
      icon: DollarSign,
    },
    {
      title: "Total Users",
      value: formatNumber(247),
      subtitle: `${buyers.length} buyers, ${sellers.length} sellers`,
      icon: Users,
    },
    {
      title: "Avg. Bid Value",
      value: formatCurrency(11820),
      subtitle: "+8.3% vs last month",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Platform analytics and management
        </p>
      </div>

      {/* Admin Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: {
                  label: "Revenue",
                  color: "var(--color-chart-1)",
                },
              }}
              className="h-[250px] w-full"
            >
              <AreaChart data={revenueData}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-chart-1)"
                  fill="var(--color-chart-1)"
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bid Activity</CardTitle>
            <CardDescription>Daily bids this week</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                bids: { label: "Bids", color: "var(--color-chart-2)" },
              }}
              className="h-[250px] w-full"
            >
              <BarChart data={bidActivityData}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="bids"
                  fill="var(--color-chart-2)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Auction Management + Users */}
      <Tabs defaultValue="auctions">
        <TabsList>
          <TabsTrigger value="auctions">Auction Management</TabsTrigger>
          <TabsTrigger value="users">Users Overview</TabsTrigger>
        </TabsList>

        <TabsContent value="auctions">
          <Card>
            <CardHeader>
              <CardTitle>All Auctions</CardTitle>
              <CardDescription>
                Manage and monitor auction listings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Auction</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Starting</TableHead>
                    <TableHead className="text-right">Current</TableHead>
                    <TableHead className="text-right">Reserve</TableHead>
                    <TableHead className="text-right">Bids</TableHead>
                    <TableHead className="text-right">Progress</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auctions.map((auction) => {
                    const StatusIcon = statusIcons[auction.status];
                    const progress =
                      auction.reservePrice > 0
                        ? Math.min(
                            100,
                            ((auction.currentBid || 0) /
                              auction.reservePrice) *
                              100
                          )
                        : 0;
                    return (
                      <TableRow key={auction.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm">
                              {auction.truck.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {auction.truck.category}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            <StatusIcon
                              className={`h-4 w-4 ${statusColors[auction.status]}`}
                            />
                            <span className="capitalize text-sm">
                              {auction.status}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {formatCurrency(auction.startingPrice)}
                        </TableCell>
                        <TableCell className="text-right text-sm font-medium">
                          {auction.currentBid > 0
                            ? formatCurrency(auction.currentBid)
                            : "—"}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {formatCurrency(auction.reservePrice)}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {auction.bidCount}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center gap-2 justify-end">
                            <Progress
                              value={progress}
                              className="h-2 w-16"
                            />
                            <span className="text-xs text-muted-foreground w-8">
                              {Math.round(progress)}%
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Registered Users</CardTitle>
              <CardDescription>
                Platform users and their activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="text-right">Total Bids</TableHead>
                    <TableHead className="text-right">Wins</TableHead>
                    <TableHead className="text-right">Total Spent</TableHead>
                    <TableHead className="text-right">Joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {user.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{user.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="capitalize">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {user.totalBids}
                      </TableCell>
                      <TableCell className="text-right">
                        {user.totalWins}
                      </TableCell>
                      <TableCell className="text-right">
                        {user.totalSpent > 0
                          ? formatCurrency(user.totalSpent)
                          : "—"}
                      </TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">
                        {new Date(user.joinedDate).toLocaleDateString()}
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
  );
}
